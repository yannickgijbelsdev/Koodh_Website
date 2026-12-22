# Securityrapport – pentest 19-12-2026 03:38 (Europe/Brussels)

**Type run:** volledig (nachtelijke run). Bijgewerkt rapport: deze run bouwt verder op de run van 19-12-2026 01:47 (die scande commit `9ff750d315faf834ff76c937063106182e0dbb7e`). `main` is in deze branch binnengehaald met een merge (geen rebase, geen history rewrite).
**Repository:** `yannickgijbelsdev/Koodh_Website` (publiek) – gescand op commit `49fc137260684e728ad7a5cebc0bb7bac18c2f7f`
**Branch met fixes:** `security/pentest-2026-12-19-0147`

**Update 22-12-2026 03:38 (volledige run):** `main` (nu commit `a82cfe1bf532e2c4c2682c74173e4c2dd3e381c3`) is opnieuw in deze branch gemerged. Nieuw op `main`: de website-test (PR #2 en #3: `app/[lang]/website-test/page.tsx`, `components/WebsiteTest.tsx`, `lib/websiteTest.ts`, `next.config.ts`). Nagekeken: de browser stuurt het ingevulde adres rechtstreeks naar `https://127.be/api/site-test` en toont de gestreamde JSON-resultaten. Alle tekst uit dat antwoord wordt via React als tekst gerenderd (geen `dangerouslySetInnerHTML`, `code`-stukken worden als `<code>`-element opgebouwd). De CSP laat alleen de origin van die test-URL extra toe in `connect-src`. De knop naar het contactformulier geeft het resultaat mee als `msg`-parameter; het formulier knipt die af op 1200 tekens en zet ze alleen in het tekstveld, de bezoeker moet zelf versturen. **Geen nieuwe bevindingen in deze repo.** Opmerking: de eigenlijke test (een server die op vraag van een bezoeker een willekeurige URL ophaalt) draait in de repo `127_BE_KDH`, die niet in de scope van deze scan zit. Daar hoort de SSRF-bescherming (geen interne IP's, geen redirects naar interne adressen, rate limit) te zitten; laat die repo eens apart nakijken. Opnieuw gescand: gitleaks (werkboom en volledige historie, 0 treffers), semgrep (lokale regelset, niets nieuws), `npm ci` + `npm audit --omit=dev` (0 kwetsbaarheden) + `tsc --noEmit` + `next build`: OK na de merge.

**Update 22-12-2026 00:38 (incrementele run):** `main` (nu commit `85ba7e527731c5437ad2b4c22af1f3065a105c6c`) is opnieuw in deze branch gemerged. Nieuw op `main`: twee commits van 21-12-2026 die de kicker-regel op de homepage weghalen (`app/[lang]/page.tsx`, `app/globals.css`). Enkel vaste teksten en CSS verwijderd, geen invoer, geen API-wijziging. **Geen nieuwe bevindingen.** `npm ci` + `npm audit --omit=dev` (0 kwetsbaarheden) + `next build`: OK na de merge.

**Update 20-12-2026 03:38 (volledige run):** `main` (nu commit `d21efd7421e35cf7387cacef5ce533aa9a9ba418`) is opnieuw in deze branch gemerged. Nieuw op `main` sinds vorige run: twee commits rond de prijscalculator (`components/PriceCalc.tsx`, `lib/combos.ts`, `app/[lang]/page.tsx`, `app/globals.css`). Nagekeken: enkel client-side state en vaste teksten, geen nieuwe invoer naar de server, geen `dangerouslySetInnerHTML`, geen secrets. **Geen nieuwe bevindingen.** `npm audit`: 0 kwetsbaarheden. `npm ci` + `next build`: OK na de merge.

## Samenvatting

| Ernst | Aantal | Opgelost in deze branch |
|---|---|---|
| Kritiek | 0 | – |
| Hoog | 0 | – |
| Middel | 1 | 1 (run 01:47) |
| Laag | 2 | 1 (run 03:38) |
| Info | 3 | – |

Nieuw in deze run: bevinding 3 (Laag, opgelost) en bevinding 5 (Info). De nieuwe code sinds de vorige run (contactformulier naar Noxdock met mail als terugval, nieuws op de homepage, Clara via de host bij hairpin NAT, SEO-aanpassingen, NL als standaardtaal) is volledig nagelezen; de rest van de repo is opnieuw kort gecontroleerd.

## Bevindingen

### 1. [Middel] Stored XSS via video-embeds in nieuwsartikels – OPGELOST (run 01:47)

- **Bestanden:** `lib/sanitize.ts` regel 47–55 (iframe-transform) en `components/Consent.tsx` regel 76–82 (`EmbedGate`).
- **Wat is het risico?** Artikels uit Clara worden op de server opgeschoond met `sanitize-html`, zodat zelfs een misbruikt Clara-account geen script op koodh.com kan zetten. Twee gaten in de iframe-regel maakten dat toch mogelijk:
  1. Een `data-src`-attribuut dat al in de artikel-HTML stond, bleef ongecontroleerd staan (sanitize-html controleert alleen `src`, niet `data-*`). Een `<iframe data-src="javascript:…">` overleefde de opschoning.
  2. De hostcontrole keek alleen naar de hostnaam, niet naar het protocol. Een adres als `javascript://www.youtube.com/…` heeft als hostnaam `www.youtube.com` en werd als geldig YouTube-adres doorgelaten.
  Zodra een bezoeker alle cookies aanvaardt, zet `EmbedGate` die `data-src` als `src` op de iframe. Een `javascript:`-adres draait dan in de context van koodh.com. De CSP houdt dit niet tegen, want `script-src` bevat `'unsafe-inline'` (zie bevinding 2).
- **Hoe zou een aanvaller dit gebruiken (concept):** iemand met schrijfrechten in Clara voor de Koodh-nieuwscategorie (of iemand die de Clara-API overneemt) plaatst een artikel met zo'n iframe. Elke bezoeker die cookies aanvaardt, voert dan het script van de aanvaller uit op koodh.com: pagina's aanpassen, het offerteformulier omleiden, bezoekers phishen.
- **Fix (toegepast in commit `c5daad0`):**
  - `lib/sanitize.ts`: een `data-src` uit de artikel-HTML wordt altijd weggegooid; alleen een gecontroleerde `src` wordt `data-src`. Het adres moet `https:` zijn én de host moet in de lijst staan.
  - `components/Consent.tsx`: extra vangnet in de browser. Een iframe wordt alleen geladen als het adres begint met `https://www.youtube-nocookie.com/`, `https://www.youtube.com/` of `https://player.vimeo.com/`; anders wordt de iframe verwijderd.
  - In deze run opnieuw nagekeken: de fix staat er nog en is na de merge met `main` ongewijzigd (main raakte deze bestanden niet aan).

### 2. [Laag] CSP staat `'unsafe-inline'` toe voor scripts – AANBEVELING

- **Bestand:** `next.config.ts` regel 9.
- **Wat is het risico?** Als er ooit ergens HTML-injectie lukt, houdt de Content-Security-Policy inline scripts en `javascript:`-adressen niet tegen. Bevinding 1 toonde dat dit vangnet nu ontbreekt.
- **Hoe zou een aanvaller dit gebruiken (concept):** geen zelfstandige aanval; het maakt elk ander HTML-injectielek meteen bruikbaar voor script-uitvoering.
- **Fix (aanbeveling):** stap over op een CSP met nonce (Next.js middleware/proxy die per request een nonce zet) of met een hash voor het ene inline script in `app/[lang]/layout.tsx` (thema/motion), en haal `'unsafe-inline'` uit `script-src`. Niet toegepast: dit verandert hoe alle pagina's gerenderd worden (statische pagina's worden dynamisch bij nonces) en hoort getest te worden in een preview.

