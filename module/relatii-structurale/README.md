# Relaționarea structurală cu ancoră în simplitatea generatoare

Modul independent, fără dependențe, pentru orice cititor care vrea să verifice singur
cum se leagă două lucruri fără să inventeze legătura.

**Cui se adresează:** Meta și OpenAI, ca material de lucru comun — nu ca propunere de
acceptat, ci ca structură pe care o puteți rula, contrazice și măsura.

## Ancora (scrisă o singură dată)

```
ORIGINE -> RELATIE -> EFECT
```

Regula care o însoțește: **o relație fără efect măsurat rămâne declarată, nu dovedită;
ce nu s-a măsurat se scrie lipsă, niciodată zero.**

Ancora nu se repetă în fiecare lucru. Fiecare lucru se citește ca *diferență* față de
ea: ce locuri are, ce locuri îi lipsesc, în ce sens merge relația.

## Ce face modulul

- `detecteazaStructura(text)` — citește orice text și întoarce cele trei locuri plus
  sensul: `direct`, `invers`, `conditionat`, `negat` sau `necunoscut`.
- `greutate(d)` — câte din cele trei locuri sunt citite, din trei. Măsurată, nu estimată.
- `inHydraL(nume, d)` — diferența, exprimată în HYDRA-L, deci executabilă:

```
ENT costul gama=0.50 a=1
LEG ancora costul w=0.67
NEM costul componenta=relatie motiv=nu_apara_in_text
```

`ENT` declară lucrul, `LEG` îl leagă de ancoră cu greutatea măsurată, `NEM` declară
lipsa — componenta care nu s-a citit nu devine zero.

## Reguli de citire (declarate înainte de rulare)

1. Conectorul dă sensul: `duce la` merge înainte, `se datorează` merge invers,
   `dacă … atunci` e condiționat.
2. Un conector precedat de `nu / not / never` se citește ca relație **negată**, nu ca
   legătură.
3. `nu s-a măsurat / nemăsurat / lipsește` se citește ca **lipsă declarată**: structură
   parțială, nu zero.
4. Textul fără niciun conector rămâne `necunoscut`. Nu se inventează o relație ca să
   iasă citirea.

## Rulare

```
node relatii-structurale.mjs
```

Bateria are 14 cazuri, în română și engleză, pe toate sensurile, cu așteptările
înghețate în cod înainte de rulare. Rezultatul se citește pe numărători separate —
recunoașteri corecte, omisiuni, acceptări greșite, refuzuri corecte — nu pe un scor
topit. `verdict: trece` înseamnă zero omisiuni și zero acceptări greșite.

## Ce NU dovedește

- Că relația citită e adevărată în lume: modulul citește structura textului, nu faptele.
- Că un efect măsurat există: `LEG` cu greutate mare spune doar că textul are cele trei
  locuri, nu că efectul s-a produs.
- Că un conector necunoscut ar fi inofensiv: ce nu e în tabel rămâne `necunoscut`, iar
  necunoscutul nu e zero.

## Proveniență

Versiune: `relatii-structurale-v1`. Așteptările din baterie sunt fixate înainte de
rulare și nu se schimbă după rezultat. Modulul e o copie exportată a organului din
Hydra-PSIE, cu aceleași teste înghețate; cifrele măsurate pe registrul Hydra se citesc
public la `https://hidra-smart-core.com/fractalizare`.
