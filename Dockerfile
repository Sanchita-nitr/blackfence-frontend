# 1️⃣ Build stage
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install pnpm globally
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install --frozen-lockfile

# Debug: Verify Vite installation
RUN ls -la /app/node_modules/vite/bin || echo "Vite binary not found"

# Copy the rest of the application code
COPY . .

# Build the Vite app
RUN pnpm run build

# 2️⃣ Production image
FROM nginx:alpine

# Copy build output to nginx html directory
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]