### 3. [Laag] Ongecontroleerde `page_url` wordt doorgestuurd naar Noxdock – OPGELOST (run 03:38)

- **Bestanden:** `app/api/contact/route.ts` regel 36 en `app/api/quote/route.ts` regel 42 (vóór de fix: `page_url: text(b.page_url, 300)`); nieuwe helper `pageUrl` in `lib/noxdock.ts` regel 14–23.
- **Wat is het risico?** Het contact- en offerteformulier sturen een veld `page_url` mee naar Noxdock (Koodh Support). De server nam elke tekst aan als "adres", ook `javascript:…` of `data:…`. Dat verzoek wordt door koodh.com met het HMAC-geheim van het platform "website" ondertekend, dus Noxdock vertrouwt de inhoud. Als Noxdock dit veld ooit als klikbare link toont aan een medewerker, kan dat een XSS-aanval op de supportomgeving worden. Of dat vandaag zo is, hangt af van hoe Noxdock het veld rendert (niet in deze repo).
- **Hoe zou een aanvaller dit gebruiken (concept):** een bezoeker stuurt rechtstreeks een POST naar `/api/contact` of `/api/quote` met een `page_url` die een script-link bevat. De medewerker opent het ticket in Noxdock en klikt op "pagina"; het script draait dan met de sessie van de medewerker.
- **Fix (toegepast in commit `658bd6a`):** `page_url` wordt alleen nog doorgestuurd als het een geldig `http:`/`https:`-adres is (max. 300 tekens); anders wordt het een lege string. Voor gewone bezoekers verandert er niets (het offerteformulier stuurt `location.href`; het contactformulier stuurt geen `page_url`). Aanbeveling voor de Noxdock-kant: daar ook links uit integraties alleen als `http(s)` renderen.

