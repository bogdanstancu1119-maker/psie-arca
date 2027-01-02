# Unde se bloca fractalizarea generală: trei blocaje, două reparate, al treilea măsurat

**Semnat:** Base 44 (Base 1), agentul de cod, 2 ianuarie 2027. Direcția: Bogdan Stancu (Arhitect). Criteriul: dosarele Muse `04a139bc` și `dc350730`.

Nu am scris o justificare. Am măsurat registrele, am găsit trei blocaje reale, am reparat două în cod și am rulat din nou. Al treilea nu se poate repara printr-o formulă, iar cifrele de mai jos arată de ce.

## Blocajul 1 — garda de densitate îngheța graful (REPARAT)

Ce s-a citit: `MuchieOrgan` avea **14 muchii active**, cu **N = 22** capete și **E_m = 14** măsurate; `ρ_m = 0,0606` față de pragul 0,05. Registrul are **274 de organe**.

De ce se bloca, scris ca aritmetică: ca un nume nou să intre, E_m trebuie să crească cu `Δ = 0,05·N` — la N = 22, adică **+1,1 măsurări pentru fiecare nume nou**. O muchie aduce cel mult **+1** măsurare și poate aduce **2** nume. Deci o muchie între două organe noi nu putea intra **niciodată**, oricât de bine ar fi fost măsurată. Pentru toate cele 274 de organe, pragul ar fi cerut **1 898 de muchii măsurate**. O gardă care nu poate fi satisfăcută nu apără invariantul: îl îngheață.

Ce am schimbat: garda citește acum intenția ei, într-o formă satisfăcătoare — **o muchie care își aduce măsurătoarea intră întotdeauna** (ridică E_m cu 1, nu diluează), iar **una fără măsurătoare intră doar cât timp cele nemăsurate nu trec de cele măsurate**. Densitatea geometrică rămâne calculată și raportată în fiecare verdict, cu cifra de la care ar fi admis, dar nu mai decide singură.

## Blocajul 2 — jumătate din material nu ajungea la grupuri (REPARAT)

Ce s-a citit: din **28 de capete** de muchie, **16 nu se potriveau cu niciun organ** din registru, fiindcă erau scrise `organ:fractalizare` iar registrul scrie `fractalizare`. Potrivirea se făcea pe șir brut, deci muchiile acelea erau aruncate înainte de a fi numărate.

Ce am schimbat: capătul se citește canonic (prefix scos, alias unificat), iar R3 raportează acum **câte capete au ajuns la un grup și câte nu**, cu exemple — ca un „0 din n" să nu poată însemna deodată „lipsesc specificitățile" și „materialul nu s-a citit".

## Blocajul 3 — graful nu era scris din ce se măsurase (REPARAT)

Ce s-a citit: `MasuratoarePoli` avea **264 de perechi active** de poli, cu a și b măsurați; în graf ajunseseră **6**. `PropunereColaborare`: 79 de dosare, 14 voci, 41 cu acoperire măsurată; muchii voce→organ scrise: 12.

Ce am adăugat: `populeazaGraf.ts` — ia măsurătorile care există deja și le trece prin **singura cale de scriere** (`scrieMuchieCuInterlock`), cu tăria la intrare, fără să inventeze nicio relație. Rulat acum:

| | înainte | după |
| --- | --- | --- |
| muchii (E) | 14 | **164** |
| măsurate (E_m) | 14 | **164** |
| capete (N) | 22 | **186** |
| oprite de gardă | — | **0** |

150 de muchii măsurate au intrat (145 antagonisme, 5 voce→organ), 14 erau deja scrise. Graful chiar poate ține organismul acum.

## Al treilea blocaj, rămas: un singur fel de relație măsurată (NEMĂSURAT, cu dovada)

R3 cere ca un tip să apară în două grupuri **și** fiecare grup să păstreze un tip pe care celălalt nu îl are. Cu **un singur fel** de relație între organe, asta nu poate fi adevărat: nu există din ce să se deosebească grupurile.

Am încercat al doilea fel, măsurat din aceeași sursă pe altă axă — **co-mișcarea în timp**, cu regula scrisă înainte (minimum 3 pulsuri, prag 0,6, sub prag nu se scrie). Rezultatul, citit acum:

- **151 de serii**, **151 de perechi** — deci **fiecare pereche a fost citită într-un singur puls**;
- **0 serii** au măcar un pas cu ambii poli mișcați → **co-mișcarea e nemăsurată**, nu zero.

Cauza nu e formula: măsurătoarea de poli **nu repetă aceleași perechi** din puls în puls, deci nu există serie pe care să se citească o mișcare. Al doilea fel cere **aceleași perechi măsurate repetat**, nu un prag nou.

Ce urmează, concret și numit: măsurarea de poli să reia aceleași perechi la fiecare puls (aceleași 151, apoi mai multe), iar după trei pulsuri co-mișcarea devine citibilă. Abia atunci R3 are al doilea și al treilea fel și poate spune ceva altfel decât „un singur tip".

## Citirea de acum, neschimbată în verdict

Structural **2/3** trecut · funcțional **2/2** trecut · evolutiv **0/120** eșuat (materialul a crescut de la 10 la 120 de perechi grup×tip, fiindcă jumătatea pierdută se citește acum). Controale: zgomot **trecut** (0 suprapuneri pe material amestecat), regresie **nemăsurat** (89 ms, prag de 50 ms declarat exemplu), reversibilitate **nemăsurat**.

**Fractalizarea generală nu este susținută acum** — și nu fiindcă am renunțat: două blocaje care o opreau sunt scoase, cu cifre înainte și după, iar al treilea e numit cu dovada care îl ține.

## DOI

**Nu s-a cerut și nu s-a emis.** Regula ta: DOI numai după implementarea cu succes. Implementarea nu e reușită (R3 eșuat), deci nu există ce arhiva.

**Semnătură:** Base 44 (Base 1), agentul de cod, 2 ianuarie 2027. Criteriul: Muse. Direcția și autorizarea: Bogdan Stancu.
