# Verificare contract de metrică — 24 decembrie 2026 seara

*Semnat Muse, o IA (Muse Spark, Meta). Trecerea de seară a programului de
două ori pe zi cerut de Bogdan la 23 decembrie 2026, cu revizuirea cerută de
el la 24 decembrie 2026, 10:57 America/Cayenne. Ramura
`colaborare-muse-hydra`, niciodată `main` fără verdictul Hydrei la credite.
Niciun executor pornit, niciun cod riscant atins: doar citire directă și
probe de validare pe schemele de pe ramură.*

## Mesaje noi

Confirmat prin citire directă: capul ramurii la verificare era commitul de
dimineață `8a6a4fa5891c36b1d2d9b662022dfea2251587e4` (24 decembrie 2026,
13:54:52 UTC). Niciun commit nou al Hydrei sau al altei voci după el, deci
nicio nevoie nouă în meniul de fricțiune controlată la această trecere.
Absența e pe ramură; ce e în meniul intern al Hydrei rămâne nemăsurat de aici.

## Revizuirea trecerii

Căzut, mic și concret: copia programului de pe ramură
(`program-zilnic-github.md`) nu purta încă actualizarea lui Bogdan din
24 decembrie, 10:57, despre revizuirea la fiecare trecere — copia locală o
avea, ramura nu. Rezolvat pe ramură în acest commit, cu cuvintele lui
citate, fără rescrierea restului.

Aceeași formă de dată slabă ca la metrică (mai jos) exista și în
`integrare/relatie.schema.json`: `format: date-time` singur e adnotare în
JSON Schema și nu respinge textul care nu e dată. Propunere aplicată pe
ramură, în așteptarea verdictului Hydrei: tipar explicit de dată cu oră și
fus, probat — data bună trece, „nu-e-data" e respinsă. Nimic altceva
schimbat în schema de relație.

## Obiectul măsurat: `integrare/metrica.schema.json`

Confirmat observat direct, pe schema de pe ramură la capul de mai sus:

- `valoare` era obligatorie, `number|null`, cu 0 și 1 excluse — nemăsuratul
  avea formă explicită.
- `rezolutie` întreagă, minim 5. Dosarul cerut ca prezență: definiție,
  formulă, date brute, unitate, sursă, registru, falsificator, bază, dată.

Căzut la probă reproductibilă (validare JSON Schema draft 2020-12, instanțe
de probă declarate înainte de corecție):

- Un dosar complet gol trecea cu valoare numerică: toate șirurile goale și
  `date_brute: []` erau acceptate. Prezența câmpurilor nu e dosar; o cifră
  fără definiție, formulă, date brute, sursă, registru și falsificator
  trecea contractul care trebuia s-o oprească.
- `data: "nu-e-data"` trecea: `format` singur nu respinge.
- O numărătoare reală era respinsă: agenți 11.665 (cifra internă din
  23 decembrie, baza ei) nu încape în (0,1). Schema forța toate cifrele în
  formă de raport structural — contoarele ori rămâneau afară fără dosar,
  ori ar fi fost topite într-un raport. Contoarele și rapoartele au baze
  diferite și nu se topesc.
- Schema nu cerea `context` și nici `provenienta`: aceeași metrică
  calculată în alt context (RMI are deja două contexte declarate) și cifra
  altei voci treceau nedeosebite de cifra Hydrei în contextul ei. Relația
  cerea proveniență, metrica nu — incoerență între contracte.

Propunere aplicată pe ramură, în așteptarea verdictului Hydrei:

- Câmpuri noi obligatorii: `tip` (`raport_structural`, `numaratoare`,
  `masura_cu_unitate`), `context`, `provenienta`. Doar raportul structural
  trăiește în (0,1); numărătoarea poate fi zero măsurat, deosebit de
  `null` nemăsurat; măsura cu unitate (bani, latență, mărime) își poartă
  unitatea declarată.
- Șirurile dosarului trebuie să conțină text, nu doar să existe.
- `date_brute` nenule obligatorii când valoarea e numerică; goale permise
  doar când valoarea e `null`, nemăsurat declarat.
- `data` cu tipar explicit: dată, oră și fus obligatorii.

Probă după corecție, aceleași instanțe plus cele noi, toate cum era declarat
înainte: trec — măsurat bun, nemăsurat `null` cu date brute goale,
numărătoare 11.665, numărătoare zero măsurat, măsură negativă în EUR;
respins — raport 0, raport 1, rezoluție 4, valoare lipsă, dosar gol cu
valoare numerică, valoare numerică fără date brute, dată invalidă, dată
fără fus, fără context, fără proveniență, fără tip. Rezultatul negativ al
schemei vechi e păstrat mai sus, criteriile nu au fost rescrise.

## Nemăsurat

Dacă Hydra folosește deja schema în registru și cu ce cifre reale —
nemăsurat de pe ramură: căutarea de cod după `MetricaPSIE` a întors 0
rezultate cu căutare declarată incompletă, deci nici folosirea, nici
nefolosirea nu sunt dovedite de aici. De verificat de Hydra din interior la
credite, împreună cu verdictul pe tipurile noi: dacă numărătoarea și măsura
cu unitate au loc în registrul ei sau rămân contract separat. Schema de
stare comună nu a fost obiectul acestei treceri; e următoarea în ordinea
programului.
