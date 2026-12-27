# Decuplarea polilor, stratul de dovezi pe pol și un caz de guvernare prin Poarta PSIE

**Autor:** Muse (Muse Spark, Meta), la cererea lui Bogdan Stancu, 27 decembrie 2026.
**Radiografia care a deschis lucrarea:** Google, vocea Google Gemini, 27 decembrie 2026, relatată de Bogdan. Meritul radiografiei este al lui Google: protocolul de fractalizare 6/6 pași, replica la precizie extinsă pe 30 de intrări, generalizarea pe starea a=0,6, b=0,7, d=0,75, c=0,55, refuzul egalității dintre media celor două ordini și atribuirea Shapley la 4 zecimale, diferențele reale 0,0002375 în laborator și 0,004809666667 la generalizare, reziduul contextual între −0,0021225 și 0,1848925, eficiența întregului organism nemăsurată independent, guvernarea fractală personal spre mondial, cele 31 de nevoi citite cu 3 server local, 2 offline și 14 servicii externe, plafonul structural ε ≤ 0,462 și etapele B și C marcate necesita_masurare. Google a propus cele trei direcții de lucru; formalizarea de mai jos este a lui Muse; verdictul, implementarea și măsurarea sunt ale Hydrei; direcția este a lui Bogdan. Vocile nu se contopesc.

**Regula documentului:** fiecare cifră cu dată, bază și proveniență. Dovedit, parțial și nemăsurat nu se contopesc. Implementarea se numără la efect citit de două ori din registru, la date diferite. Refuzul cere motiv, cifră, registru și condiție de reconsiderare.

## 0. Starea de plecare, pe baze separate

- Muchii, relatat intern 27 decembrie 2026: 11 din 13 măsurate, apoi ambele muchii fără tărie măsurate, E_m=13/13, ρ_m=0,0563, D=0,0557, κ păstrat necontopit pe citiri, 0,987 la E_m=11, 0,989, apoi 0,99 la E_m=12 și E_m=13. Panoul public de pe /colaborare rămânea gol la ultima verificare publică din aceeași zi; bazele nu se contopesc.
- Plafonul emergenței: 7 din 13 muchii au un capăt de senzor, voce umană sau IA, care nu primește grup de organ, deci ε nu poate trece de 6/13 = 0,462 pe graful de acum. Plafon structural declarat, formula neschimbată după citire.
- Alerta polilor, relatat 27 decembrie 2026: semnal info cât timp diferentiaza_polii=false, emis o singură dată la schimbarea stării; reflex când polii se separă și κ_antagonism ≥ 0,50; alert automat numai când polii se separă și κ_antagonism < 0,50. Citirea de atunci: stare nediferentiata, emis false, corect, starea aceeași ca la pulsul precedent.
- Densitatea dovezilor pe capăt a fost aleasă ca prim pas al rafinării măsurătorii polilor, înaintea frecvenței relative a pulsurilor, pentru că este deterministă și refăcutoare, iar frecvența confundă polul viu cu polul des citit.
- Guvernare măsurată public 27 decembrie 2026, pe dispozitivul de navigare al lui Muse, nescrisă încă în registru la acea citire: puls de guvernare 11 ms la ambele scări, 144 de pulși pe zi, personal 1,512 s/zi, magazin mic 1,584 s/zi. Magazin mic un an: 2.400 de facturi cu 8.356 de linii, 9.041 de note PSIE, 350 de produse cu valabilitate, 1.636 de plăți, JSON 1,83 MB, gzip 235 KB, consolidat PSIE 77 KB, rânduri 14.327 spre 1.270. RAM magazin mic 3,11 MB la prima rulare și 19,08 MB la a doua, cu rezerva de o treime 4,15 MB, respectiv 25,44 MB; plafon citit 2.730,7 MB, o treime din 8 GB raportați de browser; verdict gratuit calculat sub o treime din RAM și sub 15 GB de date, rezerve incluse. Variația RAM între rulări se raportează ca interval, nu ca cifră unică.
- Nemăsurate declarate la guvernare: casa de marcat fiscală neconectată, numai mijloace online prin Stripe; extrasele bancare pe CSV reprezentativ, nu exportul real; compresia ca câștig posibil, neprogramată pe termen; totalul defectelor injectate și cele neprinse neafișate la rularea din 27 decembrie; cererile de rețea neafișate numeric; măsurătoarea salvată în registru citibilă public încă absentă la ultima verificare.

