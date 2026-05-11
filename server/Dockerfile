# 后端 API 服务 Dockerfile
FROM node:18-alpine

WORKDIR /app

# 仅复制后端代码（server 目录下通常只有 package.json）
COPY package.json ./
COPY index.js ./index.js
COPY routes ./routes
COPY models ./models
COPY middleware ./middleware
COPY database ./database

# 使用 npm install（无需 package-lock）
RUN npm install --only=production

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "index.js"]

