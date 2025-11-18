FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install --legacy-peer-deps && npm run build
RUN npm install serve -g

EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]