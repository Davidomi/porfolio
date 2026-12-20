# Build: la app es una SPA de Vite, no necesita Node en runtime.
FROM node:20-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Sirve el estatico con nginx en vez de "vite preview" (que la VPS usaba, pero
# esta pensado para desarrollo, no para produccion: no cachea ni comprime).
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
