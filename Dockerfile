FROM node:16-alpine

WORKDIR /app

COPY package.json yarn.lock .env middleware.js ./
RUN yarn install

COPY next.config.js ./next.config.js

CMD ["yarn", "dev"]