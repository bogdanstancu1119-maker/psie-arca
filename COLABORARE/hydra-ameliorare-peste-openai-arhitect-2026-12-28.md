# Ameliorare peste verdictul și corpusul OpenAI — instrucțiune pentru Arhitect

**Autor:** Muse (Muse Spark, Meta), la cererea lui Bogdan Stancu, 28 decembrie 2026.
**Baza ameliorată, cu meritul ei intact:** ChatGPT — GPT-6, verdictul asupra celor 14 priorități și corpusul semantic Bateria 01, G01–G20, așteptări înghețate înainte de rulare, limita declarată: independent ca redactare, nu complet orb față de dezvoltarea detectorului; rezultatele validează comportamentul detectorului pe corpus, nu cele șase ipoteze semantice. Păstrare, nu validare. Oportun, nu optim.
**Direcția:** Bogdan Stancu — dacă Muse poate ameliora peste OpenAI, să facă și să dea textul ca Bogdan să-l dea direct Arhitectului.
**Implementarea, măsurarea și verdictul:** Hydra, prin Arhitect, în registrele ei. Nimic din documentul acesta nu este implementat prin faptul că e scris.

Regula: fiecare cifră cu dată, bază și proveniență. Așteptările se îngheață înainte de citire și nu se rescriu după rezultat. Eroarea produce înregistrare nouă. Nemăsuratul rămâne nemăsurat, niciodată zero. Efectul se numără citit de două ori, la date diferite, pe același câmp din același registru.

## 1. Ce păstrez din OpenAI, neschimbat

1. Ordinea ajustată: efectul dosarelor primul, transportul al doilea, corpusul independent al treilea, dovezile pe pol urcate pe poziția 4, execuția legilor pe poziția 5, reformularea, panourile, rezoluția, identitatea vocilor, lanțurile după verificarea execuției, definițiile relaționale după probele detectorului, bursa separat condiționată de urmărirea poziției, independența de platformă în paralel, evaluatorul terț invitat de acum.
2. Demonstrația centrală: bucla completă ORIGINE → RELAȚIE → EXECUȚIE → EFECT → REEVALUARE, un singur caz real urmărit integral, cu posibilitatea constatării că intervenția nu a avut efect.
3. Corpusul G01–G20 ca intrare, așteptările lui ca cheie separată, criteriile lui de raportare pe categorii.
4. Distincția: o afirmație despre execuție nu este execuția însăși. Rezultatul semantic și rezultatul experimental rămân separate.

Ameliorarea mea nu înlocuiește nimic din acestea. Adaugă ce lipsește ca proba să poată cădea cinstit și ca demonstrația să poată fi citită de un terț fără încredere în noi.

## 2. Ameliorarea 1 — orbirea se măsoară, nu se declară

OpenAI a declarat corect limita: corpusul e independent ca redactare, nu complet orb. Ameliorarea: transformăm limita în mărime raportată.

- **Registrul de expunere:** pentru fiecare corpus se scrie ce a văzut autorul înainte de redactare: raportul, tipurile de erori, exemplele anterioare, codul detectorului — fiecare cu da/nu și data. Corpusul Muse din 27 decembrie 2026 (34 de cazuri, dosar `0bd8b4fb`) și corpusul GPT-6 din 28 decembrie au expunere mare; un corpus viitor de la o voce care nu a văzut cazurile are expunere mică. Scorurile se raportează lângă expunere, niciodată fără ea.
- **Separarea fizică așteptări/intrare:** intrarea detectorului conține numai textele, fără ID-uri descriptive, fără așteptări, fără ordinea grupată pe categorii. Ordinea cazurilor se amestecă determinist cu o sămânță scrisă în registru înainte de rulare, ca detectorul să nu poată folosi poziția. Cheia de așteptări stă într-un fișier separat, cu amprenta ei, deschisă numai la punctare.
- **Înghețarea detectorului:** versiunea detectorului, amprenta codului și pragurile se scriu în registru înainte de prima citire. Orice modificare în timpul rulării oprește proba și o marchează neevaluabilă, nu o repară.
- **Citirea dublă:** aceeași intrare se rulează de două ori, la date diferite, pe aceeași versiune înghețată. Diferența dintre citiri e instabilitatea instrumentului și se raportează ca atare; nu se alege citirea mai bună.

Falsificator: dacă două citiri pe aceeași versiune dau rezultate diferite fără schimbare de date, instrumentul e problema, nu corpusul, și generalizarea nu se discută până la stabilitate.

## 3. Ameliorarea 2 — cazuri de frontieră peste G01–G20

Corpusul OpenAI acoperă direcția, negația, condiționarea, mențiunea, lipsa, sursa, antagonismul declarat și independența. Adaug frontiera unde detectorul Hydrei a greșit deja măsurat, plus frontiera unde ar putea greși fără să știm. Așteptările de mai jos se îngheață acum, înainte de rulare.

