# Frontend Dockerfile for React (Development)
FROM node:20-alpine

RUN apk add --no-cache wget

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Expose React dev server port
EXPOSE 3000

# Start React development server
CMD ["npm", "start"]