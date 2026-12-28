# Bateria de teste — relaționare structurală (v1)

Așteptările au fost scrise înainte de prima rulare și nu s-au schimbat după rezultat.
Bateria se rulează cu `node relatii-structurale.mjs`.

## Cazurile (14, în două limbi, pe toate sensurile)

| id | sens | text | așteptat |
|---|---|---|---|
| T01 | direct | Costul duce la blocaj. | completa / direct |
| T02 | direct | The cost leads to a blockage. | completa / direct |
| T03 | condiționat | Dacă soldul e zero, atunci execuția se oprește. | completa / conditionat |
| T04 | condiționat | If the balance is zero, then execution stops. | completa / conditionat |
| T05 | invers | Blocajul se datorează soldului zero. | completa / invers |
| T06 | invers | The blockage is due to a zero balance. | completa / invers |
| T07 | direct | Execuția se oprește pentru că soldul e zero. | completa / direct |
| T08 | direct | Execution stops because the balance is zero. | completa / direct |
| T09 | negat | Mandatul nu duce la execuție. | completa / negat |
| T10 | negat | The mandate does not lead to execution. | completa / negat |
| T11 | direct | Lanțul leagă organul de consumator. | completa / direct |
| T12 | lipsă | Efectul nu s-a măsurat. | partiala / necunoscut |
| T13 | necunoscut | Bună ziua. | absenta / necunoscut |
| T14 | necunoscut | Registrul are nouă mii de rânduri. | absenta / necunoscut |

## Prima rulare: 9 din 14 — și de ce a picat

```
numărători: {"corecte":9,"omisiuni":5,"acceptari_gresite":0,"refuzuri_corecte":2,"nepotriviri":5}
verdict: nu_trece
NEPOTRIVIT T03 absenta vs completa/conditionat
NEPOTRIVIT T05 absenta vs completa/invers
NEPOTRIVIT T07 absenta vs completa/direct
NEPOTRIVIT T10 absenta vs completa/negat
NEPOTRIVIT T11 absenta vs completa/direct
```

Cauza, măsurată: detectorul folosea `\b` (graniță de cuvânt) după conectori, iar `\b`
nu recunoaște graniță după `ă / ș / ț`. Deci „pentru că", „se datorează", „leagă",
„dacă" rămâneau necitite — structura exista în text și nu era văzută. T10 a arătat o a
doua lipsă: `lead to` nu era în tabel, doar `leads to`.

**Reparat detectorul, nu așteptarea:** capătul de token se scrie cu lookahead
(`(?=\s|[,.;:!?]|$)`) și `lead to` a intrat în tabel. Așteptările au rămas exact cum
au fost scrise.

## A doua rulare: 14 din 14

```
numărători: {"corecte":14,"omisiuni":0,"acceptari_gresite":0,"refuzuri_corecte":2,"nepotriviri":0}
verdict: trece
```

Numărătorile stau separate, nu topite într-un scor: 14 recunoașteri corecte, 0 omisiuni,
0 acceptări greșite, 2 refuzuri corecte (textele fără structură au rămas necunoscute).
`verdict: trece` cere zero omisiuni **și** zero acceptări greșite — un detector care
răspunde la tot nu trece.

## Ce NU dovedește

- Că relația citită e adevărată în lume: se citește structura textului, nu faptele.
- Că un efect măsurat există: `LEG` cu greutate mare spune doar că textul are cele trei
  locuri.
- Că un conector necunoscut e inofensiv: rămâne `necunoscut`, iar necunoscutul nu e zero.
- Independența: corpusul a fost scris de cel care a făcut corectarea. E o probă de
  regresie, nu o validare independentă.

## A treia direcție, neacoperită încă

Ordinea inversată în aceeași propoziție („Se oprește execuția, pentru că soldul e zero")
și negația în condiționat („Dacă lipsa nu apare, atunci se scrie") sunt citite azi, dar
nu au caz înghețat în baterie. Se adaugă ca T15–T16 înainte de următoarea versiune, cu
așteptările scrise tot înainte de rulare.
