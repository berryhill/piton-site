FROM node:22.23.4-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG SITE_URL=https://pitonstudio.com
ARG PUBLIC_CF_ANALYTICS_TOKEN=""
ARG PUBLIC_GA_MEASUREMENT_ID=""
ENV SITE_URL=$SITE_URL
ENV PUBLIC_CF_ANALYTICS_TOKEN=$PUBLIC_CF_ANALYTICS_TOKEN
ENV PUBLIC_GA_MEASUREMENT_ID=$PUBLIC_GA_MEASUREMENT_ID

RUN npm run build

FROM nginx:1.27-alpine

LABEL org.opencontainers.image.source="https://github.com/berryhill/piton-site"
LABEL org.opencontainers.image.description="Piton Studio open-source local-first 3D CAD & AI engineering workbench website"

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/.generated/md-tokens.map /etc/nginx/md-tokens.map
COPY --from=build /app/dist /usr/share/nginx/html

RUN nginx -t

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
