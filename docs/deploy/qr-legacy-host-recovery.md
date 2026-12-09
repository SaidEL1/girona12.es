# GERONA 12 — Printed QR / legacy host recovery

## TD Option C — GO (2026-12-08)

Owner intent: رجع الدومين القديم — restore hostname for ~3,000 printed menus.

| Item | Value |
|------|-------|
| Printed QR (immutable) | `https://girona12.netlify.app/es/menu-original` |
| Main site (keep) | `https://gerona12.netlify.app` |
| Recovery | Separate Netlify site named **`girona12`** with 301 → live host |
| Kit | `docs/deploy/qr-legacy-redirect-site/` |

**Do not** regenerate QR. **Do not** rename main site `gerona12`. **Do not** buy a domain.  
**Do not** merge redirect rules into the main OpenNext app.

Dashboard steps + verification: see `qr-legacy-redirect-site/README.md`.  
Options analysis: Project store `docs/printed-qr-hostname-recovery.md`.

## Historical notes

- Alias on main site / main-site-only redirects: **not possible** while hostname unbound.
- Custom-domain / new-QR paths: abandoned for preserving current printed stock.
