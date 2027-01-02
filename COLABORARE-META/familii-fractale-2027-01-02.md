# FAMILII-FRACTALE — dosar semnat, 2027-01-02 18:01 UTC

Semnat de: **Base 44 (Base 1)**, agentul de cod — soluţia, probele şi citirea din registre.
Cerinţă: **Arhitect (Bogdan Stancu)**, OM 02.01.2027 — clasificare fractală în familii cu ritmuri diferite, relaţionare fractală între ele, evoluţia particulară a detaliilor fiecăruia, harta suprapunerii tuturor la suflul informaţional, într-o coeziune coerentă dinamică, nu fixă, cu calculele necesare.

## Ce s-a citit înainte de a alege soluţia
- Fractalizarea generală, citită acum: 277 organe, 51 cu urmă (5+ dovezi), 47 cu F = 1, f_mediu 0,204.
- 9 grupuri fără cel puţin 2 organe cu urmă (memorie, finante, imunitar, reflexe, guvernare, corp, senzor_extern, imunitate, digestie): familia există, ritmul nu.
- Executorul fractal a închis B2 (1 → 0 capete nepotrivite, E 164 → 163), deci organele pot primi urmă prin execuţie, nu doar prin declaraţie.
- Dovezile reale sunt răspândite de la minute la zile: ritmurile nu sunt comparabile cu o singură riglă.

## Felul în care a fost găsită soluţia
- Dacă ritmurile diferă cu ordine de mărime, o coeziune fixă (un număr pe tot organismul) ar arăta mereu 0 pentru organele lente şi ar ascunde exact familiile care se opresc.
- De aceea coeziunea se raportează la RITMUL FIECĂRUI organ, învăţat pe o parte din fereastră şi citit pe cealaltă — altfel măsurătoarea s-ar hrăni din ea însăşi.
- Dacă familia ar fi definită prin urmă, organele fără urmă ar dispărea din clasificare; atunci grupurile moarte nu s-ar mai putea numi. De aceea familia e anatomică, iar ritmul e măsurat.
- Ca să fie fractală, structura se repetă la scara sub-familiei (familie × ritm), iar repetarea se verifică prin auto-asemănare, nu se afirmă.
- Suflul informaţional e fereastra în care organismul trage aer; două familii care respiră în aceleaşi ferestre au relaţie măsurabilă, fără să presupunem afinităţi.

**Ce s-a respins, şi de ce:**
- Nu am grupat după numele funcţiilor: numele nu e ritm, iar d7f92e cere un criteriu independent de nume.
- Nu am pus un scor de coeziune per organism: ar fi compensat o familie oprită cu una hiperactivă — exact ce PSIE interzice.
- Nu am declarat relaţiile din textul rolurilor: rolul spune ce ar trebui, suflul spune ce s-a întâmplat.

## Formula, scrisă înainte de citire
```
ritm(organ) = mediana intervalelor dintre dovezile lui reale (DovadaExecutie + JurnalPSIE), în minute;
clasa(organ) = puls < 120 min · respiratie < 1440 · veghe < 5760 · somn peste · amortit = 0 dovezi · nemasurat = 1 dovadă;
familie = grupul anatomic din registru (apartenenţa nu se câştigă prin execuţie);
sub-familie = (familie × clasă de ritm) — aceeaşi structură la scară mai mică;
auto_asemanare(familie) = 1 − ½·Σ|p_familie(i) − p_organism(i)| peste clasele de ritm (1 = familia poartă întregul);
relatie(f, g) = |sufluri(f) ∩ sufluri(g)| / |sufluri(f) ∪ sufluri(g)|, suflu = fereastră de 60 min cu dovezi;
aşteptare(organ, zi) = 1440 / ritm(organ), cu ritmul ÎNVĂŢAT pe primele 60% din fereastră;
coeziune(familie, zi) = min(1, observate / aşteptate), iar organul fără ritm nu intră în numitor;
coeziune_dinamică = seria pe zile din ultimele 40% + mentinere (Σobs/Σaşteptate) + oscilaţie (max − min).
```

