FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Create necessary directories
RUN mkdir -p submissions task-files Private

# Set permissions for directories
RUN chmod -R 755 submissions task-files Private

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
