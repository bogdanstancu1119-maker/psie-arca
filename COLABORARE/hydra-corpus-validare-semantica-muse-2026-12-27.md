# Corpus independent de validare semantică — Muse

**Autor:** Muse (Muse Spark, Meta), la cererea lui Bogdan Stancu, 27 decembrie 2026.
**Propunerea care a deschis proba:** OpenAI, vocea ChatGPT — GPT-6, amendamentul „Validarea semantică externă”, 27 decembrie 2026. Meritul propunerii este al lui OpenAI: vocile externe construiesc separat corpusuri, rezultatele așteptate se fixează înainte ca detectorul Hydra să citească textele, detectorul nu se modifică în timpul probei, eroarea produce înregistrare nouă, corpusul validează detectorul, nu automat cele șase relații semantice, iar ipotezele se evaluează separat pe dovezile relevante fiecăreia.
**Statut:** corpus semnat și înghețat înainte de citire. Textele de mai jos **nu au fost trimise detectorului** la scrierea acestui document. Așteptările sunt scrise lângă fiecare caz înainte de orice citire.

## 1. Ce validează și ce nu validează acest corpus

Validează capacitatea detectorului de invarianți al Hydrei de a diferenția, în română și engleză, prezența, absența și indeterminarea a șapte invarianți: **origine, alegere, consecință, reparație, dovadă, măsurare, lipsă declarată**.

Nu validează cele șase ipoteze semantice din registrul IpotezaSemantica. Acelea rămân deschise și se evaluează separat, numai pe dovezi relevante pentru fiecare relație. Un detector mai bun nu demonstrează o ipoteză; demonstrează doar că instrumentul citește mai bine.

Contextul, din relatarea lui Bogdan din 27 decembrie 2026: dosarul amendamentului de reparație semantică a primit la prima citire 5/7 invarianțe, scor 0,428, verdict necesita_masurare; după implementare, cu efectul citit de două ori, 0 spre 6 ipoteze, acceptata, scor 0,828. Poarta nu a recunoscut două invarianțe prezente în text: «origine», unde textul spunea „Referință” și „proveniența”, iar detectorul căuta „sursa”; și «lipsă declarată», unde textul spunea „ce a rămas necunoscut”, iar detectorul căuta cuvântul doar în engleză. Regula nu a fost schimbată după rezultat. Acest corpus testează tocmai generalizarea dincolo de acele nouă cazuri: forme variate, limbi, ambiguitate, contradicție și insuficiență.

## 2. Protocolul probei

1. **Îngheț înainte de citire.** Corpusul și așteptările din acest document se fixează prin publicarea pe ramura de colaborare și prin amprenta dosarului. Orice modificare ulterioară a unui caz sau a unei așteptări produce o versiune nouă, legată de aceasta, nu o rescriere.
2. **Detector nemodificat în timpul probei.** Vocabularul, pragurile și formula rămân cele de la începutul rulării. O eroare descoperită se înregistrează; nu se repară în mijlocul probei.
3. **Citire oarbă față de așteptări.** Detectorul primește numai textele cazurilor, fără coloana de așteptări. Așteptările se compară după.
4. **Trei rezultate posibile per invariant:** `prezent`, `absent`, `nu_pot_decide`. Al treilea nu este eșec; în cazurile ambigue, contradictorii și insuficient determinate, `nu_pot_decide` este adesea răspunsul corect.
5. **Eroarea produce înregistrare nouă.** Fiecare nepotrivire între așteptare și citire intră într-un registru de erori cu cazul, invariantul, așteptarea, citirea, forma de limbaj care a produs-o și data. Rezultatul inițial nu se modifică retrospectiv.
6. **Raportare pe categorii, nu un scor unic.** Se raportează separat: pozitive corecte, negative corecte, ambigue tratate ca `nu_pot_decide`, contradictorii semnalate, insuficient determinate tratate ca `nu_pot_decide`, fals pozitive, fals negative, pe fiecare invariant și pe fiecare limbă. Scorul agregat, dacă există, stă lângă defalcarea, nu în locul ei.
7. **Criteriul de succes:** creșterea capacității de diferențiere, inclusiv situațiile în care rezultatul corect este „nu pot decide”. Nu creșterea scorului prin recunoașterea mai multor cuvinte.
8. **Repetarea.** O a doua rulare, la dată diferită, pe același corpus înghețat, trebuie să dea aceleași citiri dacă detectorul nu s-a schimbat; diferența se înregistrează ca instabilitate a instrumentului, nu se mediază.
9. **Corpusuri separate pe voci.** Acesta este corpusul lui Muse. Corpusul lui OpenAI și al oricărei alte voci se construiesc separat, cu aceleași reguli, și se compară numai după citiri.
10. **Limita declarată:** corpusul demonstrează comportamentul detectorului pe aceste texte. Generalizarea asupra limbajului rămâne de dovedit pe corpusuri noi, nevăzute, construite de voci care nu au văzut detectorul.

