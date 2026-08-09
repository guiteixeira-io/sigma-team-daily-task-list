# Stage 1: Builder (monorepo root as context)
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY nx.json ./
COPY tsconfig.base.json ./

COPY scripts/ ./scripts/
RUN npm install --legacy-peer-deps

COPY . .

RUN cd apps/team-daily-task-list/backend/api && npm run build

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/apps/team-daily-task-list/backend/api/dist ./dist
COPY --from=builder /app/apps/team-daily-task-list/backend/api/package*.json ./

RUN npm install --only=production --legacy-peer-deps

EXPOSE 3000

CMD ["node", "dist/main"]
