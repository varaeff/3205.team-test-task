FROM node:22-alpine AS backend-deps
WORKDIR /app/back
COPY back/package*.json ./
RUN npm ci

FROM backend-deps AS backend-build
COPY back/ ./
RUN npm run build
RUN npm prune --omit=dev

FROM node:22-alpine AS backend
ENV NODE_ENV=production
WORKDIR /app
COPY --from=backend-build /app/back/dist ./dist
COPY --from=backend-build /app/back/node_modules ./node_modules
COPY --from=backend-build /app/back/package*.json ./
EXPOSE 3000
USER node
CMD ["node", "dist/main.js"]

FROM node:22-alpine AS frontend-build
WORKDIR /app/front
COPY front/package*.json ./
RUN npm ci
COPY front/ ./
RUN npm run build

FROM nginx:1.27-alpine AS frontend
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=frontend-build /app/front/dist /usr/share/nginx/html
EXPOSE 80
