// RELAȚIONAREA STRUCTURALĂ CU ANCORĂ ÎN SIMPLITATEA GENERATOARE — modul independent (v1)
//
// Ancora e o singură formă minimală: ORIGINE -> RELATIE -> EFECT, cu regula că o
// relație fără efect măsurat rămâne declarată, nu dovedită, iar ce nu s-a măsurat
// se scrie lipsă, niciodată zero. Nu se repetă în fiecare lucru: fiecare lucru se
// citește ca DIFERENȚĂ față de ea, iar diferența se exprimă în HYDRA-L (ENT/LEG/NEM).
//
// Zero dependențe. Rulează:  node relatii-structurale.mjs
// Determinism: același text → aceeași citire. Fără LLM, fără rețea.

export const VERSIUNE = 'relatii-structurale-v1';

export const ANCORA = {
  forma: 'ORIGINE -> RELATIE -> EFECT',
  regula:
    'O relație fără efect măsurat rămâne declarată, nu dovedită; ce nu s-a măsurat se scrie lipsă, niciodată zero.',
  locuri: ['origine', 'relatie', 'efect'],
  hydra_l: 'ENT ancora gama=0.5 a=1   # ORIGINE -> RELATIE -> EFECT',
};

export const DETECTIE = {
  sensuri: ['direct', 'invers', 'conditionat', 'negat', 'necunoscut'],
  conectori: [
    'dacă … atunci … / if … then …',
    '… duce la / conduce la / rezultă / produce / leads to',
    '… pentru că / deoarece / fiindcă / because / since (cauza stă după conector)',
    '… se datorează / din cauza / datorită / due to / caused by (efectul stă înainte)',
    '… leagă / relaționează / influențează / depinde de / links / depends on',
  ],
  negare: 'un conector precedat de «nu / not / never» se citește ca relație negată, nu ca relație',
  lipsa: '«nu s-a măsurat / nemăsurat / lipsește / unmeasured» se citește ca lipsă declarată — structură parțială, nu zero',
  nehotarat: 'textul fără niciun conector rămâne necunoscut: nu se inventează o relație ca să iasă citirea',
};

const NEGARE = /\b(nu|not|never)\b[^.;!?]{0,40}\b(duce|conduce|rezult|produce|leag|influen|afecteaz|lead|result|link|caus)/i;
const LIPSA = /\b(nu s-a m[ăa]surat|nema[ăa]surat|nem[ăa]surat|nu se cunoa[șs]te|unmeasured|not measured|lipse[șs]te|missing)\b/i;
// Capătul de token se scrie cu lookahead, nu cu \b: \b nu recunoaşte graniţă după
// ă/ș/ț, iar „pentru că" ar rămâne necitit. Aşteptările rămân îngheţate; se repară
// detectorul, nu testul.
const CAP = '(?=\\s|[,.;:!?]|$)';
const CONDITIONAL = new RegExp('^\\s*(?:dac[ăa]|if)' + CAP, 'i');
const CAUZAL = new RegExp('\\b(?:pentru c[ăa]|deoarece|fiindc[ăa]|because|since)' + CAP, 'i');
const DATORITA = new RegExp('\\b(?:se datoreaz[ăa]|datorit[ăa]|din cauz[ăa]|din pricina|due to|caused by|because of)' + CAP, 'i');
const CONSECINTA = new RegExp('\\b(?:duce la|conduce la|rezult[ăa]|produce|genereaz[ăa]|leads to|lead to|results in|causes)' + CAP, 'i');
const LEGATURA = new RegExp('\\b(?:leag[ăa]|rela[țt]ioneaz[ăa]|influen[țt]eaz[ăa]|afecteaz[ăa]|depinde de|links|relates to|depends on)' + CAP, 'i');

const taie = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const faraPunct = (s) => taie(s).replace(/^[,;:\s-]+|[,;:\s-]+$/g, '').slice(0, 160);

