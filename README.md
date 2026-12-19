# koodh.com

Website of Koodh, built with Next.js (App Router). Pages are rendered on the server in English and Dutch.

## Languages

English has no prefix (`/pricing`), Dutch lives under `/nl` (`/nl/pricing`). The EN/NL switch opens the same page in the other language. Every page names its counterpart for search engines (hreflang). News articles come from Clara and exist in English only, so `/nl/nieuws/...` points to the English address as canonical.

Every text is written as `{ en: "...", nl: "..." }`, and the build fails if one is missing.

## Where to change what

| What | File |
| --- | --- |
| Prices (copied from Odoo) | `lib/prices.ts` |
| Products, services, client work | `lib/site.ts` |
| Short interface texts | `lib/ui.ts` |
| Homepage and other page texts | top of each `app/[lang]/.../page.tsx` |
| Colours and type | top of `app/globals.css` |
| Map of NL and BE | `lib/map.ts` (generated once from Natural Earth) |

News comes from Clara (`lib/clara.ts`, refreshed every 60 seconds) and is cleaned on the server (`lib/sanitize.ts`).

## Motion

`components/Motion.tsx` is one loop that writes scroll and pointer positions as CSS variables. The look is in the Motion part of `app/globals.css`. Visitors who ask their device for less motion get a still page, and without scripts everything is visible.

## Contact form

`app/api/contact/route.ts` sends mail over SMTP. Set the variables from `.env.example` in the container. Until then the form says that nothing was sent and offers a prefilled e-mail.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
docker build -t koodh-web .
docker run -d --name koodh-web --restart unless-stopped --env-file .env -p 127.0.0.1:3000:3000 koodh-web
```

Put nginx in front (see `deploy/nginx.conf`). Security headers are set in `next.config.ts`.

Optional: `CLARA_API_BASE`, `CLARA_SITE` and `CLARA_CATEGORY`.
