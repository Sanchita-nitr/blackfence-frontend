# 1️⃣ Build & Run stage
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

# Copy the rest of the source code
COPY . .

# Build the Vite app
RUN pnpm run build

# Expose Vite preview port
EXPOSE 4173

# Run the Vite preview server
CMD ["pnpm", "run", "preview"]