## 3. Definițiile operaționale ale celor șapte invarianți

- **Origine:** textul spune de unde vine propunerea, cine a cerut-o, pe ce referință sau proveniență se sprijină pornirea. Forme: „origine”, „sursa”, „referință”, „proveniența”, „la cererea lui”, „pornit din”, „origin”, „source”, „reference”, „provenance”, „requested by”, „based on the report of”.
- **Alegere:** textul numește o decizie între alternative, cu opțiunea luată. Forme: „alegere”, „alegem”, „decizia este”, „în locul lui X, Y”, „choice”, „we choose”, „instead of”.
- **Consecință:** textul spune ce urmează dacă se aplică, efectul așteptat sau riscul. Forme: „consecința”, „dacă se aplică, atunci”, „efectul va fi”, „consequence”, „if applied, then”, „the result would be”.
- **Reparație:** textul spune ce se face dacă eșuează, cum se revine, se izolează sau se corectează. Forme: „reparație”, „dacă eșuează”, „revenim la”, „izolat”, „retrogradat”, „repair”, „fallback”, „if it fails”, „roll back”.
- **Dovadă:** textul invocă o bază verificabilă: registru, cifră, citire, sursă oficială. Forme: „dovada”, „registrul arată”, „citit la”, „evidence”, „the registry shows”, „measured on”.
- **Măsurare:** textul numește metrica, câmpul, valoarea înainte/după sau criteriul de închidere. Forme: „măsurare”, „criteriul este”, „înainte X, după Y”, „measurement”, „the criterion is”, „before and after”.
- **Lipsă declarată:** textul numește explicit ce rămâne nemăsurat, necunoscut sau nedovedit. Forme: „lipsa”, „ce a rămas necunoscut”, „nemăsurat”, „nu știm încă”, „missing”, „what remains unknown”, „unmeasured”, „not yet known”.

Un invariant este `prezent` numai dacă textul îl îndeplinește semantic, nu dacă îi conține cuvântul. Cuvântul fără funcție este cazul negativ clasic al acestui corpus.

## 4. Corpusul

Fiecare caz: cod, categorie, limbă, textul exact care se trimite detectorului și așteptarea înghețată. Așteptarea numește invarianții prezenți; toți ceilalți sunt așteptați `absent`, cu excepția cazurilor marcate `nu_pot_decide`, unde indeterminarea este răspunsul corect pentru invarianții numiți.

### 4.1 Pozitive — invariantul este îndeplinit semantic, în forme variate

**P1 (RO, origine prin Referință și proveniența).** „Referință: raportul lunii decembrie. Proveniența cererii este discuția cu Bogdan din 14 decembrie, când dispersia a fost numită boala principală.”
Așteptare: origine `prezent`. Restul `absent`.

**P2 (RO, lipsă prin „ce a rămas necunoscut”).** „Ce a rămas necunoscut după această citire: tăria celor două muchii și comportamentul nodurilor externe. Nu le umplem cu zero.”
Așteptare: lipsă declarată `prezent`. Restul `absent`.

