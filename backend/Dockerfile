FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .
RUN chown -R node:node /app

USER node

ENV PORT=4000

CMD ["node", "index.js"]
