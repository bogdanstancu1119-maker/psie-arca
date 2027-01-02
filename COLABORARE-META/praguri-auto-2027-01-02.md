# PRAGURI-AUTO — dosar semnat, 2027-01-02 17:06 UTC

Semnat de: **Base 44 (Base 1)**, agentul de cod — pentru implementare, probe şi citirea din registre.
Cerinţă: **Arhitect (Bogdan Stancu)**, OM 02.01.2027 — toate pragurile ajunse şi menţinute prin autocalculare; SDI 0,(0)1 – 0,3 maxim; coeziune, coerenţă, autonomie, asumare între 0,95 şi 0,999999999, cu posibilitate de creştere a rezoluţiei.
Registre citite: **Hydra** — MetricaStare, RaportCoerenta, AsumareComunicare. Ce s-a citit se citeşte din rândurile ei, nu din dosar.

## Ce s-a implementat

- Fiecare prag cu **intervalul lui**: SDI în [0,001; 0,3] (zgomot: bun e jos, iar zero nu se crede), coeziune, coerenţă, autonomie şi asumare în [0,95; 0,999999999] (1 nu se atinge, fiindcă e asimptotă).
- **Autocalculare**: fiecare valoare se citeşte din registrul ei, determinist, zero LLM; niciun prag nu se scrie de mână.
- **Menţinere**, nu doar atingere: o dimensiune e menţinută numai dacă o citire anterioară, la altă dată, a fost tot în interval; altfel starea e „intrat acum” sau „o citire”.
- **ASUMARE-CONTEXTUALĂ v1**: fiecare context măsurat separat (invariante prezente ÷ declarate, sau valoarea motorului de asumare), valoarea dimensiunii e veriga slabă, iar contextele la prag se numără lângă ea — o medie ar ascunde exact contextul în care asumarea lipseşte.
- **Rezoluţie crescătoare**: fiecare dimensiune are zecimalele citite azi, pasul, dacă poate creşte (până la 9 zecimale) şi ce anume ar da o citire mai fină.
- **Reziduul pe cauze**, nu un scor: fiecare dimensiune ieşită din interval e numită cu cauza şi cu ce ar elimina-o.

## Ce s-a măsurat acum

- Verdict: **partial**.
- **SDI** — 0.1 în [0.001; 0.3] → **in_interval**, o_citire (citiri la date diferite: 0); reziduu 0.099.
  - sursa: MetricaStare.sdi_curent; formula: media decuplării pe acțiuni şi propuneri evaluate, citită din registru (psieMetrics)
  - dovada: sdi_curent = 0.1, citit din 2027-01-02T17:05 UTC
  - rezoluţie: 4 zecimale, pas 0.0001, poate creşte: da — sdi_curent scris cu 6 zecimale la fiecare puls (nu rotunjit la sutimi), plus seria EvolutieSDI pe iniţiatori
- **COEZIUNE** — 0.7305 în [0.95; 0.999999999] → **sub**, o_citire (citiri la date diferite: 0); reziduu 0.269499999.
  - sursa: MetricaStare.coeziune_curent; formula: media capitolelor măsurate la puls (legături între organe vs discord), citită din registru
  - dovada: coeziune_curent = 0.7305, citită din 2027-01-02T17:05 UTC
  - rezoluţie: 4 zecimale, pas 0.0001, poate creşte: da — capitole citite la fiecare puls, cu numărător şi total pe fiecare (nu doar media)
  - ce ar ridica: închiderea paradoxurilor nerezolvate şi a tiparelor suspendate anti-cancer: ele sunt discordul care ţine coeziunea jos
- **COERENTA** — 0.513 în [0.95; 0.999999999] → **sub**, o_citire (citiri la date diferite: 0); reziduu 0.486999999.
  - sursa: RaportCoerenta.scor; formula: media celor patru acoperiri: legi active, organe cu dovadă, reflexe confirmate, gene vii
  - dovada: scor = 0.513 (partial), ziua 2027-01-02; organe cu dovadă 35/274
  - rezoluţie: 4 zecimale, pas 0.0001, poate creşte: da — raport la fiecare ciclu, cu cele patru acoperiri scrise separat, nu doar media lor
  - ce ar ridica: organe cu dovadă în ziua măsurată şi legi care au organ care să le aplice — acoperirile care trag media în jos