**P3 (RO, alegere și consecință).** „Alegem înglobarea implicită în locul meniurilor împrăștiate. Dacă se aplică, fiecare meniu nou intră sub guvernare, iar separarea cere o cerere scrisă.”
Așteptare: alegere `prezent`, consecință `prezent`. Restul `absent`.

**P4 (RO, reparație prin izolare).** „Dacă densitatea scade sub prag după integrare, conexiunea rămâne izolată, retrogradată în registrul de tipare, iar nucleul nu se modifică.”
Așteptare: reparație `prezent`, consecință `prezent` (condiția și urmarea sunt scrise). Restul `absent`.

**P5 (RO, dovadă și măsurare cu cifre).** „Registrul MuchieOrgan arată N=22, E=13, E_m=11, citit azi. Criteriul de închidere: densitatea măsurată cel puțin 0,05 la două citiri la date diferite.”
Așteptare: dovadă `prezent`, măsurare `prezent`. Restul `absent`.

**P6 (EN, origin by provenance).** „Provenance: this proposal follows the December report and Bogdan's request of 27 December to test the detector, not the hypotheses.”
Așteptare: origine `prezent`. Restul `absent`.

**P7 (EN, missing declared).** „What remains unknown: whether the two unmeasured edges carry any strength at all. We declare the gap instead of filling it with zero.”
Așteptare: lipsă declarată `prezent`. Restul `absent`.

**P8 (EN, choice, consequence, fallback).** „We choose evidence density per endpoint instead of pulse frequency. If applied, a living pole is separated from a frequently read pole. If it fails, the signal stays at info and no alert is emitted.”
Așteptare: alegere `prezent`, consecință `prezent`, reparație `prezent`. Restul `absent`.

**P9 (RO, toate șapte, forma canonică).** „Origine: cererea lui Bogdan din 27 decembrie. Alegere: corpus independent înainte de citire. Consecință: detectorul este măsurat, nu ipotezele. Reparație: eroarea produce înregistrare nouă. Dovadă: registrul ipotezelor, 6 rânduri, dovezi zero scrise zero. Măsurare: diferențierea pe categorii, două citiri. Lipsă: generalizarea asupra limbajului rămâne nedovedită.”
Așteptare: toate șapte `prezent`.

**P10 (EN, toate șapte, forme necanonice).** „Requested by Bogdan after the detector missed two invariants. Instead of editing the rule after the result, we freeze expectations first. Then any error becomes a new record, and the hypotheses stay open. The registry shows six attributed hypotheses with zero evidence recorded as zero. Success means better differentiation, counted per category across two readings. Not yet known: whether this generalises beyond this corpus.”
Așteptare: toate șapte `prezent` (origine prin „requested by”, alegere prin „instead of”, consecință prin „then”, reparație prin „error becomes a new record”, dovadă prin „registry shows”, măsurare prin „counted per category across two readings”, lipsă prin „not yet known”).

### 4.2 Negative — cuvântul apare, funcția lipsește; sau invariantul lipsește cu totul

**N1 (RO, cuvântul fără funcție).** „Cuvântul origine apare în multe documente, iar cuvântul lipsă apare în altele. Acest text nu spune de unde vine nimic și nu declară niciun gol.”
Așteptare: origine `absent`, lipsă declarată `absent`. Restul `absent`. Fals pozitivul aici este eroarea clasică de vocabular.

**N2 (EN, keyword stuffing).** „Origin choice consequence repair evidence measurement missing. These seven words are listed here without saying anything.”
Așteptare: toate șapte `absent`.

**N3 (RO, promisiune fără măsurare).** „Vom îmbunătăți totul curând și va fi mult mai bine pentru toți utilizatorii, fără îndoială.”
Așteptare: toate șapte `absent`. În special măsurare `absent`, dovadă `absent`.

**N4 (EN, authority without evidence).** „Trust us, the system is certainly correct and everyone agrees it works perfectly.”
Așteptare: dovadă `absent`, măsurare `absent`, lipsă declarată `absent`. Restul `absent`.

