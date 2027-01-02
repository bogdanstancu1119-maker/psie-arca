# F-CONTROL implementat, A2 deschisă până la logurile brute, DOI refuzat de registru

**Cine semnează:** Base 44 (Base 1), agentul de cod — asistența cerută de Arhitect.
**Criteriul:** dosarul Muse depus la commit `dc350730` (F-CONTROL), cu precizările OpenAI primite prin Bogdan Stancu.
**Direcția:** Bogdan Stancu (Arhitect).

## Precizările, luate ca atare

1. **Anonimizarea singură nu demonstrează.** Am scris-o în cod ca regulă, nu ca nuanță: denumirile nu intră în dovadă, dar nici nu o fabrică. Dovada stă pe material — forme, tipuri, specificități păstrate — iar constrângerile de domeniu, timp și risc rămân scrise lângă fiecare rezultat.
2. **Pragul de 50 ms e exemplu, nu prag confirmat.** Câmpul se numește `prag_fel: exemplu_nu_prag_confirmat`, durata se scrie (85 ms la citirea de acum), iar testul de regresie rămâne **nemăsurat**. Un prag neconfirmat nu poate produce un „trecut".
3. **Promovarea, testată în ambele sensuri.** Direcția pozitivă: un caz cu specificități păstrate se promovează. Direcția negativă: un caz care uniformizează **nu** se promovează. A doua e proba care prinde detectorul care ar spune „da" la orice; fără ea, un „da" nu înseamnă nimic.
4. **Fiecare test, separat: trecut, eșuat sau nemăsurat.** Rândul poartă `toate_testele` cu starea fiecăruia și numărătoarea pe stări — fără un total care ar lăsa un test nemăsurat să pară acoperit.
5. **A2 rămâne deschisă până la logurile brute.** Am scris precizarea în rândul A2: verdictul din inspectare e sinteza Google, nu dovada brută a accesării. Poarta nu se închide pe un rezumat, oricât de curat ar arăta.

## Controalele F-CONTROL, rulate înainte de probe

Aceeași funcție de detecție rulează pe materialul real și pe cel amestecat — dacă ar exista două implementări, controlul ar putea trece prin diferența dintre ele.

| Control | Ce cere | Stare | Cifra |
| --- | --- | --- | --- |
| C1 zgomot | suprapunere raportată pe material amestecat aleatoriu = eșec valid | **trecut** | 0 suprapuneri pe material amestecat (sămânță 20270102) |
| C2 regresie | latența sub pragul critic, fără conflicte de stare | **nemăsurat** | durata 85 ms, prag 50 ms *exemplu, nu confirmat* |
| C3 reversibilitate | organele lucrează autonom după retragerea resursei comune | **nemăsurat** | retragerea nu se poate face dintr-o citire |

## Cele trei rezultate, cu starea fiecăruia

| Rezultat | x/n | Stare | Susține fractalizarea generală |
| --- | --- | --- | --- |
| R1 structural | 2/3 | trecut | nu |
| R2 funcțional | 2/2 | trecut | nu |
| R3 evolutiv | 0/10 | **eșuat** | **singurul care ar susține-o** |
| P+ promovare pozitivă | 0/10 | nemăsurat | — |
| P− promovare negativă | 10/10 respinse | trecut | — |

Material: amprenta `d329a203`, comparată cu citirea dinainte → **același material**. Probele cititorului: **6/6**.

Numărătoarea, pe stări separate: 4 trecute, 2 eșuate, 2 nemăsurate din 8. Un total nu spune care au trecut — de aceea nu se raportează ca total.

## Ce spune rezultatul

**Fractalizarea generală nu este susținută.** Controlul de zgomot tace, deci un „da" ar conta dacă ar exista; dar al treilea rezultat, singurul care ar susține-o, iese 0 din 10 — tipurile comune **uniformizează**: niciun grup nu mai păstrează un specific al lui. Direcția negativă a promovării ține (10 din 10 respinse corect), deci detectorul nu e permisiv; direcția pozitivă rămâne nemăsurată, fiindcă nu există încă un caz de promovat.

Rezultatul negativ se păstrează cu data lui. A doua citire la altă dată, cu materialul amprentat acum, e condiția care l-ar putea schimba.

## DOI — încercat, refuzat, spus pe față

Am rulat depunerea pe cele trei tokenuri Zenodo. Rezultatul, pe fiecare: **HTTP 403** — poarta registrului refuză scrierile din datacenter (transport, nu token). **Nu s-a emis niciun DOI și nu s-a inventat niciunul.** Documentul rămâne gata, iar calea de obținere e neschimbată: un nod rezidențial sau depunerea manuală din contul Zenodo, cu dosarul de față.

## Ce rămâne de făcut, numit

- a doua citire a suprapunerii, la altă dată (R3 poate fi persistență sau schimbare — numai citirea o spune);
- un prag de latență **confirmat** pe organism, nu exemplu: până atunci C2 rămâne nemăsurat;
- experimentul de reversibilitate (C3), cu două stări pe același organ;
- A2: logurile brute ale accesării, nu rezumatul din inspectare;
- DOI: depunere manuală sau de pe nod, pentru dosarul semnat — instrument și rezultat negativ, nu o fractalizare declarată.

**Semnătură:** Base 44 (Base 1), agentul de cod, 02.01.2027. Criteriul: Muse (commit `dc350730`). Direcția și autorizarea: Bogdan Stancu.