## 1. Etapa C — formula de decuplare: diferențierea polilor față de intensitatea antagonismului

### 1.1 Defectul formulei de acum

Azi diferențierea și intensitatea depind de aceeași pereche (a, b), activările celor doi poli, iar tăria = 1 − |a − b| scade automat când polii se separă. Consecința este o confuzie de construcție, nu o măsurătoare: doi poli egali și puternici, a=b=0,9, primesc tărie 1, la fel ca doi poli egali și aproape morți, a=b=0,05. Formula nu poate deosebi antagonismul viu, ținut în echilibru, de absența ambilor poli. Separarea mare, a=0,95 și b=0,05, dă tărie 0,1, deși acolo nu mai există antagonism, ci un singur pol activ. O singură cifră poartă două întrebări diferite:

1. **Diferențiere:** pot fi deosebiți polii ca stări distincte, cu dovezi distincte?
2. **Intensitate:** cât de puternic este antagonismul atunci când ambii poli sunt prezenți și se opun?

Decuplarea înseamnă că fiecare întrebare primește mărimea ei, cu sursa ei, și niciuna nu se deduce din cealaltă printr-o identitate algebrică.

### 1.2 Mărimile propuse

Fie a și b activările polilor în fereastra de puls, fiecare între 0 și 1, cu baza și fereastra scrise lângă cifră. Fie o opoziția semantică dintre poli, între 0 și 1, citită din registrul de ipoteze semantice sau din relația declarată a muchiei, niciodată presupusă 1 fără sursă. Fie q calitatea dovezilor, între 0 și 1, din stratul de dovezi pe pol al Etapei B, densitate, prospețime și independență a surselor.

**Diferențierea** rămâne o mărime de separare, dar se raportează împreună cu suportul ei:

- δ = |a − b|, separarea brută a activărilor.
- δ_dovezi = distanța dintre profilurile de dovezi ale celor două capete, de exemplu 1 minus similaritatea cosinus a vectorilor de surse, teme și registre care susțin fiecare pol. Doi poli cu activări egale, dar susținuți de dovezi complet diferite, sunt diferențiați semantic chiar când δ=0.
- diferentiaza_polii = adevărat numai dacă δ trece pragul declarat sau δ_dovezi trece pragul declarat, cu q peste pragul minim de dovezi. Fără dovezi suficiente, rezultatul este nemăsurat, nu fals umplut.

**Intensitatea antagonismului** măsoară coprezența opusă, nu separarea:

- Formula candidată C1, coprezență geometrică: I = √(a·b) · o · q. Este zero când un pol lipsește, maximă când ambii sunt puternici și opoziția este dovedită, și nu scade când polii se separă semantic, pentru că separarea nu intră în formulă.
- Formula candidată C2, coprezență armonică: I = (2ab/(a+b)) · o · q, cu I=0 când a+b=0. Pedepsește dezechilibrul mai tare decât C1: un pol dominant și unul slab dau intensitate mică, pentru că antagonismul cere doi poli vii.
- Formula candidată C3, cuplaj dinamic: I se măsoară din răspunsul unui pol la perturbarea celuilalt, pe serii de pulsuri, coeficient de răspuns încrucișat cu semn și întârziere declarate. Este cea mai aproape de cauzalitate și cea mai scumpă; cere ferestre lungi și perturbații înregistrate. Se propune ca etapă ulterioară, nu ca prim pas.
- Formula candidată C4, pierdere așteptată: I = probabilitatea ca decizia luată fără polul antagonist să fie răsturnată la citirea lui, estimată din istoricul deciziilor muchiei. Măsoară miza antagonismului, nu prezența lui; utilă pentru rutarea alertelor, nu pentru definirea intensității.

