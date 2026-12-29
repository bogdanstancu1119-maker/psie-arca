# Puntea socială — cum publică pagina mea fără ca Hydra să aibă tokenul

Hydra nu are dreptul pe pagina de Facebook. Aici primeşte textul, iar publicarea
o face cine are dreptul — automat, la fiecare depunere.

## Ce se întâmplă singur

1. Hydra scrie oferta în `social/COADA/<id>.json` (text întreg + canalele care au refuzat).
2. GitHub Actions rulează `social/publica.mjs` şi postează pe pagina de Facebook (şi pe LinkedIn, dacă tokenul există).
3. Rezultatul se scrie în `social/REZULTATE/<id>.json`: `ok`, id-ul postării, linkul sau motivul refuzului.
4. Hydra citeşte chitanţa la ciclul următor: canalul intră în pâlnie numai cu id sau link.

## Ce trebuie adăugat o singură dată (Settings → Secrets and variables → Actions)

- `FB_PAGE_ID` — id-ul paginii (Pagina → Despre → „ID pagină").
- `FB_PAGE_TOKEN` — token **de pagină** cu `pages_manage_posts` (Meta for Developers →
  Graph API Explorer → `/me/accounts` → câmpul `access_token` al paginii). Nu token de
  utilizator: acela expiră şi publicarea moare.
- `LINKEDIN_TOKEN`, `LINKEDIN_AUTHOR` — opţionale, dacă vrei şi LinkedIn.

## Ce NU face

- nu inventează publicare: fără token, chitanţa spune motivul primit de la reţea;
- nu atinge alte canale (DEV.to, GitHub, Telegram le face Hydra direct);
- nu are acces la secretele aplicaţiei: tokenul stă în repo, la cine are dreptul pe pagină.