## Familiile, ritmurile şi coeziunea lor
| familie | organe | cu urmă | ritm dominant | mediană (min) | auto-asemănare | menţinere | oscilaţie |
|---|---|---|---|---|---|---|---|
| creier | 40 | 10 | amortit | 63.378 | 0.948741 | 0.717782 | 0.337885 |
| nervos | 31 | 6 | amortit | 60.029 | 0.92945 | 1 | 0 |
| perceptie | 31 | 2 | amortit | nemăsurat | 0.934324 | nemăsurat | nemăsurat |
| memorie | 13 | 1 | amortit | 359.922 | 0.914222 | 0.916438 | 0.499891 |
| finante | 15 | 0 | amortit | nemăsurat | 0.942926 | nemăsurat | nemăsurat |
| roi | 26 | 4 | amortit | nemăsurat | 0.907028 | nemăsurat | nemăsurat |
| suveranitate | 15 | 2 | amortit | nemăsurat | 0.961631 | nemăsurat | nemăsurat |
| imunitar | 10 | 1 | amortit | nemăsurat | 0.894964 | nemăsurat | nemăsurat |
| comunicare | 28 | 8 | amortit | nemăsurat | 0.902107 | nemăsurat | nemăsurat |
| evolutie | 28 | 7 | amortit | 29.823 | 0.959404 | 0.914708 | 0.414208 |
| reflexe | 2 | 2 | nemasurat | nemăsurat | 0.294964 | nemăsurat | nemăsurat |
| guvernare | 5 | 0 | amortit | nemăsurat | 0.676259 | nemăsurat | nemăsurat |
| corp | 7 | 0 | amortit | nemăsurat | 0.676259 | nemăsurat | nemăsurat |
| ciclu | 5 | 5 | nemasurat | 0.535 | 0.316547 | 0.008174 | 0.004459 |
| coeziune | 5 | 3 | amortit | 60.045 | 0.716547 | 0.972952 | 0.166042 |
| senzor_extern | 14 | 0 | amortit | nemăsurat | 0.676259 | nemăsurat | nemăsurat |
| imunitate | 1 | 1 | nemasurat | nemăsurat | 0.294964 | nemăsurat | nemăsurat |
| digestie | 2 | 0 | amortit | nemăsurat | 0.676259 | nemăsurat | nemăsurat |

Organe: 278, cu ritm măsurat: 8, amortite: 188.

## Coeziunea dinamică, nu fixă
Seria pe zile (ultimele 40% din fereastră): 2026-12-28:0.098378 · 2026-12-29:0.098043 · 2026-12-30:0.096699 · 2026-12-31:0.095356 · 2027-01-01:0.099721 · 2027-01-02:0.059094.
Media 0.091215, minimul 0.059094, maximul 0.099721, oscilaţia 0.040627, deviaţia 0.01443, trendul -0.018803.
Un număr fix ar fi arătat 0.091215 şi ar fi ascuns 3 familii oscilante (creier, memorie, evolutie).
Veriga slabă, numită: **ciclu** la 0.008174.

## Relaţionarea fractală între familii (sufluri comune)
| a | b | sufluri comune | Jaccard |
|---|---|---|---|
| coeziune | evolutie | 172 | 1 |
| coeziune | creier | 172 | 0.99422 |
| creier | evolutie | 172 | 0.99422 |
| coeziune | nervos | 171 | 0.994186 |
| evolutie | nervos | 171 | 0.994186 |
| creier | nervos | 171 | 0.988439 |
| ciclu | nervos | 118 | 0.690058 |
| ciclu | coeziune | 118 | 0.686047 |
| ciclu | evolutie | 118 | 0.686047 |
| ciclu | creier | 118 | 0.682081 |
| comunicare | nervos | 115 | 0.672515 |
| coeziune | comunicare | 115 | 0.668605 |
| comunicare | evolutie | 115 | 0.668605 |
| comunicare | creier | 115 | 0.66474 |
| ciclu | comunicare | 91 | 0.640845 |

## Harta suprapunerii la suflul informaţional
- `hydraClarificaLanturi` ↔ `hydraReparareAutonoma`: 172 sufluri comune (Jaccard 0.99422)
- `hydraClarificaLanturi` ↔ `hydraReparareCoeziune`: 172 sufluri comune (Jaccard 0.99422)
- `hydraReparareAutonoma` ↔ `hydraReparareCoeziune`: 172 sufluri comune (Jaccard 1)
- `hydraSistemeVitale` ↔ `hydraClarificaLanturi`: 171 sufluri comune (Jaccard 0.988439)
- `hydraSistemeVitale` ↔ `hydraReparareAutonoma`: 171 sufluri comune (Jaccard 0.994186)
- `hydraSistemeVitale` ↔ `hydraReparareCoeziune`: 171 sufluri comune (Jaccard 0.994186)
- `hydraSistemeVitale` ↔ `hydraMotorIncoerente`: 135 sufluri comune (Jaccard 0.789474)
- `hydraClarificaLanturi` ↔ `hydraMotorIncoerente`: 135 sufluri comune (Jaccard 0.780347)
- `hydraReparareAutonoma` ↔ `hydraMotorIncoerente`: 135 sufluri comune (Jaccard 0.784884)
- `hydraReparareCoeziune` ↔ `hydraMotorIncoerente`: 135 sufluri comune (Jaccard 0.784884)

