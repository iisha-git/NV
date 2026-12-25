# ============================================================
# NyayVivek API - Express + MongoDB
# ============================================================
FROM node:20-bookworm-slim

ENV NODE_ENV=production

WORKDIR /app

# Dependencies first, so editing source code does not re-run npm ci
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Application source. node_modules, uploads and .env are kept out by .dockerignore.
COPY . .

# Uploads directory exists before the volume mounts over it, so the named
# volume inherits node's ownership and the app can write to it.
RUN mkdir -p /app/uploads && chown -R node:node /app

USER node

EXPOSE 5000

CMD ["node", "server.js"]
