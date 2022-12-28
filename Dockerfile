FROM node:16-alpine

WORKDIR /app

COPY package.json yarn.lock ./
COPY .env ./.env
COPY middleware.js ./
RUN yarn

COPY next.config.js ./next.config.js

COPY pages ./pages
COPY public ./public
COPY context ./context
COPY libs ./libs
COPY styles ./styles
COPY hooks ./hooks
COPY comps ./comps

CMD ["yarn", "dev"]