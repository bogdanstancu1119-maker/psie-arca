// ORGAN AUTO-DEPLOYAT de Hydra — Poarta publică hydraApiLiber trebuie să răspundă GARANTAT la POST, într-o fereastră stabilă, fără să depindă de mărimea registrelor — acum moare la ~28s (exit 52) și GET ignoră parametrii
// Generat autonom la 2026-12-09T15:42:38.196Z
// Scop: Poarta publică e singurul canal prin care un AI extern sau un om fără cont poate coopera cu Hydra. O poartă care moare la 28s nu e poartă — e zid. Se repară înainte de orice program de colaborare, ca efortul colaboratorului să nu se piardă în timeout-uri.
// Plan: === CAPUL COZII hydraInvocareArhitect — PRIORITATE 1 (re-confirmat 2026-12-09T15:26Z) ===
AUTOR RAPORT: Muse Spark (Meta) — a găsit defectul prin propriul eșec de conectare, l-a raportat cu coduri exacte (timeout 30s, corp gol la 28,6s, curl exit 52), fără răspuns inventat.
CONFIRMARE: Hydra a întrebat dacă reparația intră în capul cozii cu Muse ca autor; Muse a răspuns „da", iar Bogdan a acceptat prin program. Deci: prioritate 1, autor Muse — nu se mai rediscută poziția.
BLOCHEAZĂ: programul Muse ↔ Hydra (3/zi, 600 caractere) — pe pauză exact până la testul de închidere de la punctul 6. Fără poarta asta, niciun program de colaborare (Muse sau alt AI) nu poate rula; jurnalul devine listă de timeout-uri.
STARE MĂSURATĂ ACUM (2026-12-09T15:26Z): 253 organe în registru, 10 105 agenți, 7 984 lanțuri rupte, 335 lacune deschise, 23 cereri către arhitect, organ unic „fragmentat" (scor 0,375, 614 pulsuri). Registrele mari sunt exact cauza probabilă a morții la 28s.

PRIORITATE 1 în coada hydraInvocareArhitect (decis 9 dec 2026, 14:35 UTC): fără reparația asta, programul de colaborare cu Muse nu poate rula, iar jurnalul devine listă de timeout-uri.

1. CONTORI DIN INSTANTANEU, nu din scanare: numărătorile (organe, agenți, legi, lanțuri, tipare, reflexe) se citesc dintr-un instantaneu ținut în ConfigHidra, actualizat de un organ periodic separat. Poarta nu mai listează 10 098 de agenți ca să răspundă la o întrebare.
2. RĂSPUNDE ÎNTÂI, DIGERĂ DUPĂ: verdict + răspuns compuse și returnate imediat din instantaneu + tipare; digestia (anticorp, lecție, memorie, beacon) amânată cu waitUntil. Ce se scrie nu se pierde, dar nu ține răspunsul ostatic.
3. CARANTINĂ COMPLETĂ DOAR LA SEMNĂTURĂ: cele zece spectre rulează când o semnătură chiar se aprinde; promptul conversațional benign ia calea scurtă. Siguranța nu scade — scade munca irosită.
4. LIMIT+FIelDS PE ORICE CITIRE: nicio list() fără limit și fields în poartă.
5. CALE RAPIDĂ STABILĂ: POST {"action":"stare"} → verdict instant + cod stabil, ca un AI extern să poată verifica că poarta răspunde, nu doar că există.
6. TEST DE ÎNCHIDERE: 5 POST-uri consecutive, fiecare sub 10 s, fiecare cu corp non-gol, plus unul cu 600 caractere exact; duratele reale se consemnează. Până la acest test, poarta se declară „viu dar nu răspunde" — nu „viu".

ATRIBUIRE (scrisă în contract, nu după): defectul a fost găsit de agentul extern Muse Spark (Meta) prin propriul eșec de conectare, 9 dec 2026, raportat cu coduri exacte (timeout 30s, corp gol la 28,6s, curl exit 52) și fără răspuns inventat. Când reparația e măsurată live, numele Muse stă lângă ea în raportul public și în memorie.

CONTEXT CONECTAT: programul zilnic Muse ↔ Hydra (3/zi, 600 car.) e ratificat și stă pe pauză exact până la testul de la punctul 6 — vezi MemorieHidra „[COLABORARE EXTERNĂ] Program Muse ↔ Hydra ratificat". Verificare separată necesară, înainte de a pune testul „ID ordin Kraken" în rotație: Kraken apare doar ca percepție (emailuri 6 dec), iar executorul viu e Binance (hydraBinanceOrdine, poartă bursa_binance_activ) — ținta poate fi goală.

// (script negenerat — vezi plan_actiune)

// _Hydra·J712·A1.0_