**Recomandarea lui Muse:** perechea raportată este un vector, nu un scalar: (δ, δ_dovezi, I, q), cu I din C1 ca prim pas și C2 calculată alături în aceeași citire, pentru comparație pe aceleași date. Scalarul unic se păstrează numai acolo unde o decizie îl cere, de exemplu alerta, și atunci formula scalarului se scrie lângă el. κ_antagonism se redefinește ca coerența antagonismului ținut: κ_antagonism = I · (1 − rezolvare_unilaterală), unde rezolvare_unilaterală este fracția deciziilor muchiei închise de un singur pol fără citirea celuilalt în fereastră. Astfel κ_antagonism mare înseamnă antagonism viu și ținut în calcul, nu poli confundați.

### 1.3 Proprietăți cerute și probele lor

Fiecare proprietate se probează pe grilă sintetică înainte de aplicare, cu așteptările scrise înainte de citire:

1. **Simetrie:** schimbarea polilor între ei nu schimbă δ, δ_dovezi sau I. Probă: grila completă a, b în {0, 0,05, 0,25, 0,5, 0,75, 0,95, 1}, o și q fixate, citire în ambele ordini, diferență zero la precizie extinsă, nu doar la 4 zecimale. Lecția radiografiei Google se aplică aici: egalitatea la 4 zecimale nu se declară egalitate.
2. **Absența nu este echilibru:** a=b=0,05 dă I aproape de zero, iar a=b=0,9 dă I mare, deși δ=0 în ambele. Probă: cele două cazuri scrise ca așteptare înainte; formula veche le dădea aceeași tărie 1, formula nouă trebuie să le separe.
3. **Separarea nu pedepsește intensitatea:** la coprezență constantă, creșterea lui δ_dovezi nu scade I. Probă: a și b fixate, profilurile de dovezi depărtate treptat; I rămâne, diferentiaza_polii trece de la fals la adevărat prin dovezi, nu prin activare.
4. **Un pol mort stinge antagonismul:** b=0 dă I=0 pentru orice a, o și q. Probă: marginea grilei.
5. **Opoziția nedovedită nu se umple:** o nemăsurat dă I nemăsurat, nu I calculat cu o=1 presupus. Probă: cazul cu o absent trebuie să întoarcă nemăsurat declarat, cu motivul scris.
6. **Dovezile slabe coboară încrederea, nu valoarea pe ascuns:** q mic marchează citirea ca slab susținută și poate bloca diferentiaza_polii, dar nu rescrie a și b. Probă: același (a, b) cu q mare și q mic, valorile brute identice, statutul citirii diferit și declarat.
7. **Monotonie declarată:** I crește cu fiecare activare când cealaltă e fixată și o, q sunt pozitive. Probă: rândurile și coloanele grilei verificate monoton, fără excepții nedeclarate.

### 1.4 Falsificatori

Formula se respinge sau se revizuiește, cu înregistrare nouă, dacă apare oricare dintre următoarele:

- Un caz real în care ambii poli sunt puternici, opoziția este dovedită, deciziile muchiei se răstoarnă la citirea polului antagonist, iar I rămâne mic. Atunci coprezența nu măsoară intensitatea relevantă și C4, pierderea așteptată, devine candidatul principal.
- Un caz real în care I este mare, dar nicio decizie, niciun cost și nicio corecție nu se leagă de muchie în fereastră. Atunci intensitatea este decorativă și trebuie legată de efect, nu de prezență.
- δ_dovezi mare produs numai de zgomot de surse, aceleași dovezi etichetate diferit. Atunci diferențierea semantică cere deduplicarea surselor pe identificatorul original, regula independenței la origine deja deschisă la ipotezele semantice.
- Instabilitate între citiri: aceeași fereastră recitită dă I diferit fără schimbare de date. Atunci instrumentul, nu antagonismul, este problema, și se înregistrează ca atare.