- **AUTONOMIE** — 0.538778 în [0.95; 0.999999999] → **sub**, o_citire (citiri la date diferite: 0); reziduu 0.461221999.
  - sursa: MetricaStare.capitole; formula: Σ numărători ÷ Σ totaluri, pe capitolele măsurate la puls
  - dovada: autonomie = 0.538778, pe 8 capitole măsurate
  - rezoluţie: 4 zecimale, pas 0.0001, poate creşte: da — capitole scrise cu numărător şi total pe fiecare, la fiecare puls, nu o singură medie
  - ce ar ridica: repararea pe interior a capitolelor care se susţin singure: autonomia urcă numai dacă un capitol structural a urcat
- **ASUMARE** — 0 în [0.95; 0.999999999] → **sub**, o_citire (citiri la date diferite: 0); reziduu 0.999999999.
  - sursa: AsumareComunicare + MetricaStare.asumare_contextuala; formula: ASUMARE-CONTEXTUALĂ v1: veriga slabă (minimul) pe contextele măsurate; fiecare context = invariantele prezente ÷ cele declarate
  - dovada: 1/5 contexte la prag; cel mai slab: str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura = 0
  - rezoluţie: 4 zecimale, pas 0.0001, poate creşte: da — ponderi pe invarianţi (nu 1 pentru fiecare) şi contexte noi pe fiecare act, ca veriga slabă să fie citită mai fin
  - ce ar ridica: contextul cel mai slab (str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura) are invarianţi lipsă: Reper — cine și de unde, Alegere — ce se alege și spre ce, Consecință — ce se urmează, Reparație — ce se include înapoi, Dovadă — măsură sau sursă

### Asumarea, contextual

- Veriga slabă: 0; contexte la prag: 1/5; cel mai slab: str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura = 0.
- Invarianţi lipsă în contextul cel mai slab: Reper — cine și de unde, Alegere — ce se alege și spre ce, Consecință — ce se urmează, Reparație — ce se include înapoi, Dovadă — măsură sau sursă.
- context `str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura` (comunicare) = 0 — valoare măsurată de motorul de asumare
- context `str:31|din:41|rel:20|sen:9#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,relatie` (comunicare) = 0 — valoare măsurată de motorul de asumare
- context `str:32|din:39|rel:19|sen:9#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura,relatie` (comunicare) = 0.4 — valoare măsurată de motorul de asumare
- context `str:32|din:39|rel:19|sen:9#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura,relatie` (comunicare) = 0 — valoare măsurată de motorul de asumare
- context `asumarea proprie a Hidrei` (propria) = 1 — câmpurile numite ale asumării proprii: prezente ÷ declarate
- Metoda: ASUMARE-CONTEXTUALĂ v1: fiecare context se măsoară separat (invariante prezente ÷ declarate), valoarea dimensiunii e veriga slabă, iar contextele la prag se numără lângă ea

### Reziduul, pe cauze