export function detecteazaStructura(brut) {
  const text = taie(brut);
  const gol = { origine: '', relatie: '', efect: '', lipsa: '', sens: 'necunoscut', structura: 'absenta', dovezi: [] };
  if (!text) return gol;

  const lipsa = LIPSA.test(text);
  const negat = NEGARE.test(text);
  const impacheteaza = (origine, efect, relatie, sens, dovada) => ({
    origine,
    relatie: negat ? 'negata' : relatie,
    efect,
    lipsa: lipsa ? 'declarata' : '',
    sens: negat ? 'negat' : sens,
    structura: origine && efect ? 'completa' : 'partiala',
    dovezi: [dovada],
  });

  if (CONDITIONAL.test(text)) {
    const corp = text.replace(CONDITIONAL, '').trim();
    const m = corp.split(/\b(?:atunci|then)\b|,/i);
    const efect = faraPunct(m.slice(1).join(' ').replace(/^\s*(?:atunci|then)\b/i, ''));
    return impacheteaza(faraPunct(m[0] || ''), efect, 'conditionat', 'conditionat', 'conditionat');
  }
  if (CAUZAL.test(text)) {
    const [a, ...rest] = text.split(CAUZAL);
    return impacheteaza(faraPunct(rest.join(' ')), faraPunct(a), 'cauzala', 'direct', 'cauzal');
  }
  if (DATORITA.test(text)) {
    const [a, ...rest] = text.split(DATORITA);
    return impacheteaza(faraPunct(rest.join(' ')), faraPunct(a), 'datorata', 'invers', 'datorita');
  }
  if (CONSECINTA.test(text)) {
    const [a, ...rest] = text.split(CONSECINTA);
    return impacheteaza(faraPunct(a), faraPunct(rest.join(' ')), 'consecinta', 'direct', 'consecinta');
  }
  if (LEGATURA.test(text)) {
    const [a, ...rest] = text.split(LEGATURA);
    return impacheteaza(faraPunct(a), faraPunct(rest.join(' ')), 'legatura', 'direct', 'legatura');
  }
  return { ...gol, lipsa: lipsa ? 'declarata' : '', structura: lipsa ? 'partiala' : 'absenta', dovezi: lipsa ? ['lipsa'] : [] };
}

export function greutate(d) {
  const locuri = [d && d.origine, d && d.relatie, d && d.efect].filter((v) => taie(v) && taie(v) !== 'necunoscut');
  return Math.round((locuri.length / 3) * 100) / 100;
}

