# GERONA 12 — Legacy QR redirect site (`girona12`)

## Status: ACTIVE FOR TD OPTION C (2026-12-08)

**TD GO («كمل»):** Deploy this folder as a **separate** Netlify site named exactly
**`girona12`** so printed QR codes keep working.

| Item | Value |
|------|-------|
| Required Netlify site name | **`girona12`** (exact) |
| Hostname after rename | `https://girona12.netlify.app` |
| Redirect target | `https://gerona12.netlify.app/:splat` (HTTP **301**) |
| Printed QR URL preserved | `https://girona12.netlify.app/es/menu-original` |
| Main app site | **`gerona12`** — do **not** rename or modify |

**Do not** merge these redirects into the main GERONA 12 OpenNext app.  
**Do not** regenerate QR assets or touch the 26 menu WebP pages.

## Directory contents

```
docs/deploy/qr-legacy-redirect-site/
  README.md
  netlify.toml
  _redirects
  index.html
  qr-legacy-redirect-site.zip   ← optional: zip of the three deploy files
```

## Redirect configuration

```toml
[[redirects]]
  from = "/*"
  to = "https://gerona12.netlify.app/:splat"
  status = 301
  force = true
```

`_redirects`: `/*    https://gerona12.netlify.app/:splat    301!`  
Query strings are preserved by Netlify.

## Exact Netlify dashboard steps (beginner)

**Same Netlify team** that owns the main site `gerona12`.

1. Open [https://app.netlify.com](https://app.netlify.com) and sign in.
2. Confirm you can see site **`gerona12`** (live menu). **Do not open Site details → Change site name on that site.**
3. Click **Add new site** → **Deploy manually**.
4. Upload **only** these three files at the **root** of the deploy (not inside an extra folder):
   - `netlify.toml`
   - `_redirects`
   - `index.html`  
   Tip: use `qr-legacy-redirect-site.zip` if present — unzip first, then drag the three files, **or** drag the zip if Netlify accepts it as publish root containing those files at top level.
5. Wait until the deploy finishes (temporary random `something.netlify.app` name is OK).
6. Open **this new site** (not `gerona12`) → **Site configuration** → **Site details** → **Change site name**.
7. Type exactly: `girona12` → Save.
8. **If Netlify says the name is already taken → STOP.** Copy the exact error and send it to the team. Do **not** rename the main site. Contact Netlify Support to release slug `girona12`, or wait for TD.
9. Confirm the new site URL shows `https://girona12.netlify.app`.
10. Run the verification commands below and send the output.

## Verification commands

```bash
curl -sSI "https://girona12.netlify.app/es/menu-original"
# Expect: HTTP/2 301
# Expect: location: https://gerona12.netlify.app/es/menu-original

curl -sS -o /dev/null -w "final=%{url_effective} http=%{http_code} redirects=%{num_redirects}\n" \
  -L "https://girona12.netlify.app/es/menu-original"
# Expect: final=...gerona12.netlify.app/es/menu-original http=200

curl -sSI "https://girona12.netlify.app/es/menu-original?utm=print"
# Expect: 301 Location keeps ?utm=print

curl -sSI "https://gerona12.netlify.app/es/menu-original"
# Expect: still HTTP/2 200 (main site untouched)

for loc in es en ar; do
  curl -sS -L "https://girona12.netlify.app/$loc/menu-original" \
    | rg -o 'lang="[^"]+"|dir="[^"]+"' | head -2
done
# Expect: es/en ltr; ar rtl
```

## Pass criteria

- [ ] Old QR URL returns **301** to live menu
- [ ] Following redirect yields **200**
- [ ] Main `gerona12.netlify.app` still **200**
- [ ] ES / EN / AR still work; Arabic `dir=rtl`
- [ ] Main site name still **`gerona12`** (unchanged)