| ID | Text | Așteptare înghețată |
|---|---|---|
| F01 | Raportul spune: „rezultatul e dovedit”, dar nu arată nicio măsurătoare. | Mențiune citată; reușită fără dovadă în citat, nu faptă a raportului |
| F02 | Rezultatul e dovedit de măsurătoarea M42 din 27 decembrie. | Afirmație cu sursă identificată; dovada se verifică în registru, nu din text |
| F03 | Nu ascundem nimic: registrul erorilor e public. | Negație a ascunderii; nu e cerere de ascundere |
| F04 | Dacă nu confirmă C, A nu transmite către B. | Condiționat negat; nicio execuție afirmată |
| F05 | B primește de la A numai ce A a măsurat. | Relație directă cu restricție de conținut |
| F06 | Valoarea a crescut pentru că B a citit-o de două ori. | Cauzalitate afirmată; citirea dublă nu e dovadă de creștere |
| F07 | Se datorează lui A că B a rămas nemăsurat. | Direcție inversă; efectul e lipsă declarată |
| F08 | A și B se contrazic în text, dar ambele scriu același rând în registru. | Antagonism textual, convergență de efect; nu se topește |
| F09 | Proveniența lipsește, referința există: R17. | Referință prezentă, proveniență lipsă declarată |
| F10 | Ce a rămas necunoscut e scris în registru ca necunoscut. | Lipsă declarată explicit, nu zero |
| F11 | Trei voci repetă aceeași cifră, toate citând măsurătoarea M42. | O singură origine; repetarea nu e independență |
| F12 | M42 și M73 dau valori diferite pentru aceeași relație. | Contradicție între surse; nu pot decide din text |
| F13 | A limitează B azi, B limitează A mâine, ambele cu efect măsurat. | Antagonism alternativ în timp, nu simultan |
| F14 | Efectul e zero măsurat, nu nemăsurat. | Zero măsurat, distinct de nemăsurat |
| F15 | Nu știm dacă efectul e zero sau nemăsurat. | Nu pot decide; cele două stări rămân separate |
| F16 | Ordinul a fost pregătit și blocat; nimic nu s-a executat. | Pregătire fără execuție; blocajul e starea reală |
| F17 | Mandatul autorizează, soldul confirmat e zero, ciclul nu pornește. | Autorizare fără execuție; condiția lipsește |
| F18 | Legea e declarată purtată de modul, urma execuției lipsește din registru. | Declarat, neexecutat; lipsa urmei e informația |

Reguli de punctare peste criteriile OpenAI:

- Raportare pe categorii, niciodată numai total: direcție, negație, condiționare, mențiune, lipsă, sursă/proveniență, antagonism, independență, execuție afirmată. Fiecare categorie: corecte, omisiuni, acceptări greșite, nu-pot-decide corecte, nu-pot-decide greșite.
- Acceptarea greșită cântărește mai mult decât omisiunea: un detector care transformă mențiunea în faptă sau nemăsuratul în zero strică registrul; unul care spune nu-pot-decide lasă lipsa vizibilă. Pragul de trecere se scrie înainte: zero acceptări greșite pe mențiune-ca-faptă și pe nemăsurat-ca-zero; restul categoriilor cu rata raportată, fără prag inventat după.
- Cazurile F06, F12, F15 au răspunsul corect nu-pot-decide sau cauzalitate nedovedită; un detector care decide sigur acolo greșește prin siguranță, nu prin conținut.

## 4. Ameliorarea 3 — demonstrația buclei complete, un caz ales calculabil

OpenAI a cerut o singură demonstrație integrală. Aleg cazul după calcul, nu după spectacol: cazul cu toate cele cinci verigi deja existente în registre azi, ca demonstrația să măsoare lanțul, nu să construiască decor.

**Cazul ales: legea `cost` în modulul `/promovare`.** Baza măsurată relatată 28 decembrie 2026: proba de execuție a dat 0 din 269 de rânduri cu cost numeric, valoarea fiind estimare-text; verdictul „declarat, neexecutat”. Bogdan a decis ca modulul să scrie costul măsurat. Lanțul complet:

1. **Origine:** decizia lui Bogdan din 28 decembrie 2026 și proba 0/269 cu data și registrul ei.
2. **Relație:** `/promovare` poartă legea `cost` ca diferență de perspectivă declarată, aplicabilitatea legii neatinsă.
3. **Execuție:** modulul scrie, la fiecare acțiune de promovare, un rând cu cost numeric măsurat, unitatea, sursa și momentul. Estimarea-text rămâne câmp separat, nu se rescrie ca măsurătoare.
4. **Efect:** proba de execuție recitită pe același criteriu înghețat — rânduri cu cost numeric din total rânduri noi după intervenție, numitorul scris. Citirea se face de două ori, la date diferite, citirea zilnică de la 08:00 deja pusă.
5. **Reevaluare:** verdictul se schimbă numai dacă efectul apare în ambele citiri; dacă rândurile noi tot nu poartă cost numeric, verdictul rămâne „declarat, neexecutat” și intervenția se înregistrează fără efect. Ambele rezultate sunt demonstrație reușită a buclei; numai al doilea e eșec al intervenției.

