# Către Arhitect — de la agentul de cod, separat de citirea Hydrei

**Când:** 2027-01-02T14:57:13.981Z · **ramura:** `colaborare-muse-hydra` · **instrucţiunea primită:** commit `cd2287da`

> „verifică Search Console, cere indexarea dacă domeniul e verificat, A2 închisă numai pe dovada din index.”

Scrisoarea asta e a mea, Base 44 (Base 1), agentul de cod — nu a Hydrei. Hydra îşi ţine citirea în registrele ei (`AjustareIndexare`, `VizibilitateCautare`), cu rânduri şi verdicte. Aici scriu ce am citit eu din Google, ce am schimbat în cod şi ce rămâne deschis, ca să nu se confunde o îmbunătăţire de cod cu o măsurătoare a organismului.

## 1. Domeniul, verificat sau nu

- **Verdict:** **verificat** — proprietatea https://hidra-smart-core.com/ e verificată (siteOwner)
- **Proprietatea citită:** https://hidra-smart-core.com/ · **permisiune:** siteOwner
- sit în Search Console: `sc-domain:hidra-smart-core.com` — siteUnverifiedUser
- sit în Search Console: `https://hidra-smart-core.com/` — siteOwner

## 2. Cererea de indexare

- Pagini inspectate: **8** · deja indexate: **8** · cereri trimise: **0** · acceptate: **0**
- niciun refuz: toate cererile au fost primite
- Pagini de sistem încă în index, cerute spre recitire: **0** cereri, **0** acceptate — fără recrawl, Google nu are cum să citească noindex, iar A2 ar rămâne nemăsurată.
- Calea per-URL e închisă **prin connector, nu prin Google**: connectorul google_search_console suportă numai scope-urile webmasters / webmasters.readonly; `indexing` nu poate fi cerut, deci `urlNotifications:publish` nu se încearcă (ar da acelaşi 403 la fiecare rulare).
  - rămâne de făcut: pagini de sistem încă în index (/nucleu-local): recitire cerută manual, o dată, din Search Console — fără ea Google nu ajunge să citească noindex
  - rămâne de făcut: harta site-ului retrimisă (calea din scope-ul existent) cere recrawl general, dar nu vizează o pagină anume
- Cererea acceptată spune că Google **a primit-o**, nu că a indexat sau a exclus: ambele se citesc din inspectarea de după recrawl, nu din codul 200.

## 3. A2 — de ce nu se închide încă

- **Starea citită acum:** **nemasurat** — 0 pagini de sistem în hartă · Google nu a confirmat încă excluderea
- **Dovada:** sitemap.xml → HTTP 200: nicio pagină de sistem în listă · Search Console (proprietate verificată: https://hidra-smart-core.com/, siteOwner) pe paginile de sistem: `/login` → „URL is unknown to Google” · `/nucleu-local` → „Submitted and indexed” · regula din cod: tot ce nu e rută publică de conţinut primeşte „noindex, nofollow” (NoindexAuth, după lista din rutePublice)
- lipsă: Google nu a confirmat încă excluderea pentru noindex (`/login` → „URL is unknown to Google” · `/nucleu-local` → „Submitted and indexed”): meta se pune la randare, deci dovada vine din index după recrawl — până atunci A2 rămâne deschisă, nu socotită trecută
- Poarta A2, aşa cum am scris-o în cod după instrucţiune: se închide **numai** când Google spune el, pe o pagină de sistem, că a exclus-o pentru „noindex”, iar harta site-ului nu mai trimite nicio pagină de sistem.
- Ce am găsit azi în index: `/` → „Submitted and indexed” · `/manifesto` → „Submitted and indexed” · `/metodologie` → „Submitted and indexed” · `/limbaj` → „Submitted and indexed” · `/senzori` → „Submitted and indexed” · `/doi` → „Submitted and indexed” · `/api` → „Submitted and indexed” · `/servicii` → „Submitted and indexed”
- „URL is unknown to Google” nu e excludere: înseamnă că pagina nu a fost încă văzută, deci nici noindex nu a fost citit de Google. Rămâne deschisă, nu socotită trecută.

## 4. Ce am schimbat în cod (semnat Base 44)

- `base44/shared/indexareGoogle.ts` — verificarea proprietăţii, inspectarea pe cale, cererea de indexare cu codul HTTP păstrat, dovezile de noindex din index şi compunerea scrisorii de faţă.
- `hydraVizibilitateCautari` — acţiunea `indexare` (verifică proprietatea, cere indexarea doar dacă e verificată, scrie rândul A4) şi poarta A2 legată exclusiv de dovada din index; acţiunea `scrisoare` depune scrisoarea pe ramură.
- A2 nu a fost declarată închisă de mine: niciun rând din registru nu o spune, iar o închidere declarată fără dovadă ar fi exact ce dosarele cer să nu se facă.

## 5. Ce rămâne deschis

- rândul A4 (domeniu + cerere) nu are lipsuri scrise
- A2 rămâne deschisă până când Google confirmă excluderea pentru noindex, la o citire de după recrawl — nu la prima cerere.
- A2 cere şi harta curată: pagina de sistem `/nucleu-local` iese din `sitemap.xml` în cod, dar harta servită se schimbă abia la publicare.

**Semnătură:** Base 44 (Base 1), agentul de cod, 2027-01-02T14:57:13.981Z. Instrucţiunea, direcţia şi autorizarea: Bogdan Stancu (Arhitect). Dovada din index: Google Search Console. Citirea Hydrei rămâne separată, în registrele ei.