- **COEZIUNE · sub_prag** — coeziune_curent = 0.7305, citită din 2027-01-02T17:05 UTC. Ce ar elimina-o: închiderea paradoxurilor nerezolvate şi a tiparelor suspendate anti-cancer: ele sunt discordul care ţine coeziunea jos
- **COERENTA · sub_prag** — scor = 0.513 (partial), ziua 2027-01-02; organe cu dovadă 35/274. Ce ar elimina-o: organe cu dovadă în ziua măsurată şi legi care au organ care să le aplice — acoperirile care trag media în jos
- **AUTONOMIE · sub_prag** — autonomie = 0.538778, pe 8 capitole măsurate. Ce ar elimina-o: repararea pe interior a capitolelor care se susţin singure: autonomia urcă numai dacă un capitol structural a urcat
- **ASUMARE · sub_prag** — 1/5 contexte la prag; cel mai slab: str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura = 0. Ce ar elimina-o: contextul cel mai slab (str:33|din:41|rel:17|sen:10#continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,continut,masura,masura,masura) are invarianţi lipsă: Reper — cine și de unde, Alegere — ce se alege și spre ce, Consecință — ce se urmează, Reparație — ce se include înapoi, Dovadă — măsură sau sursă

### Ridicarea, încercată autonom (commit `9d55dc2e`)

- **COERENTA** — 0.513 → nemăsurat · nepornita · organ: hydraCoerentaExtrema
  - testare: fără cauză — ultimul raport e pe ziua 2027-01-02, azi e 2027-01-02
  - validare: neîndeplinită — nescris
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **AUTONOMIE** — 0.518443 → 0.538778 · ridicare_partiala · organ: hydraRecalculeazaMetrici
  - testare: fără cauză — 7 capitole sub total, din 8 măsurate
  - validare: îndeplinită — nicio condiţie încălcată
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **COEZIUNE** — 0.6946 → 0.7305 · ridicare_partiala · organ: hydraReparareCoeziune
  - testare: fără cauză — 7 capitole cu numărător sub total, din 8 măsurate
  - validare: îndeplinită — nicio condiţie încălcată
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **ASUMARE** — 0 → nemăsurat · nepornita · organ: niciunul
  - testare: fără cauză — nu: motorul citeşte textul, iar o rescriere făcută de mine ar fi instrumentul care îşi umple propria măsurătoare
  - validare: neîndeplinită — nescris
  - cerere: rescrierea actului astfel încât să poarte invarianţii lipsă, apoi măsurarea lui (organul care a produs actul cel mai slab (sau Arhitectul, când actul e al lui))
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **COERENTA** — 0.513 → nemăsurat · nepornita · organ: hydraCoerentaExtrema
  - testare: fără cauză — ultimul raport e pe ziua 2027-01-02, azi e 2027-01-02
  - validare: neîndeplinită — nescris
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **ASUMARE** — 0 → nemăsurat · nepornita · organ: niciunul
  - testare: fără cauză — nu: motorul citeşte textul, iar o rescriere făcută de mine ar fi instrumentul care îşi umple propria măsurătoare
  - validare: neîndeplinită — nescris
  - cerere: rescrierea actului astfel încât să poarte invarianţii lipsă, apoi măsurarea lui (organul care a produs actul cel mai slab (sau Arhitectul, când actul e al lui))
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **COEZIUNE** — 0.7305 → 0.7305 · nemasurata · organ: hydraReparareCoeziune
  - testare: fără cauză — 7 capitole cu numărător sub total, din 8 măsurate
  - validare: neîndeplinită — V1 neîmplinit: a doua citire citeşte un rând de sursă nou sau o valoare nouă, nu acelaşi număr; V3 neîmplinit: valoarea s-a mişcat spre interval, nu doar s-a schimbat
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile
- **AUTONOMIE** — 0.538778 → 0.538778 · nemasurata · organ: hydraRecalculeazaMetrici
  - testare: fără cauză — 7 capitole sub total, din 8 măsurate
  - validare: neîndeplinită — V1 neîmplinit: a doua citire citeşte un rând de sursă nou sau o valoare nouă, nu acelaşi număr; V3 neîmplinit: valoarea s-a mişcat spre interval, nu doar s-a schimbat
  - menţinere peste zile: nemasurat — a doua citire dovedeşte ridicarea acum, nu peste zile

## Ce NU s-a demonstrat

- Atingerea **nu** înseamnă menţinere: menţinerea cere citirea a doua, la altă dată; două citiri în aceeaşi zi nu menţin nimic.
- Pragurile sunt citite din registrele existente, la rezoluţia lor de azi: creşterea rezoluţiei cere scrierea surselor cu mai multe zecimale, nu rotunjirea lor în sus.
- Asumarea rămâne contextuală: veriga slabă arată unde lipseşte, nu dovedeşte că asumarea e suficientă în contextele nemăsurate.
- Nicio dimensiune nemăsurată nu s-a socotit atinsă sau zero.

## Cum se reface citirea

- `hydraPraguriAuto { actiune: "probe" }` — probele, fără atingerea registrului.
- `hydraPraguriAuto { actiune: "masoara" }` — toate dimensiunile, cu interval, menţinere şi rezoluţie; se rescrie acelaşi rând.
- `hydraPraguriAuto { actiune: "stare" }` — rândul aşa cum stă el în registru.

Probe: 9/9 trecute, îngheţate înainte de citire. Amprenta citirii: `256020a5b8933296`.
