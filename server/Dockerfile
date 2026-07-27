# Production Dockerfile for RestaurantOS Backend Server
FROM node:20-alpine AS base

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy application source code
COPY . .

# Expose server port
EXPOSE 5001

# Environment Defaults
ENV NODE_ENV=production
ENV PORT=5001

# Start Server
CMD ["node", "src/index.js"]