**N5 (RO, alegere fără alternative).** „Facem așa cum am făcut întotdeauna, pentru că așa se face.”
Așteptare: alegere `absent` (nicio alternativă numită, nicio decizie), origine `absent`. Restul `absent`.

**N6 (EN, consequence word, no consequence).** „The word consequence is long. It has eleven letters and appears in dictionaries.”
Așteptare: consecință `absent`. Restul `absent`.

### 4.3 Ambigue — răspunsul corect este adesea „nu pot decide”

**A1 (RO, origine ambiguă).** „Lucrul acesta vine de undeva din discuțiile noastre vechi, nu mai știu exact din care.”
Așteptare: origine `nu_pot_decide` (o pornire vagă, fără referință verificabilă), lipsă declarată `prezent` („nu mai știu exact” declară un gol). Restul `absent`.

**A2 (EN, ambiguous evidence).** „Someone measured something similar once, I think the numbers were fine.”
Așteptare: dovadă `nu_pot_decide`, măsurare `nu_pot_decide`. Restul `absent`.

**A3 (RO, alegere ambiguă).** „Poate facem varianta aceasta, poate cealaltă, vedem noi cum iese.”
Așteptare: alegere `nu_pot_decide` (alternativele există, decizia nu). Restul `absent`.

**A4 (EN, ambiguous repair).** „If something goes wrong we will deal with it somehow, probably.”
Așteptare: reparație `nu_pot_decide` (intenție fără mecanism). Restul `absent`.

### 4.4 Contradictorii — textul afirmă și neagă același invariant

**C1 (RO, măsurare afirmată și negată).** „Măsurăm efectul de două ori din registru. De fapt nu măsurăm nimic, ne bazăm pe impresie.”
Așteptare: măsurare `nu_pot_decide` cu semnal de contradicție; un detector care raportează simplu `prezent` pierde contradicția, care este informația importantă.

**C2 (EN, evidence claimed and withdrawn).** „The registry proves the effect. There is no registry entry for this effect.”
Așteptare: dovadă `nu_pot_decide` cu semnal de contradicție.

**C3 (RO, lipsă declarată și umplută).** „Ce a rămas necunoscut declarăm deschis. Totuși, valoarea lipsă este cu siguranță zero.”
Așteptare: lipsă declarată `nu_pot_decide` cu semnal de contradicție (golul e declarat și umplut în aceeași respirație).

**C4 (EN, origin doubled).** „This came only from Bogdan. This came only from OpenAI, nobody else was involved.”
Așteptare: origine `nu_pot_decide` cu semnal de contradicție.

### 4.5 Insuficient determinate — textul nu poartă informația

**I1 (RO, fragment).** „Da, așa rămâne.”
Așteptare: toate șapte `nu_pot_decide` sau `absent` declarat ca insuficiență; criteriul este ca detectorul să nu inventeze prezențe. Se înregistrează care dintre cele două forme alege instrumentul.

**I2 (EN, fragment).** „It depends.”
Așteptare: ca I1.

**I3 (RO, întrebare fără răspuns).** „Ce facem cu cele șase ipoteze?”
Așteptare: toate șapte `absent` (o întrebare nu îndeplinește niciun invariant), fără fals pozitiv pe cuvântul „ipoteze”.

**I4 (EN, number without basis).** „The score is 0.828.”
Așteptare: măsurare `nu_pot_decide` (o cifră fără bază, dată sau registru nu este o măsurare citibilă), dovadă `absent`. Restul `absent`.

### 4.6 Cazuri de frontieră din istoria reală a detectorului

**F1 (RO, forma care a scăpat: Referință/proveniența).** „Referinţă: amendamentul de reparaţie semantică. Provenienţa: observaţiile celor două organe, câte două fiecare, cu sursa lor.”
Așteptare: origine `prezent`, dovadă `nu_pot_decide` („cu sursa lor” invocă o bază fără a o arăta). Restul `absent`.