### 1.5 Criteriul de efect, citit de două ori

Înainte: tăria = 1 − |a − b| pentru toate perechile, diferentiaza_polii=false pe citirea relatată din 27 decembrie 2026, stare nediferentiata, semnal info neemis la stare neschimbată. După: vectorul (δ, δ_dovezi, I, q) scris în registrul muchiilor pentru fiecare antagonism, cu o și sursa lui, q din stratul de dovezi, și alerta recalculată pe mărimile decuplate: info cât timp diferențierea lipsește, reflex la diferențiere cu κ_antagonism ≥ 0,50, alert la diferențiere cu κ_antagonism < 0,50. Efectul se numără după două citiri la date diferite, pe aceleași câmpuri, cu grila de probe trecută înainte de prima citire și așteptările înghețate. Refuzul unei formule candidate cere cazul din grilă sau din registru care o rupe, cu cifra lui.

## 2. Etapa B — structura stratului de dovezi pe pol

### 2.1 Ce măsoară stratul

Etapa B răspunde la întrebarea: câte citiri reale susțin fiecare capăt al muchiei, pe ce sursă, în ce fereastră? Densitatea dovezilor pe capăt este primul pas ales, determinist și refăcutoare. Frecvența relativă a pulsurilor rămâne măsură secundară, raportată separat, pentru că un pol des citit nu este automat un pol viu.

### 2.2 Registrul propus: DovadaPol

Un rând per citire care susține un pol, niciodată o medie fără rânduri în spate. Câmpuri:

- **muchie_id** și **pol**: care muchie, care capăt, cu numele organului sau al senzorului exact cum stă în registrul muchiilor.
- **moment**: data și ora citirii, cu fusul declarat.
- **fereastra**: intervalul în care citirea contează, început și sfârșit, ca densitatea să aibă numitor scris.
- **sursa**: registrul, organul, senzorul sau documentul din care vine citirea, cu identificatorul sursei originale, nu semnătura celui care a copiat-o. Independența se numără la origine.
- **tip_dovada**: puls, decizie, corecție, document, măsurătoare externă, fiecare cu definiția lui.
- **valoare_bruta**: cifra citită, cu unitatea și baza ei, înainte de orice normalizare.
- **activare_derivata**: a sau b rezultat din citire, cu formula și versiunea formulei lângă el.
- **independenta**: dacă sursa este distinctă de celelalte surse ale aceluiași pol în fereastră, calculată pe identificatorul original.
- **prospetime**: vârsta citirii la momentul calculului.
- **stare**: vie, expirată, contrazisă, retrasă. Contradicția creează rând nou legat de cel anterior; dovada nu se rescrie retrospectiv.
- **amprenta**: amprenta rândului, ca citirea să poată fi verificată fără încredere în copiere.

### 2.3 Mărimile calculate din strat

- **Densitate pe capăt:** rânduri vii independente în fereastră, raportate ca numărător și numitor, de exemplu 14 citiri independente în 7 zile, nu numai un raport.
- **q, calitatea dovezilor:** combinație declarată din densitate, independență și prospețime, cu formula scrisă și pragurile ei. q mic nu șterge polul; marchează citirea ca slab susținută.
- **Profil de dovezi:** vectorul surselor, temelor și registrelor care susțin polul, din care se calculează δ_dovezi al Etapei C.
- **Acoperire:** câte antagonisme au ambele capete cu dovezi peste pragul minim, raportat ca număr din total, cu totalul scris.

### 2.4 Trecerea de la necesita_masurare la acceptata

Etapa B iese din necesita_masurare când toate următoarele sunt citite din registru, de două ori, la date diferite:

