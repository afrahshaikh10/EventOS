# Multi-stage Dockerfile for EventOS AI Platform

# Stage 1: Build Frontend Client
FROM node:22-alpine AS client-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Stage 2: Production Server Setup
FROM node:22-alpine AS runner
WORKDIR /app

# Copy Server Package and Install Dependencies
COPY server/package*.json ./server/
WORKDIR /app/server
RUN npm ci --only=production

# Copy Server Source Code
COPY server/src ./src

# Copy Built Client Static Files to Server public
COPY --from=client-builder /app/client/dist ./public

# Environment Configuration
ENV PORT=5000
ENV NODE_ENV=production

EXPOSE 5000

# Launch Express Server
CMD ["node", "src/index.js"]