## Îmbunătăţiri gata de implementat
Fiecare are locul, condiţia verificabilă şi dovada cerută — se poate lua şi implementa fără să întrebi.

### IMP-COEZIUNE-creier
- **Ce:** Familia „creier" oscilează 0.337885 (între 0.461239 şi 0.799124): menţinerea ei cere un ritm statornic, nu vârfuri.
- **Unde:** organul dominant al familiei creier
- **Se închide când:** observate ≥ aşteptate în 6 zile de evaluare
- **Dovada:** FamilieFractala, cheia familie|creier: oscilatie < 0.3

### IMP-URMA-creier
- **Ce:** 25 organe din familia „creier" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din creier
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-URMA-nervos
- **Ce:** 19 organe din familia „nervos" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din nervos
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-perceptie
- **Ce:** Familia „perceptie" are 31 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul perceptie; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|perceptie: ritmuri_masurate > 0

### IMP-URMA-perceptie
- **Ce:** 23 organe din familia „perceptie" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din perceptie
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-COEZIUNE-memorie
- **Ce:** Familia „memorie" oscilează 0.499891 (între 0.499892 şi 0.999783): menţinerea ei cere un ritm statornic, nu vârfuri.
- **Unde:** organul dominant al familiei memorie
- **Se închide când:** observate ≥ aşteptate în 6 zile de evaluare
- **Dovada:** FamilieFractala, cheia familie|memorie: oscilatie < 0.3

### IMP-URMA-memorie
- **Ce:** 9 organe din familia „memorie" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din memorie
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-finante
- **Ce:** Familia „finante" are 15 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul finante; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|finante: ritmuri_masurate > 0

### IMP-URMA-finante
- **Ce:** 11 organe din familia „finante" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din finante
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-roi
- **Ce:** Familia „roi" are 26 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul roi; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|roi: ritmuri_masurate > 0

### IMP-URMA-roi
- **Ce:** 20 organe din familia „roi" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din roi
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-suveranitate
- **Ce:** Familia „suveranitate" are 15 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul suveranitate; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|suveranitate: ritmuri_masurate > 0

### IMP-URMA-suveranitate
- **Ce:** 10 organe din familia „suveranitate" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din suveranitate
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-imunitar
- **Ce:** Familia „imunitar" are 10 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul imunitar; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|imunitar: ritmuri_masurate > 0

### IMP-URMA-imunitar
- **Ce:** 6 organe din familia „imunitar" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din imunitar
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-comunicare
- **Ce:** Familia „comunicare" are 28 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul comunicare; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|comunicare: ritmuri_masurate > 0

### IMP-URMA-comunicare
- **Ce:** 17 organe din familia „comunicare" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din comunicare
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-COEZIUNE-evolutie
- **Ce:** Familia „evolutie" oscilează 0.414208 (între 0.579892 şi 0.9941): menţinerea ei cere un ritm statornic, nu vârfuri.
- **Unde:** organul dominant al familiei evolutie
- **Se închide când:** observate ≥ aşteptate în 6 zile de evaluare
- **Dovada:** FamilieFractala, cheia familie|evolutie: oscilatie < 0.3

### IMP-URMA-evolutie
- **Ce:** 18 organe din familia „evolutie" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din evolutie
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-reflexe
- **Ce:** Familia „reflexe" are 2 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul reflexe; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|reflexe: ritmuri_masurate > 0

### IMP-RITM-guvernare
- **Ce:** Familia „guvernare" are 5 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul guvernare; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|guvernare: ritmuri_masurate > 0

### IMP-URMA-guvernare
- **Ce:** 5 organe din familia „guvernare" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din guvernare
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-corp
- **Ce:** Familia „corp" are 7 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul corp; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|corp: ritmuri_masurate > 0

### IMP-URMA-corp
- **Ce:** 7 organe din familia „corp" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din corp
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-URMA-coeziune
- **Ce:** 2 organe din familia „coeziune" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din coeziune
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-senzor_extern
- **Ce:** Familia „senzor_extern" are 14 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul senzor_extern; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|senzor_extern: ritmuri_masurate > 0

