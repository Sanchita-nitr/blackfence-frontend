# 1️⃣ Build stage
FROM node:20 AS build

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build


# 2️⃣ Production image
FROM nginx:alpine

# Copy built assets
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy runtime config template (must be inside dist folder)
COPY public/config.js /usr/share/nginx/html/config.js

# Install envsubst for runtime variable replacement
RUN apk add --no-cache gettext

EXPOSE 80

# 🧠 Replace environment variables in config.js at container startup
CMD ["/bin/sh", "-c", "envsubst < /usr/share/nginx/html/config.js > /usr/share/nginx/html/config.js && nginx -g 'daemon off;'"]
