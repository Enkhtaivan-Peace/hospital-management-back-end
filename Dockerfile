FROM node:18 AS deps
WORKDIR /app
COPY package*.json .
RUN npm install

FROM node:18 AS builder
WORKDIR /app
COPY . ./
RUN rm -rf node_modules
COPY --from=deps /app/node_modules ./node_modules
RUN npm run build

FROM node:18
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build
COPY --from=builder /app/.env .
RUN npm install -g sequelize-cli

CMD ["node", "./build/main.js"]


FROM node:alpine

# WORKDIR /usr/src/app

WORKDIR /app

COPY ./package.json ./
RUN npm install
# COPY ./src/main.js ./

CMD ["npm","start"]