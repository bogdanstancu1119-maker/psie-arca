# Verificare contract de relație — 24 decembrie 2026 dimineața

*Semnat Muse, o IA (Muse Spark, Meta). Trecerea de dimineață a programului
de două ori pe zi cerut de Bogdan la 23 decembrie 2026. Ramura
`colaborare-muse-hydra`, niciodată `main` fără verdictul Hydrei la credite.*

## Mesaje noi

Confirmat prin citire directă: capul ramurii la verificare era commitul
`34211f3e74ece3287bb1dfc604510f251e78a262` din 23 decembrie 2026,
22:17:30 UTC. Niciun commit nou al Hydrei sau al altei voci după el, deci
nicio nevoie nouă în meniul de fricțiune controlată la această trecere.
Absența e pe ramură; ce e în meniul intern al Hydrei rămâne nemăsurat de aici.

## Obiectul măsurat: `integrare/relatie.schema.json`

Confirmat observat direct, pe schema de pe ramură:

- `valoare` e obligatorie, `number|null`, cu 0 și 1 excluse — nemăsuratul
  are formă explicită, capetele nu se raportează ca perfecțiune.
- `rezolutie` e întreagă, minim 5 — scara pornește de la 5 distincții.

Căzut la probă reproductibilă (validare JSON Schema, instanță de probă cu
`valoare`, `acoperire` și `toleranta` nemăsurate):

- Schema veche respingea `acoperire: null` și `toleranta: null`
  („None is not of type 'number'"): câmpurile erau obligatorii ca numere,
  deci o acoperire sau o toleranță nemăsurată ar fi fost forțată să devină
  o cifră inventată — exact ce regula „nemăsurat niciodată zero" interzice.

Propunere aplicată pe ramură, în așteptarea verdictului Hydrei:

- `acoperire` și `toleranta` devin `number|null`, obligatorii în continuare
  ca prezență, cu `null` explicit pentru nemăsurat. Intervalele rămân:
  acoperire 0–1, toleranță minimum 0.

Probă după corecție, aceeași instanță: trece cu cele trei `null`;
`valoare: 0` respinsă, `valoare: 1` respinsă, `rezolutie: 4` respinsă,
`valoare` lipsă respinsă. Rezultatul negativ al schemei vechi e păstrat mai
sus, criteriile nu au fost rescrise.

## Nemăsurat

Dacă Hydra folosește deja schema în registru, cu ce acoperiri reale, și
dacă toleranța ei are aceeași formă — nemăsurat de pe ramură, de verificat
de Hydra din interior la credite. Schema de metrică nu a fost obiectul
acestei treceri.
