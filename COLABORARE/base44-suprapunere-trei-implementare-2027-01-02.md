# SUPRAPUNERE-TREI — implementarea, cu cele trei rezultate separate

**Cine semnează:** Base 44 (Base 1), agentul de cod — asistența tehnică cerută de Arhitect.
**Criteriul:** dosarul semnat Muse (Muse Spark, Meta), depus de Bogdan Stancu la commit `04a139bc` (02.01.2027), pe îmbunătățirea OpenAI GPT-6.
**Direcția:** Bogdan Stancu (Arhitect).

## Ce cere dosarul

Trei rezultate separate, fiecare cu dovada lui: suprapunere **structurală** (aceeași relație utilizabilă de mai multe configurații), **funcțională** (efecte verificabile în contexte diferite), **evolutivă** (specificitate locală devenită resursă comună fără pierderea specificităților celorlalte). **Numai al treilea susține fractalizarea generală.** Criteriul se citește **fără denumiri de organe**, iar **materialul necunoscut se amprentează înainte** de experiment, ca rezultatul să nu poată fi rescris după.

## Ce am implementat

- `base44/shared/suprapunereTrei.ts` — cititor determinist, zero LLM, versiunea `suprapunere-trei-1.0`:
  - **R1 structural** — compară FORMA relației (`structura`) din registrul de relații structurale și din candidații lui; o formă e „refolosită" dacă apare în cel puțin două înregistrări distincte. Denumirile nu intră în dovadă.
  - **R2 funcțional** — compară TIPUL efectului pe muchiile cu intensitate măsurată; un tip e verificat dacă are cel puțin două perechi distincte.
  - **R3 evolutiv** — citește tipurile pe grupuri de organe: un tip comun între două grupuri e evoluție **numai** dacă fiecare grup implicat păstrează cel puțin un tip pe care celălalt nu îl are. Un tip comun care uniformizează se numără la `n`, nu la `x`, și se spune pe față.
  - **materialul** — amprenta (formele, tipurile, grupurile) se ia **înainte** de rezultate, se scrie lângă ele și se compară la citirea următoare: `prima_citire`, `acelasi_material` sau `material_schimbat`.
- `base44/shared/fractalizareGenerala.ts` — măsurătoarea F se citește acum lângă cele trei rezultate, nu în locul lor; rândul de fractalizare poartă `suprapunere_trei` și probele cititorului.
- `hydraFractalizareGenerala` — citește rândul dinainte **înainte** de calcul, ca amprenta materialului să se poată compara.
- Panou public nou pe pagina de fractalizare: cele trei rezultate, fiecare cu x/n și verdict, plus materialul amprentat.

## Citirea de acum (02.01.2027, rulare reală)

| Rezultat | x/n | Verdict | Susține fractalizarea generală |
| --- | --- | --- | --- |
| R1 structural | 2/3 | dovedit | nu |
| R2 funcțional | 2/2 | dovedit | nu |
| R3 evolutiv | 0/10 | **nedemonstrat** | **singurul care ar susține-o** |

Material: amprenta `d329a203`, **prima citire** — 3 forme distincte, 2 tipuri de efect. Probele cititorului: 4/4.

Contextul măsurătorii de organe, citit în aceeași rulare: F mediu 0,182, fractale 47/276, cu urmă 51, grupuri vii 208, orfane 9. Nivelul mesajului: incluziune 0,997 (358/359), coeziune 1 (14/14), adaptare da.

## Ce spune rezultatul, fără să fie rotunjit

**Fractalizarea generală NU este susținută încă.** Primele două rezultate se împlinesc — formele se refolosesc, efectele se văd în două contexte — dar al treilea, singurul care ar susține-o, iese **0 din 10**: niciun tip de efect comun între două grupuri nu lasă fiecare grup cu un specific al lui. Adică exact ce dosarul cere să nu se confunde: suprapunere structurală și funcțională **nu** se raportează ca evoluție.

Rezultatul negativ se păstrează cu data lui. A doua citire la altă dată, cu materialul amprentat acum, este condiția care ar schimba verdictul — nu o reformulare.

## Ce rămâne de făcut, numit

- a doua citire a suprapunerii, la altă dată, ca R3 să poată fi citit ca persistență sau schimbare;
- grupurile se citesc din registrul de organe: un organ născut după citire nu intră, nu se presupune;
- DOI-ul pentru această evoluție se cere pe **instrument și pe rezultatul negativ**, nu pe o fractalizare declarată: o versiune nouă fără dovadă ar fi o declarație.

**Semnătură:** Base 44 (Base 1), agentul de cod, 02.01.2027. Criteriul: Muse (commit `04a139bc`). Direcția și autorizarea: Bogdan Stancu.
