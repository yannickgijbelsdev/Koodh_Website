# Securityrapport – pentest 19-12-2026 01:47 (Europe/Brussels)

**Type run:** incrementeel (manueel gestart om 01:47; alleen repo's met nieuwe commits op `main` in de laatste 3u15)
**Repository:** `yannickgijbelsdev/Koodh_Website` – gescand op commit `9ff750d315faf834ff76c937063106182e0dbb7e`
**Branch met fixes:** `security/pentest-2026-12-19-0147`

## Samenvatting

| Ernst | Aantal | Opgelost in deze branch |
|---|---|---|
| Kritiek | 0 | – |
| Hoog | 0 | – |
| Middel | 1 | 1 |
| Laag | 1 | 0 (aanbeveling) |
| Info | 2 | – |

## Bevindingen

### 1. [Middel] Stored XSS via video-embeds in nieuwsartikels – OPGELOST

- **Bestanden:** `lib/sanitize.ts` regel 47–55 (iframe-transform) en `components/Consent.tsx` regel 76–82 (`EmbedGate`).
- **Wat is het risico?** Artikels uit Clara worden op de server opgeschoond met `sanitize-html`, zodat zelfs een misbruikt Clara-account geen script op koodh.com kan zetten. Twee gaten in de iframe-regel maakten dat toch mogelijk:
  1. Een `data-src`-attribuut dat al in de artikel-HTML stond, bleef ongecontroleerd staan (sanitize-html controleert alleen `src`, niet `data-*`). Een `<iframe data-src="javascript:…">` overleefde de opschoning.
  2. De hostcontrole keek alleen naar de hostnaam, niet naar het protocol. Een adres als `javascript://www.youtube.com/…` heeft als hostnaam `www.youtube.com` en werd als geldig YouTube-adres doorgelaten.
  Zodra een bezoeker alle cookies aanvaardt, zet `EmbedGate` die `data-src` als `src` op de iframe. Een `javascript:`-adres draait dan in de context van koodh.com. De CSP houdt dit niet tegen, want `script-src` bevat `'unsafe-inline'` (zie bevinding 2).
- **Hoe zou een aanvaller dit gebruiken (concept):** iemand met schrijfrechten in Clara voor de Koodh-nieuwscategorie (of iemand die de Clara-API overneemt) plaatst een artikel met zo'n iframe. Elke bezoeker die cookies aanvaardt, voert dan het script van de aanvaller uit op koodh.com: pagina's aanpassen, het offerteformulier omleiden, bezoekers phishen.
- **Fix (toegepast):**
  - `lib/sanitize.ts`: een `data-src` uit de artikel-HTML wordt altijd weggegooid; alleen een gecontroleerde `src` wordt `data-src`. Het adres moet `https:` zijn én de host moet in de lijst staan.
  - `components/Consent.tsx`: extra vangnet in de browser. Een iframe wordt alleen geladen als het adres begint met `https://www.youtube-nocookie.com/`, `https://www.youtube.com/` of `https://player.vimeo.com/`; anders wordt de iframe verwijderd.
  - Getest: beide aanvalsvarianten leveren na de fix geen iframe meer op; een gewone YouTube-embed werkt nog (`https://www.youtube-nocookie.com/embed/…`).

### 2. [Laag] CSP staat `'unsafe-inline'` toe voor scripts – AANBEVELING

- **Bestand:** `next.config.ts` regel 9.
- **Risico:** als er ooit ergens HTML-injectie lukt, houdt de Content-Security-Policy inline scripts en `javascript:`-adressen niet tegen. Bevinding 1 toonde dat dit vangnet nu ontbreekt.
- **Aanbeveling:** stap over op een CSP met nonce (Next.js middleware/proxy die per request een nonce zet) of met een hash voor het ene inline script in `app/[lang]/layout.tsx` (thema/motion), en haal `'unsafe-inline'` uit `script-src`. Niet toegepast: dit verandert hoe alle pagina's gerenderd worden (statische pagina's worden dynamisch bij nonces) en hoort getest te worden in een preview.

### 3. [Info] Rate limiting van contact- en offerteformulier is per container

- **Bestanden:** `app/api/contact/route.ts` regel 7–15, `app/api/quote/route.ts` regel 10–18.
- Maximaal 5 berichten per IP per 10 minuten, in het geheugen van één container. Het IP wordt correct als laatste adres uit `X-Forwarded-For` gelezen (nginx voegt het echte IP achteraan toe), dus niet te vervalsen zolang de site achter de meegeleverde nginx-config staat. Bij een herstart of meerdere containers is de limiet minder strikt. Geen actie nodig; bij misbruik eventueel een captcha (Turnstile) toevoegen.

### 4. [Info] Overige controles – geen problemen

- **Secrets:** gitleaks over de volledige git-historie: niets gevonden. Geen `.env` of sleutels in de repo; `NOXDOCK_SECRET` en SMTP-gegevens komen uit omgevingsvariabelen en worden alleen op de server gebruikt (geen `NEXT_PUBLIC_`).
- **Dependencies:** `npm audit --omit=dev`: 0 kwetsbaarheden. `package-lock.json` aanwezig.
- **Security headers:** CSP, HSTS (preload), `X-Frame-Options: DENY` + `frame-ancestors 'none'`, `nosniff`, Referrer-Policy, Permissions-Policy en COOP staan goed in `next.config.ts`; `poweredByHeader` uit.
- **Dockerfile:** multi-stage, draait als niet-root gebruiker `app`. Kleine aanbeveling: pin `node:22-alpine` op een digest voor reproduceerbare builds.
- **Open redirects / path traversal:** slugs en id's worden met `isSafeKey` gecontroleerd voor ze naar Clara gaan; redirects gaan alleen naar interne paden.
- **Offerte → Noxdock:** het verzoek wordt op de server met HMAC (tijdstempel + body-hash) ondertekend; de invoer wordt afgekapt en gevalideerd.
- Semgrep kon de regelsets niet downloaden (netwerk geblokkeerd in de scanomgeving); de code is handmatig nagekeken.

## Build- en testresultaten (na de fix)

- `npm ci`: OK
- `npx tsc --noEmit`: OK, geen fouten
- `npm run build` (Next.js 16.5.1): OK
- Geen lint- of testscript aanwezig in `package.json`.

## Wat nog bij jou ligt

- Beslissen over bevinding 2 (CSP zonder `'unsafe-inline'`).
- Geen sleutelrotatie of history-rewrite nodig voor deze repo.
