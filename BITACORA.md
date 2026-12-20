# Bitácora

## 2026-12-20 — Servir el porfolio desde el servidor de casa (Lenovo) con Docker

**Rama:** feat/docker-lenovo
**Problema:** El porfolio se servía en la VPS de DigitalOcean con `vite preview`; se quiere alojar en el servidor de casa (Lenovo) para poder prescindir de la VPS y ahorrar su coste.
**Causa raíz:** N/A (cambio de infraestructura, no había bug).
**Solución:** Dockerfile multi-etapa (build con Node 20, runtime con nginx:alpine sirviendo `dist/` con fallback SPA a `index.html`), `docker-compose.yml` que publica el contenedor `porfolio_web` en el puerto 4173 del host y `.dockerignore`. Se añade `preview.allowedHosts` en `vite.config.ts` (lo usaba la VPS). La exposición pública va por el túnel de Cloudflare existente en el Lenovo (davidomi.com, www.davidomi.com y porfolio.davidomi.com → `host.docker.internal:4173`).
**Por qué esta solución:** La app es estática, así que nginx no necesita Node en runtime y además cachea y comprime, a diferencia de `vite preview`, que está pensado para desarrollo. El túnel de Cloudflare evita abrir puertos en el router y funciona sin IP fija; se reutiliza el túnel que ya servía smyc en vez de crear otro.
