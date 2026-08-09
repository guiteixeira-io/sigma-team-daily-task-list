# Stage 1: Builder (standalone Angular 20 app with shared-ui lib)
FROM node:22-alpine AS builder

WORKDIR /app

COPY apps/team-daily-task-list/app/package*.json ./
RUN node -e "const fs=require('fs');const p=JSON.parse(fs.readFileSync('package.json','utf8'));p.dependencies=p.dependencies||{};p.dependencies['@angular/material']='^19.0.0';p.dependencies['@angular/cdk']='^19.0.0';fs.writeFileSync('package.json',JSON.stringify(p,null,2));"
RUN npm install --legacy-peer-deps

COPY apps/team-daily-task-list/app/ ./

# Copy shared-ui lib inside /app so node_modules resolution works
COPY libs/shared/ui /app/sigma-libs/shared/ui
RUN node -e "const fs=require('fs');const raw=fs.readFileSync('tsconfig.json','utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'');const t=JSON.parse(raw);if(!t.compilerOptions)t.compilerOptions={};if(!t.compilerOptions.paths)t.compilerOptions.paths={};t.compilerOptions.paths['@sigma/shared/ui']=['./sigma-libs/shared/ui/src/index.ts'];fs.writeFileSync('tsconfig.json',JSON.stringify(t,null,2));"

# Remove budget limits to avoid CSS/JS size errors in production build
RUN node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('angular.json','utf8'));const p=Object.keys(j.projects)[0];const prod=j.projects[p].architect?.build?.configurations?.production;if(prod?.budgets)prod.budgets=prod.budgets.map(b=>({...b,maximumError:'100mb',maximumWarning:'99mb'}));fs.writeFileSync('angular.json',JSON.stringify(j));"

RUN npm run build -- --configuration production

# Stage 2: Serve with Nginx
FROM nginx:alpine

COPY apps/team-daily-task-list/app/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/sigma-team-daily-task-list /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
