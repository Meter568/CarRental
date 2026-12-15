ARG VERSION=lts-alpine

FROM node:$VERSION

ENV NODE_ENV="development"

RUN mkdir /server \
    && mkdir -p /public/images

WORKDIR /server

COPY . .

RUN npm install

RUN chown -R node:node /server/node_modules

EXPOSE 5000

CMD npm run dev