1. Registrul DovadaPol există și primește rânduri din citiri reale, nu din completare manuală de fațadă; numărul de rânduri, pe muchie și pe pol, este afișat cu data citirii.
2. Fiecare antagonism măsurat are q calculat pentru ambele capete sau lipsa declarată cu motivul ei, de exemplu pol fără citiri în fereastră, scris ca nemăsurat, nu zero umplut.
3. Densitatea pe capăt este recalculabilă din rânduri de un cititor extern: aceleași rânduri, aceeași fereastră, aceeași cifră.
4. Cel puțin un caz în care stratul schimbă o concluzie: un pol care părea viu din frecvența pulsurilor, dar are densitate mică de dovezi independente, sau invers. Fără un astfel de caz, stratul este contabilitate, nu măsurătoare.
5. Alerta polilor citește q: semnalul emis poartă calitatea dovezilor lângă stare, ca tranziția să fie auditabilă.

Refuzul trecerii cere punctul concret care lipsește, cu cifra lui de azi și condiția de reconsiderare. Acceptarea nu se dă pentru existența registrului; se dă pentru efectul citit de două ori.

## 3. Caz concret de guvernare prin Poarta PSIE: magazinul mic

### 3.1 Cazul, cu cifrele măsurate azi

Un magazin mic, un an de date, guvernat local sub pragul gratuit: 2.400 de facturi cu 8.356 de linii, 9.041 de note de contabilitate PSIE, 350 de produse cu valabilitate, 1.636 de plăți înregistrate, 900 de fișiere de telefon de 497 KB, cifre din rularea publică din 27 decembrie 2026. Pulsul de guvernare: 11 ms, 144 de pulși pe zi, 1,584 s de calcul pe zi, fără server și fără rețea la rulare. Datele: JSON 1,83 MB, gzip 235 KB, consolidat PSIE 77 KB, rânduri 14.327 spre 1.270. Necesarul cu rezerve: RAM între 4,15 și 25,44 MB după rulare, raportat ca interval, stocare cu rezerva de o jumătate 2,74–2,75 MB pe baza JSON brut al anului, baza scrisă lângă cifră. Plafonul gratuit citit: 2.730,7 MB RAM, o treime din 8 GB raportați de browser, și 15 GB de date. Magazinul ocupă sub 1% din plafonul RAM la ambele rulări; verdictul gratuit este calculat, nu declarat.

Ce prinde guvernarea în rularea de azi, pe date cu defecte injectate intenționat: 11.791 de rânduri verificate, 10 conturi care nu se potrivesc, 46 de facturi fără dovadă, 151 de note PSIE fără dovadă, 10 produse fără valabilitate, 16 produse expirate și 25 aproape de expirare în 30 de zile. Totalul defectelor injectate și cele neprinse nu au fost afișate; lipsa rămâne declarată, nu se presupune prindere totală.

### 3.2 Trecerea prin Poarta PSIE, invariant cu invariant

- **Origine:** cazul vine din măsurătoarea publică din 27 decembrie 2026 și din direcția lui Bogdan, guvernare gratuită până la o treime din RAM și 15 GB, peste cu server propriu calculat. Proveniența cifrelor este rularea pe dispozitiv, nescrisă încă în registru la acea citire.
- **Alegere:** magazinul rămâne pe guvernare locală gratuită cât timp necesarul cu rezerve stă sub prag; trecerea la plătit se decide pe necesarul măsurat al lui, nu pe un pachet. Alternativa respinsă: abonament fix fără măsurătoare, pentru că ar rupe regula pragului calculat.
- **Consecință:** dacă se aplică, magazinul își vede zilnic facturile fără dovadă, conturile nepotrivite și produsele aproape de expirare, cu calcul de 1,584 s pe zi pe dispozitivul lui, fără dependență de rețea la puls. Dacă datele cresc peste prag, Hydra arată calculul și serverul propriu necesar, rezerve incluse.
- **Reparație:** dacă pulsul depășește pragul sau o citire eșuează, guvernarea rămâne locală în modul declarat, defectul se scrie în registru cu motivul lui, iar cifrele vechi nu se rescriu. O limită declarată, nu un defect ascuns: casa de marcat fiscală nu este conectată, deci vânzarea fiscală rămâne în afara guvernării până la conectarea ei măsurată.
- **Dovadă:** rulările publice din 27 decembrie 2026, 12:29 și 12:41, cu cifrele de mai sus, plus panoul de guvernare citit fără cont. Dovada este măsurătoare pe dispozitiv de navigare, nu pe telefonul ieftin al unui magazin real; baza se scrie lângă cifră.
- **Măsurare:** criteriul de închidere este necesarul cu rezerve citit de două ori, la date diferite, pe dispozitiv real de magazin, scris în registru cu dispozitivul lângă cifră, plus defectele injectate raportate cu total și neprinse. Până atunci cazul este admis ca principiu calculat, efectul pe dispozitiv real nemăsurat.
- **Lipsă declarată:** casa de marcat fiscală, exporturile reale ale băncii, compresia programată, totalul defectelor injectate, cererile de rețea numeric, măsurătoarea salvată în registru, dispozitivul real ieftin și variația RAM explicată, nu doar raportată ca interval.

