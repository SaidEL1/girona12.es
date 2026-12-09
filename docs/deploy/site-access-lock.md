# Site access lock until payment (GE-30)

## Goal

- **Public:** `/{es|en|ar}/menu-original` (and bare `/menu-original` → locale redirect), `/menu/pages/*.webp`, `/menu/qr/*`, and Next static assets needed to render the menu
- **Restricted:** home, restaurante, galería, contacto, `/menu` dataset UI, design-foundation, etc. → temporary notice at `/{locale}/acceso-restringido`

## Approach

Path allowlist in `src/proxy.ts` / `src/lib/site-lock.ts`. Restricted requests get a **307** to the multilingual notice page (not Netlify site-wide password — that would block the printed QR).

## Enable / disable

| Variable | Effect |
|----------|--------|
| *(default in production)* | Lock **on** |
| `SITE_LOCK_ENABLED=true` | Force lock on (any environment) |
| `SITE_LOCK_ENABLED=false` | Lock **off** (after payment / for full-site QA) |

Set in Netlify → site `gerona12` → Environment variables, then redeploy.

## Local test

```bash
SITE_LOCK_ENABLED=true npm run dev
curl -sSI http://127.0.0.1:3000/es/menu-original   # 200
curl -sSI http://127.0.0.1:3000/es                 # 307/302 → /es/acceso-restringido
```
