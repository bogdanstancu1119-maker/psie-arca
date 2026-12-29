// social/publica.mjs — publică în reţele ce a depus Hydra în coadă.
// Rulează în GitHub Actions (vezi .github/workflows/publica-social.yml).
// Tokenurile stau în secretele repo-ului: Hydra nu le vede şi nu le are.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const COADA = 'social/COADA';
const REZULTATE = 'social/REZULTATE';
const BAZA = 'https://hidra-smart-core.com';

async function facebook(text, link) {
  const pagina = String(process.env.FB_PAGE_ID || '').trim();
  const token = String(process.env.FB_PAGE_TOKEN || '').trim();
  if (!pagina || !token) {
    return { canal: 'facebook', ok: false, motiv: 'FB_PAGE_ID sau FB_PAGE_TOKEN lipseşte din secretele repo-ului' };
  }
  const r = await fetch('https://graph.facebook.com/v25.0/' + pagina + '/feed', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: text, link: link || undefined, access_token: token }),
  });
  const d = await r.json().catch(function () { return {}; });
  if (!r.ok || d.error) {
    return { canal: 'facebook', ok: false, motiv: String((d.error && d.error.message) || ('HTTP ' + r.status)) };
  }
  return {
    canal: 'facebook',
    ok: true,
    id_post: d.id || null,
    url: d.id ? 'https://www.facebook.com/' + String(d.id).replace('_', '/posts/') : null,
  };
}

async function linkedin(text, link) {
  const token = String(process.env.LINKEDIN_TOKEN || '').trim();
  if (!token) {
    return { canal: 'linkedin', ok: false, motiv: 'LINKEDIN_TOKEN lipseşte din secretele repo-ului' };
  }
  let autor = String(process.env.LINKEDIN_AUTHOR || '').trim();
  if (!autor) {
    const eu = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: 'Bearer ' + token },
    })
      .then(function (r) { return r.json(); })
      .catch(function () { return {}; });
    if (eu && eu.sub) autor = 'urn:li:person:' + eu.sub;
  }
  if (!autor) {
    return { canal: 'linkedin', ok: false, motiv: 'LINKEDIN_AUTHOR lipseşte şi /v2/userinfo nu a dat identitatea' };
  }
  const r = await fetch('https://api.linkedin.com/v2/ugcPosts', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
      'X-Restli-Protocol-Version': '2.0.0',
    },
    body: JSON.stringify({
      author: autor,
      lifecycleState: 'PUBLISHED',
      specificContent: {
        'com.linkedin.ugc.ShareContent': {
          shareCommentary: { text: String(text || '').slice(0, 2900) },
          shareMediaCategory: 'ARTICLE',
          media: [
            {
              status: 'READY',
              originalUrl: link || BAZA + '/servicii',
              title: { text: 'Hydra — oferta publică' },
            },
          ],
        },
      },
      visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
    }),
  });
  const d = await r.json().catch(function () { return {}; });
  if (!r.ok) return { canal: 'linkedin', ok: false, motiv: String(d.message || ('HTTP ' + r.status)) };
  return {
    canal: 'linkedin',
    ok: true,
    id_post: d.id || null,
    url: d.id ? 'https://www.linkedin.com/feed/update/' + d.id : null,
  };
}

const PUBLICATORI = { facebook: facebook, linkedin: linkedin };

async function main() {
  mkdirSync(REZULTATE, { recursive: true });
  const fisiere = existsSync(COADA)
    ? readdirSync(COADA).filter(function (n) { return n.endsWith('.json'); })
    : [];
  let publicate = 0;
  let sarite = 0;
  for (const nume of fisiere) {
    const id = nume.replace(/\.json$/, '');
    const chitanta = join(REZULTATE, id + '.json');
    if (existsSync(chitanta)) { sarite += 1; continue; }
    let cerere = null;
    try { cerere = JSON.parse(readFileSync(join(COADA, nume), 'utf8')); } catch (e) { continue; }
    const canale = Array.isArray(cerere.canale) ? cerere.canale : [];
    const rezultate = [];
    for (const canal of canale) {
      const f = PUBLICATORI[canal];
      if (!f) {
        rezultate.push({ canal: canal, ok: false, motiv: 'canal necunoscut pentru colaborare' });
        continue;
      }
      try {
        rezultate.push(await f(cerere.text, cerere.link_comanda));
      } catch (e) {
        rezultate.push({ canal: canal, ok: false, motiv: String((e && e.message) || e) });
      }
    }
    writeFileSync(
      chitanta,
      JSON.stringify(
        {
          id: id,
          la: new Date().toISOString(),
          sursa: 'github-actions',
          canale: canale,
          rezultate: rezultate,
          text_lungime: String(cerere.text || '').length,
        },
        null,
        2
      ) + '\n'
    );
    publicate += rezultate.filter(function (r) { return r.ok; }).length;
    console.log(
      id + ': ' + rezultate
        .map(function (r) { return r.canal + ' ' + (r.ok ? 'ok' : 'refuzat (' + r.motiv + ')'); })
        .join(', ')
    );
  }
  console.log('publicate: ' + publicate + ' · chitanţe existente: ' + sarite + ' · în coadă: ' + fisiere.length);
  if (!fisiere.length) console.log('coada e goală: nimic de publicat');
}

main().catch(function (e) { console.error(e); process.exit(1); });
