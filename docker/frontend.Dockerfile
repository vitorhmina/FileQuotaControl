FROM node:18 AS build
WORKDIR /src
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npx ng build --configuration production

FROM nginx:1.27-alpine
COPY --from=build /src/build/production /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
