ARG VERSION=lts-alpine

FROM node:$VERSION

ARG NODE_ENV="development"

RUN mkdir -p ./client

WORKDIR /client

COPY . .

RUN npm install

RUN chown -R node:node /client/node_modules

EXPOSE 3000

CMD npm run dev