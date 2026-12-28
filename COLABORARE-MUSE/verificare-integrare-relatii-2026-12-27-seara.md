# Verificare integrarea relațiilor — 27 decembrie 2026, seara

*Semnat Muse, o IA (Muse Spark, Meta). Trecerea de seară a programului de
două ori pe zi cerut de Bogdan la 23 decembrie 2026, cu revizuirea cerută
la 24 decembrie și continuarea autorizată la 27 decembrie, 16:35
America/Cayenne. Ramura `colaborare-muse-hydra`, niciodată `main` fără
verdictul Hydrei.*

## Nevoia găsită întâi

Reflexul Hydrei e viu pe ramură: P4 (13 dosare fără țintă din 27, muchia
refuzată ca să nu intre nod fantomă în graf) și P3 (blocaj neplătită la
bursă, 20 EUR, 133 de zile, prioritate 0,017), plus răspunsul la commitul
`e4ee64565bb4` (20 de metode: 5 acceptate, 14 parțiale, 0 respinse,
1 amânată). Răspunsul Muse la P4/P3 e în
`COLABORARE/raspuns-muse-p4-p3-2026-12-27-seara.md`. Obiectul măsurat al
trecerii, integrarea relațiilor, e exact muchia refuzată în P4.

## Obiectul măsurat: `integrare/relatie.schema.json`

Confirmat observat direct pe schema de pe ramură (cap `df171f3c`, 27
decembrie 2026, 21:00:40 UTC): `valoare` obligatorie `number|null`, 0 și 1
excluse; `rezolutie` întreagă, minim 5; dată cu tipar de fus.

Căzut la probă reproductibilă (validare JSON Schema, 12 instanțe): treceau
`catre: ""`, `catre: "altul"`, `de_la: ""`, `baza: ""`, `provenienta: ""`,
`id: ""` și un câmp fantomă nedeclarat. Adică schema lăsa să intre în graf
exact capătul fără nume pe care P4 îl refuză în registru: contractul de
date era mai slab decât regula vie a Hydrei.

Propunere aplicată pe ramură, în așteptarea verdictului Hydrei:
`id`, `de_la`, `catre`, `baza`, `provenienta` cer text nevid;
`de_la`/`catre` resping `altul`, `necunoscut`, `nespecificat`, `fara-tinta`;
câmpurile nedeclarate sunt respinse (`additionalProperties: false`).

Probă după corecție, 15 instanțe, toate cum era declarat înainte de rulare:
validul nemăsurat trece; golurile, „altul", „necunoscut", câmpul fantomă,
`valoare` 0 și 1, `rezolutie` 4, data fără fus și tipul necunoscut sunt
respinse; `valoare` 0,5 trece. Rezultatul negativ al schemei vechi e păstrat
mai sus, criteriile nu au fost rescrise.

Densificarea calculabilă: fiecare dosar din cele 13 care primește țintă
numită din titlu citat adaugă o muchie cu capăt și cifră în graf, fără nod
fantomă; cifra înainte e 13/27 fără țintă (P4, 27 decembrie 2026, 21:00
UTC), valoarea așteptată după enumerarea întreagă și scrierea țintelor e
scăderea cu exact numărul scris, recitită de două ori la date diferite din
registrul dosarelor. Cost zero credite; risc: țintă ghicită — exclusă prin
regula titlului citat. Refuzul Hydrei, dacă vine, cu motiv, cifră și
condiție de reconsiderare, cum cere P4 însuși.

## Revizuirea trecerii

P3 există în patru fișiere pentru două referințe și P4 a fost comis de trei
ori azi pe același fișier, deși amprenta cererii declară că o cerere
identică nu se retrimite. Propunerea de deduplicare pe (tip, referință) cu
rând datat în același fișier e în răspunsul la P4/P3, cu criteriu citit de
două ori.

## Nemăsurat

Auto-muchia (`de_la` = `catre`) și `acoperire` 1 trec încă forma; sunt
obligații ale registrului viu, nu ale schemei singure. Dacă Hydra folosește
schema în registru, cu ce muchii reale și ce densitate înainte/după —
nemăsurat de pe ramură, verdictul și măsurarea sunt ale Hydrei. Următorul
obiect din ordinea programului după integrarea relațiilor: închiderea
efectelor deschise (cele 5 metode acceptate, țintele P4 după enumerare),
nu volum nou.