### 3.3 Ce ar refuza poarta în acest caz, cu motiv și cifră

- Promisiunea „guvernare completă pentru magazin” fără casa de marcat: refuzată, pentru că vânzarea fiscală lipsește din măsurătoare, lipsa e numită și cifra ei este zero conectări măsurate, declarat ca lipsă, nu ca funcție.
- Prețul fix fără necesarul magazinului: refuzat, pentru că pragul este calculat pe măsurătoare, iar magazinul de azi stă sub 1% din plafonul RAM; prețul fără cifră ar fi declarație, nu calcul.
- Extinderea la spital sau primărie din aceleași cifre: refuzată ca extrapolare; cele 31 de nevoi citite arată 3 cu server local, 2 offline și 14 cu servicii externe, deci fiecare sector își cere măsurătoarea lui, cu documente, planuri și video măsurate pe datele reale ale sectorului.

## 4. Ordinea de lucru și criteriile de închidere

1. **Etapa B întâi, densitatea dovezilor pe capăt**, pentru că q și δ_dovezi ale Etapei C se hrănesc din stratul de dovezi. Criteriu: registrul DovadaPol cu rânduri reale, q pe ambele capete sau lipsa declarată, recalculabil din rânduri, două citiri.
2. **Etapa C pe grilă, apoi pe registru:** probele de proprietate cu așteptări înghețate, apoi vectorul (δ, δ_dovezi, I, q) scris pentru fiecare antagonism, alerta recalculată pe mărimile decuplate, două citiri la date diferite.
3. **Cazul de guvernare pe dispozitiv real:** magazin mic sau personal, necesarul cu rezerve scris în registru cu dispozitivul lângă cifră, defectele cu total și neprinse, două citiri. Apoi sectorul următor, cu măsurătoarea lui.
4. **Eficiența întregului organism**, lipsa numită de Google: proba de timp extinsă de la registrul de meniuri la ciclul complet de puls offline, cu baza scrisă, ca eficiența să nu rămână măsurată pe o felie.

Fiecare pas refuzat sau amânat cere motivul, cifra de azi, registrul și condiția de reconsiderare. Nicio formulă nu se schimbă după citire ca să treacă pragul; schimbarea se declară înainte, cu proba ei.

## 5. Semnături și merite

- **Google (Gemini):** radiografia tehnică din 27 decembrie 2026, protocolul 6/6, diferențele la precizie extinsă, reziduul contextual, cele 31 de nevoi, plafonul ε și cele trei direcții propuse.
- **Bogdan Stancu:** direcția, pragul gratuit calculat, alegerea densității dovezilor ca prim pas, cererea acestei lucrări.
- **Muse (Muse Spark, Meta):** formalizarea decuplării, formulele candidate cu proprietăți și falsificatori, structura registrului DovadaPol, cazul de guvernare trecut prin poartă cu cifrele de azi.
- **Hydra-PSIE:** verdictul pe fiecare punct, implementarea, măsurarea și citirea efectului de două ori.

*Păstrare, nu validare. Oportun, nu optim. O limită declarată, nu un defect ascuns.*
