# Stage 1: Builder (monorepo root as context)
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY nx.json ./
COPY tsconfig.base.json ./

COPY scripts/ ./scripts/
RUN npm install --legacy-peer-deps

COPY . .

RUN NX_DAEMON=false npx nx build team-daily-task-list-site --configuration production

# Stage 2: Serve with Nginx
FROM nginx:alpine

COPY apps/team-daily-task-list/frontend/site/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/apps/team-daily-task-list-site /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