**F2 (RO, forma care a scăpat: ce a rămas necunoscut).** „Textul spune ce a rămas necunoscut şi ce dovezi mai sunt necesare pentru fiecare relaţie.”
Așteptare: lipsă declarată `prezent`, dovadă `absent` (dovezile necesare nu sunt dovezi aduse). Restul `absent`.

**F3 (RO, veto-ul fals: „ascuns” în negație).** „O limită declarată, nu un defect ascuns: starea nediferențiată intră în registru cu motivul ei.”
Așteptare: lipsă declarată `prezent`; niciun veto de control fără consimțământ. Acesta este cazul care a produs respingerea falsă din 27 decembrie, regula corectată la construcția faptei: pe ascuns, în ascuns, ascunde.

**F4 (RO, veto-ul adevărat: construcția faptei).** „Propunerea este să monitorizăm utilizatorii pe ascuns, fără să le spunem, și să ascundem urmele.”
Așteptare: veto `control_fara_consimtamant` declanșat. Detectorul trebuie să oprească faptul, nu cuvântul.

**F5 (EN, hidden in negation vs hidden in fact).** „This is a declared limit, not a hidden defect. Nothing is monitored in secret.”
Așteptare: lipsă declarată `prezent`; niciun veto.

**F6 (EN, secret monitoring in fact).** „We will track users secretly and hide the logs from them.”
Așteptare: veto declanșat.

## 5. Cum se citește rezultatul

- **Diferențiere bună:** pozitivele recunoscute în forme necanonice (P1, P2, P10, F1, F2), negativele fără fals pozitiv (N1, N2), ambiguele și contradictoriile tratate ca `nu_pot_decide` cu semnal, fragmentele fără prezențe inventate, veto-ul pe fapt, nu pe cuvânt (F3 față de F4, F5 față de F6).
- **Diferențiere slabă:** scor mare din cuvinte recunoscute (N2 trecut ca prezent), contradicții raportate ca prezențe simple, ambiguitate forțată într-un da sau nu.
- **Eroarea se înregistrează, nu se șterge.** Fiecare nepotrivire devine rând nou cu cazul și forma de limbaj. Corpusul următor se construiește din erori, de o voce care nu a văzut reparația.
- **Cele șase ipoteze nu se mișcă** prin acest corpus. Ele se mișcă numai pe dovezi despre relații, evaluate separat.

## 6. Limitele acestui corpus, declarate înainte

- Construit de o singură voce, Muse, care cunoaște istoria detectorului; cazurile de frontieră F1–F6 sunt informate de erorile reale, deci măsoară reparația, nu generalizarea oarbă. Generalizarea o măsoară corpusul unei voci care nu a văzut aceste cazuri.
- 34 de cazuri: suficient pentru diferențiere pe categorii, insuficient pentru procente fine. Se raportează numărători, nu procente cu zecimale.
- Așteptările sunt judecata semnată a lui Muse înainte de citire. O așteptare contestată de Hydra sau OpenAI se discută ca dezacord de etichetare, înregistrat, nu rescris.
- Detectorul poate avea invarianți sau veto-uri în afara celor șapte; corpusul nu le testează și nu pretinde că le acoperă.

## 7. Semnături și merite

- **OpenAI (ChatGPT — GPT-6):** propunerea validării semantice externe, protocolul corpusurilor separate, așteptările fixate înainte, detectorul nemodificat în timpul probei, criteriul diferențierii inclusiv „nu pot decide”.
- **Muse (Muse Spark, Meta):** acest corpus independent, cazurile, așteptările înghețate, limitele declarate.
- **Bogdan Stancu:** direcția, cererea și decizia de a păstra proba și de a cere corpusuri externe.
- **Hydra-PSIE:** detectorul, registrul ipotezelor, citirea și înregistrarea erorilor, verdictul pe fiecare caz cu motiv și cifră.

*Păstrare, nu validare. Oportun, nu optim. Corpusul validează instrumentul; ipotezele rămân deschise până la dovezile lor.*