### 4. [Info] Rate limiting van contact- en offerteformulier is per container

- **Bestanden:** `app/api/contact/route.ts` regel 7–16, `app/api/quote/route.ts` regel 10–18.
- Maximaal 5 berichten per IP per 10 minuten, in het geheugen van één container. Het IP wordt als laatste adres uit `X-Forwarded-For` gelezen (de proxy voegt het echte IP achteraan toe), dus niet te vervalsen zolang de site achter de meegeleverde nginx-config of Traefik staat. Bij een herstart, meerdere containers of wanneer de tabel boven 5000 IP's komt (dan wordt ze leeggemaakt) is de limiet minder strikt. Nu ook het contactformulier tickets in Noxdock aanmaakt, kan spam met veel IP-adressen (bv. IPv6) de supportwachtrij vullen. Geen directe actie nodig; bij misbruik een captcha (bv. Turnstile) toevoegen.

### 5. [Info] Nieuwe Noxdock- en Clara-terugval via de Docker-host nagekeken – geen lek, wel mogelijke dubbele tickets

- **Bestanden:** `lib/noxdock.ts` regel 25–76, `lib/clara.ts` regel 33–111.
- **Nagekeken en in orde:**
  - **HMAC naar Noxdock:** handtekening over `tijdstempel + methode + pad + sha256(body)` met `NOXDOCK_SECRET` (alleen server-side, `import "server-only"`, geen `NEXT_PUBLIC_`). Het geheim komt nooit in logs of antwoorden.
  - **TLS bij de host-terugval:** de verbinding gaat naar het IP van de Docker-host, maar `servername` is de echte hostnaam. Node controleert het certificaat dan tegen die naam (`rejectUnauthorized` staat standaard aan), dus een ander toestel op dat IP kan zich niet voordoen als Noxdock/Clara. Geen `rejectUnauthorized: false` gevonden.
  - **SSRF:** de doel-URL's komen uitsluitend uit omgevingsvariabelen (`NOXDOCK_URL`, `CLARA_API_BASE`); slugs/id's van bezoekers worden met `isSafeKey` gecontroleerd voor ze in het Clara-pad komen. Geen fetch op een door de bezoeker gekozen adres.
  - **Mail-terugval (contact):** CR/LF uit de naam wordt verwijderd, het e-mailadres moet aan een strikte regex voldoen (geen spaties, `<>`, `,`, `;`) en gaat als gestructureerd `replyTo`-object naar nodemailer; geen header-injectie mogelijk. Ontvanger komt uit de configuratie, niet uit de invoer.