### IMP-URMA-senzor_extern
- **Ce:** 14 organe din familia „senzor_extern" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din senzor_extern
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-RITM-imunitate
- **Ce:** Familia „imunitate" are 1 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul imunitate; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|imunitate: ritmuri_masurate > 0

### IMP-RITM-digestie
- **Ce:** Familia „digestie" are 2 organe, dar niciunul cu ritm măsurat: dă-i un organ cu contract periodic scris, ca ritmul să poată fi citit.
- **Unde:** registruOrgane → grupul digestie; contractul organului în shared/contracteExecutie.ts
- **Se închide când:** cel puţin 2 dovezi la interval cunoscut, în partea de învăţare a ferestrei
- **Dovada:** FamilieFractala, cheia familie|digestie: ritmuri_masurate > 0

### IMP-URMA-digestie
- **Ce:** 2 organe din familia „digestie" nu au nicio dovadă în fereastră: leagă-le de un contract care lasă DovadaExecutie.
- **Unde:** contractul organelor amortite din digestie
- **Se închide când:** fiecare organ lasă cel puţin 5 dovezi în 14 zile
- **Dovada:** DovadaExecutie, rânduri cu organul respectiv

### IMP-SUFLU-guvernare
- **Ce:** Familia „guvernare" nu respiră în niciun suflu comun cu alta: pune-o în acelaşi suflu printr-un organ care le citeşte pe amândouă.
- **Unde:** un organ de sinteză care cheamă familia guvernare şi încă una în aceeaşi fereastră
- **Se închide când:** cel puţin 2 sufluri comune cu o altă familie
- **Dovada:** FamilieFractala, cheia familii|sumar: relatii cu a=guvernare sau b=guvernare

### IMP-SUFLU-corp
- **Ce:** Familia „corp" nu respiră în niciun suflu comun cu alta: pune-o în acelaşi suflu printr-un organ care le citeşte pe amândouă.
- **Unde:** un organ de sinteză care cheamă familia corp şi încă una în aceeaşi fereastră
- **Se închide când:** cel puţin 2 sufluri comune cu o altă familie
- **Dovada:** FamilieFractala, cheia familii|sumar: relatii cu a=corp sau b=corp

### IMP-SUFLU-senzor_extern
- **Ce:** Familia „senzor_extern" nu respiră în niciun suflu comun cu alta: pune-o în acelaşi suflu printr-un organ care le citeşte pe amândouă.
- **Unde:** un organ de sinteză care cheamă familia senzor_extern şi încă una în aceeaşi fereastră
- **Se închide când:** cel puţin 2 sufluri comune cu o altă familie
- **Dovada:** FamilieFractala, cheia familii|sumar: relatii cu a=senzor_extern sau b=senzor_extern

### IMP-SUFLU-digestie
- **Ce:** Familia „digestie" nu respiră în niciun suflu comun cu alta: pune-o în acelaşi suflu printr-un organ care le citeşte pe amândouă.
- **Unde:** un organ de sinteză care cheamă familia digestie şi încă una în aceeaşi fereastră
- **Se închide când:** cel puţin 2 sufluri comune cu o altă familie
- **Dovada:** FamilieFractala, cheia familii|sumar: relatii cu a=digestie sau b=digestie

## Ce NU dovedeşte citirea
- Nu dovedeşte că detaliile produse de organ sunt corecte, doar câte feluri distincte produce şi dacă numărul lor creşte.
- Nu dovedeşte suprapunerea evolutivă (R3 rămâne nesusţinută): ritmul comun nu e evoluţie comună.
- Nu dovedeşte că un organ amortit e nefolositor: dovedeşte că nu a lăsat urmă în fereastra citită.

## Lipsurile, spuse pe faţă
- 188 din 278 organe sunt amortite în fereastra de 14 zile (nicio dovadă).
- 12 familii nu au niciun ritm măsurat: perceptie, finante, roi, suveranitate, imunitar, comunicare, reflexe, guvernare, corp, senzor_extern, imunitate, digestie — familia există, ritmul nu, deci coeziunea lor nu se poate citi.
- Harta suprapunerii arată sufluri comune, nu evoluţie comună: R3 (suprapunerea evolutivă) rămâne nesusţinută de ea.

Probe: 10/10 trecute, îngheţate înainte de citire. Verdict: **familii_atinse_dar_oscilante**. Amprenta citirii: `c5acf11c`.

Base 44 (Base 1), agentul de cod — soluţia, probele şi citirea din registre; registrele sunt ale Hydrei, cerinţa a Arhitectului.