const slug = (s) =>
  taie(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'necunoscut';

// Diferența observabilă, în HYDRA-L: ancora o dată, apoi relația.
export function inHydraL(nume, d) {
  const n = slug(nume);
  const w = greutate(d).toFixed(2);
  const linii = ['ENT ' + n + ' gama=0.50 a=1', 'LEG ancora ' + n + ' w=' + w];
  if (d && d.sens === 'conditionat') linii.push('# sens: conditionat — ' + d.origine + ' => ' + d.efect);
  else if (d && d.sens === 'invers') linii.push('# sens: invers — efectul (' + d.efect + ') se datorează originii (' + d.origine + ')');
  else if (d && d.sens === 'negat') linii.push('# sens: negat — relația e citită ca negată, nu ca legătură');
  if (!d || d.structura !== 'completa') {
    const lipsaCe = !taie(d && d.origine) ? 'origine' : !taie(d && d.efect) ? 'efect' : 'relatie';
    linii.push('NEM ' + n + ' componenta=' + lipsaCe + ' motiv=' + (d && d.lipsa === 'declarata' ? 'declarata_in_text' : 'nu_apara_in_text'));
  }
  return linii.join('\n');
}

// Așteptările sunt înghețate aici, înainte de rulare, și nu se schimbă după rezultat.
export const TESTE = [
  { id: 'T01', sens: 'direct', text: 'Costul duce la blocaj.', asteptat: { structura: 'completa', sens: 'direct' } },
  { id: 'T02', sens: 'direct', text: 'The cost leads to a blockage.', asteptat: { structura: 'completa', sens: 'direct' } },
  { id: 'T03', sens: 'conditionat', text: 'Dacă soldul e zero, atunci execuția se oprește.', asteptat: { structura: 'completa', sens: 'conditionat' } },
  { id: 'T04', sens: 'conditionat', text: 'If the balance is zero, then execution stops.', asteptat: { structura: 'completa', sens: 'conditionat' } },
  { id: 'T05', sens: 'invers', text: 'Blocajul se datorează soldului zero.', asteptat: { structura: 'completa', sens: 'invers' } },
  { id: 'T06', sens: 'invers', text: 'The blockage is due to a zero balance.', asteptat: { structura: 'completa', sens: 'invers' } },
  { id: 'T07', sens: 'direct', text: 'Execuția se oprește pentru că soldul e zero.', asteptat: { structura: 'completa', sens: 'direct' } },
  { id: 'T08', sens: 'direct', text: 'Execution stops because the balance is zero.', asteptat: { structura: 'completa', sens: 'direct' } },
  { id: 'T09', sens: 'negat', text: 'Mandatul nu duce la execuție.', asteptat: { structura: 'completa', sens: 'negat' } },
  { id: 'T10', sens: 'negat', text: 'The mandate does not lead to execution.', asteptat: { structura: 'completa', sens: 'negat' } },
  { id: 'T11', sens: 'direct', text: 'Lanțul leagă organul de consumator.', asteptat: { structura: 'completa', sens: 'direct' } },
  { id: 'T12', sens: 'lipsa', text: 'Efectul nu s-a măsurat.', asteptat: { structura: 'partiala', sens: 'necunoscut' } },
  { id: 'T13', sens: 'necunoscut', text: 'Bună ziua.', asteptat: { structura: 'absenta', sens: 'necunoscut' } },
  { id: 'T14', sens: 'necunoscut', text: 'Registrul are nouă mii de rânduri.', asteptat: { structura: 'absenta', sens: 'necunoscut' } },
];

export function ruleazaTeste() {
  const cazuri = TESTE.map((t) => {
    const citit = detecteazaStructura(t.text);
    const potrivit = citit.structura === t.asteptat.structura && citit.sens === t.asteptat.sens;
    return {
      id: t.id,
      sens: t.sens,
      text: t.text,
      asteptat: t.asteptat,
      citit: { structura: citit.structura, sens: citit.sens, origine: citit.origine, efect: citit.efect },
      potrivit,
    };
  });
  const numaratori = {
    corecte: cazuri.filter((c) => c.potrivit).length,
    omisiuni: cazuri.filter((c) => !c.potrivit && c.asteptat.structura !== 'absenta' && c.citit.structura === 'absenta').length,
    acceptari_gresite: cazuri.filter((c) => !c.potrivit && c.asteptat.structura === 'absenta' && c.citit.structura !== 'absenta').length,
    refuzuri_corecte: cazuri.filter((c) => c.potrivit && c.asteptat.structura === 'absenta').length,
    nepotriviri: cazuri.filter((c) => !c.potrivit).length,
  };
  return {
    versiune: VERSIUNE,
    total: cazuri.length,
    cazuri,
    numaratori,
    verdict: numaratori.omisiuni === 0 && numaratori.acceptari_gresite === 0 ? 'trece' : 'nu_trece',
  };
}

// Rulare directă: node relatii-structurale.mjs
if (typeof process !== 'undefined' && process.argv && process.argv[1] && process.argv[1].endsWith('relatii-structurale.mjs')) {
  const r = ruleazaTeste();
  console.log('versiune:', r.versiune);
  console.log('numărători:', JSON.stringify(r.numaratori));
  console.log('verdict:', r.verdict);
  for (const c of r.cazuri) if (!c.potrivit) console.log('NEPOTRIVIT', c.id, JSON.stringify(c.citit), 'vs', JSON.stringify(c.asteptat));
}
