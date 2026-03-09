# Backend Dockerfile for Strapi
FROM node:20-alpine

# Install system dependencies
RUN apk update && apk add --no-cache \
    build-base \
    gcc \
    autoconf \
    automake \
    zlib-dev \
    libpng-dev \
    vips-dev \
    git

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application code
COPY . .

# Expose Strapi port
EXPOSE 1337

# Set environment to development by default
ENV NODE_ENV=development

# Increase Node memory limit and start Strapi
# Admin panel will build on first run
CMD ["sh", "-c", "NODE_OPTIONS='--max-old-space-size=2048' npm run develop"]