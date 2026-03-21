(function () {
  const form = document.getElementById('admin-task-form');
  const errorEl = document.getElementById('admin-task-error');
  const successEl = document.getElementById('admin-task-success');
  const listEl = document.getElementById('admin-tasks-list');

  function setMessage(el, text, isVisible) {
    el.textContent = text;
    el.hidden = !isVisible;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function formatDate(input) {
    if (!input) return 'No due date';
    const d = new Date(input);
    if (Number.isNaN(d.getTime())) return 'No due date';
    return d.toLocaleString();
  }

  async function loadAdminTasks() {
    try {
      const r = await fetch('/api/admin/tasks');
      const json = await r.json();
      if (!r.ok) {
        listEl.innerHTML = '<p class="error-text">Unable to load tasks.</p>';
        return;
      }

      const tasks = json.tasks || [];
      if (!tasks.length) {
        listEl.innerHTML = '<p class="empty-state">No tasks published yet.</p>';
        return;
      }

      listEl.innerHTML = tasks.map((task) => `
        <div class="result-item">
          <div class="result-header">
            <span class="result-question">${escapeHtml(task.title || 'Untitled')}</span>
            <span class="badge assignment">Due ${escapeHtml(formatDate(task.due_date))}</span>
          </div>
          <div class="result-details">
            <span>${escapeHtml(task.description || 'No description provided.')}</span>
            ${task.attachment_stored_filename ? `<span class="meta-item">Attachment: ${escapeHtml(task.attachment_filename || 'file')}</span>` : '<span class="meta-item">No attachment</span>'}
          </div>
        </div>
      `).join('');
    } catch (err) {
      listEl.innerHTML = '<p class="error-text">Error loading tasks.</p>';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMessage(errorEl, '', false);
    setMessage(successEl, '', false);

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Publishing...';

    try {
      const data = new FormData(form);
      const r = await fetch('/api/admin/tasks', {
        method: 'POST',
        body: data
      });
      const json = await r.json();

      if (!r.ok) {
        setMessage(errorEl, json.error || 'Unable to publish task.', true);
      } else {
        setMessage(successEl, 'Task published successfully.', true);
        form.reset();
        await loadAdminTasks();
      }
    } catch (err) {
      setMessage(errorEl, 'Network error. Please try again.', true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Publish task';
    }
  });

  loadAdminTasks();
})();