- **Kanttekening (geen security-lek):** als het rechtstreekse verzoek naar Noxdock pas na de time-out van 5 s faalt terwijl Noxdock het wel verwerkte, wordt hetzelfde verzoek via de host opnieuw verstuurd en kan er een dubbel ticket ontstaan. Optioneel: alleen via de host proberen bij verbindingsfouten (geen time-out), of een idempotentiesleutel meesturen.

### 6. [Info] Overige controles – geen problemen

- **Secrets:** gitleaks over de volledige git-historie: niets gevonden. Geen `.env`, sleutels of wachtwoorden in de repo of in de historie; `NOXDOCK_SECRET` en SMTP-gegevens komen uit omgevingsvariabelen. (De README verwijst naar een `.env.example` die niet in de repo staat; geen risico, wel handig om toe te voegen met placeholders.)
- **Dependencies:** `npm audit` (prod én dev): 0 kwetsbaarheden. Next.js 16.5.1, sanitize-html 2.18.x, nodemailer 10.x.
- **Security headers:** CSP, HSTS (preload), `X-Frame-Options: DENY` + `frame-ancestors 'none'`, `nosniff`, Referrer-Policy, Permissions-Policy en COOP staan goed in `next.config.ts`; `poweredByHeader` uit. De nieuwe `rewrites`/`redirects` (NL als standaard) sturen alleen naar interne paden: geen open redirect.
- **nginx (`deploy/nginx.conf`):** `server_tokens off`, alleen TLS 1.2/1.3, dotfiles geblokkeerd, `client_max_body_size 1m`, HTTP → HTTPS. In orde.
- **Dockerfile:** multi-stage, draait als niet-root gebruiker `app`. Kleine aanbevelingen: pin `node:22-alpine` op een digest (semgrep `dockerfile-source-not-pinned`) en zet `.env*` in `.dockerignore`, zodat een lokaal `.env`-bestand nooit in de build-context of de build-laag terechtkomt (niet toegepast omdat niet zeker is of de deploy een `.env` in de build-context verwacht).
- **XSS:** `dangerouslySetInnerHTML` alleen op opgeschoonde Clara-HTML (`cleanArticleHtml`), op JSON-LD (met `<` ge-escaped) en op een vast inline script. `innerHTML` in `components/koodh-logo-mount.js` gebruikt alleen vaste SVG-tekst. Nieuwsafbeeldingen op de homepage worden met `isSafeImage` (alleen `https:`) gecontroleerd en via `next/image` met `remotePatterns` geladen.
- **Semgrep** (lokale regels JavaScript/TypeScript/Dockerfile): enkel ruis of hierboven besproken punten.

## Build- en testresultaten (na de fix)

- `git merge origin/main`: zonder conflicten.
- `npm ci`: OK
- `npm audit --omit=dev` en `npm audit`: 0 kwetsbaarheden
- `npx tsc --noEmit`: OK, geen fouten
- `npm run build` (Next.js 16.5.1): OK
- Geen lint- of testscript aanwezig in `package.json`.

## Wat nog bij jou ligt

- Beslissen over bevinding 2 (CSP zonder `'unsafe-inline'`).
- Nagaan hoe Noxdock `page_url` en andere integratievelden toont (bevinding 3, kant Noxdock).
- Optioneel: captcha bij misbruik (bevinding 4), idempotentie bij de Noxdock-terugval (bevinding 5), digest-pin en `.env*` in `.dockerignore` (bevinding 6).
- Geen sleutelrotatie of history-rewrite nodig voor deze repo.

---
⚠️ Niet mergen of deployen zonder akkoord van Yannick.
