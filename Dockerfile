# Optional: run the API in a container (works on Railway, Render, Fly.io…)
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN NODE_ENV=development npm run seed && chown -R node:node /app/data
EXPOSE 3000
USER node
CMD ["node", "server.js"]