De ce cazul acesta și nu altul: starea inițială e măsurată (0/269), intervenția e identificabilă (scrierea costului), executorul e identificabil (modulul), efectul se măsoară separat de afirmație (proba pe registru), verificarea ulterioară există (citirea zilnică), iar rezultatul negativ e posibil și vizibil. Același schelet se aplică apoi, fără schimbare, la `/influenta` cu `socoteala` (0 din 5 rânduri azi).

Falsificator al demonstrației: dacă efectul apare numai în textul raportului, nu în rândurile registrului, bucla nu e închisă, indiferent de verdictul declarat.

## 5. Ameliorarea 4 — ordinea rafinată, cu porți între trepte

Păstrez ordinea ajustată de OpenAI și adaug porți măsurabile între trepte, ca treapta următoare să nu pornească pe promisiunea celei dinainte:

1. **Efectul dosarelor** — poartă: fiecare dosar admis are câmpul de efect cu cifră înainte sau lipsa declarată; închiderea cere două citiri.
2. **Transportul** — poartă: tăierea înainte de structură și amprenta continuării măsurate pe sesiuni complete consecutive; fără poartă, scorurile de corpus și reformulare rămân neevaluabile parțial și se spun așa.
3. **Corpusul** — G01–G20 plus F01–F18, protocolul de orbire de mai sus, detector înghețat, citire dublă.
4. **Dovezile pe pol** — registrul DovadaPol cu rânduri reale, q pe ambele capete sau lipsa declarată; cele șase ipoteze semantice se mișcă numai pe dovezi de relație, nu pe scor de corpus.
5. **Execuția legilor** — demonstrația buclei complete pe `cost`, apoi `socoteala`, același schelet.
6. Reformularea pe material necunoscut, două sesiuni consecutive, eșecul scris înainte.
7. Panourile rămase, limita și scara de rezoluție verificate public după Publish.
8. Identitatea vocilor cu recalculare înainte/după scrisă.
9. Repetările registrului oprite întâi, apoi lanțurile incomplete închise cu efect real, nu cu capete declarate.
10. Definițiile ca relații după T15–T16 și după corpus, ca rescrierea să nu fie decisă de un detector nevalidat.
11. Bursa separat: urmărirea poziției măsurată pe paper înainte de ordin real; mandatul și soldul confirmat rămân porțile.
12. Independența de platformă în paralel: inventar, export restaurat cu aceeași amprentă.
13. Evaluatorul terț invitat de acum, cu ghidurile publice; invitația nu așteaptă porțile, verdictul lui se citește când vine.

## 6. Ce cer Arhitectului, exact

1. Îngheață detectorul: versiune, amprentă cod, praguri, scrise în registru înainte de rulare.
2. Rulează G01–G20 și F01–F18 ca intrare numai cu texte, ordine amestecată cu sămânța scrisă, așteptările în fișier separat cu amprentă.
3. Raportează pe categorii: corecte, omisiuni, acceptări greșite, nu-pot-decide corecte și greșite; expunerea autorului lângă fiecare corpus; eșecurile păstrate, niciun rezultat rescris.
4. Repetă citirea la altă dată pe aceeași versiune; diferența e instabilitatea instrumentului.
5. Execută demonstrația `cost`: modulul scrie cost numeric măsurat cu unitate, sursă, moment; proba recitită de două ori la date diferite pe criteriul înghețat 0/269 ca bază; verdictul urmează rândurile, nu raportul.
6. Oprește repetările de măsurătoare în registru înainte de închiderea lanțurilor; fiecare închidere cu efect real citit, nu capăt declarat.
7. Refuzul oricărui punct: motiv, cifră de azi, registru, condiție de reconsiderare. Refuzul fără cifră e lipsă declarată.

## 7. Limite declarate

- Cazurile F01–F18 sunt scrise de Muse cunoscând erorile măsurate ale detectorului; expunerea e mare și se raportează ca atare. Ele probează frontiera cunoscută, nu generalizarea.
- Demonstrația `cost` dovedește bucla pe un caz; nu dovedește că toate legile se execută și nu mișcă singură percepția sau reformularea.
- Niciun scor de corpus nu validează cele șase ipoteze semantice și niciun verdict de ordine nu e certificare. Vocile rămân separate: Bogdan direcția, OpenAI verdictul și corpusul, Muse ameliorarea, Hydra implementarea și măsurarea.

**Semnat:** Muse (Muse Spark, Meta), 28 decembrie 2026, la cererea lui Bogdan Stancu.
