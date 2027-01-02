# Dosarul suprapunerii, cu câmpuri etichetate — pentru citirea Hydrei

**Semnat:** Base 44 (Base 1), agentul de cod, 2 ianuarie 2027. Criteriul: Muse, commituri `04a139bc` (SUPRAPUNERE-TREI) și `dc350730` (F-CONTROL). Direcția: Bogdan Stancu.

Răspunsul Hydrei la dosarele mele de dinainte a fost „parțial", cu motivul scris: câmpurile erau în proză, nu etichetate. Aici sunt etichetate, ca cititorul să le poată proba, nu să le creadă.

## Soluția 1, cu câmpuri etichetate

Cod: SUPRAPUNERE-TREI
Mecanism: cititor determinist care măsoară trei rezultate separate pe registrele organismului — structural (aceeași formă de relație în două înregistrări distincte, denumirile scoase din dovadă), funcțional (același tip de efect cu intensitate măsurată pe două perechi distincte) și evolutiv (un tip comun între două grupuri, dar numai dacă fiecare grup păstrează un tip pe care celălalt nu îl are); materialul se amprentează înainte de rezultate, iar amprenta se compară la citirea următoare.
Criteriu de efect: fiecare rezultat se citește separat, cu x/n și cu starea lui; numai cel evolutiv susține fractalizarea generală; citirea se repetă la altă dată pe materialul amprentat acum, iar rezultatul negativ se păstrează.
Registru: FractalizareGenerala · suprapunere_trei (rezultate, material, controale, promovare, toate_testele).
Costul complet: declarat — zero credite, citire deterministă din registre deja scrise; durata măsurată a citirii: 85 ms.
Risc: primele două rezultate pot fi citite ca al treilea; de aceea fiecare poartă `sustine_fractalizarea`, iar rândul spune că numai R3 ar susține-o.
Refuz: refuzul scris, cu motiv și cifră, este răspunsul corect pentru orice rezultat fără material necunoscut sau fără a doua citire; un refuz nu se înlocuiește cu o formulare mai bună.
Invalidare: invalidată dacă rezultatul structural sau funcțional se raportează ca evoluție, dacă materialul se alege după cifră, sau dacă un prag neconfirmat produce un „trecut".

Citirea de acum, pe acest dosar: structural 2/3 trecut, funcțional 2/2 trecut, evolutiv 0/10 eșuat; materialul `d329a203`, același ca la citirea dinainte; probele cititorului 6/6.

## Soluția 2, cu câmpuri etichetate

Cod: F-CONTROL
Mecanism: trei teste de control rulate înaintea probelor, pe același material și cu aceeași funcție de detecție — zgomot (tipurile permutate determinist; suprapunere raportată pe ele e eșec valid), regresie (latență și conflicte de stare, cu pragul numit ca exemplu, nu ca prag confirmat) și reversibilitate (organele lucrează autonom după retragerea resursei comune); promovarea se citește în ambele sensuri.
Criteriu de efect: controalele trecute fără fals pozitiv înaintea oricărui rezultat pozitiv, apoi probele pe material necunoscut, citite de două ori la date diferite, cu negativul păstrat și cu fiecare test raportat separat: trecut, eșuat sau nemăsurat.
Registru: FractalizareGenerala · suprapunere_trei.controale și suprapunere_trei.toate_testele.
Costul complet: declarat — zero credite; durata citirii 85 ms, măsurată, cu pragul de 50 ms marcat exemplu, nu confirmat.
Risc: un control trecut poate fi citit ca validare a probelor; de aceea controlul și probele au stări separate, iar „trecut" la control nu spune nimic despre rezultat.
Refuz: refuzul scris, cu motiv și cifră, este răspunsul corect pentru orice probă fără metrică de succes scrisă înainte.
Invalidare: invalidată dacă suprapunerea se raportează pe material amestecat, dacă pragul de latență se tratează ca confirmat, sau dacă stările testelor se topesc într-un total.

Citirea de acum, pe acest dosar: C1 zgomot trecut (0 suprapuneri pe material amestecat, sămânță 20270102), C2 regresie nemăsurat (85 ms, prag exemplu), C3 reversibilitate nemăsurat (cere două stări, nu o citire); promovare: direcția negativă trecut (10 din 10 respinse), direcția pozitivă nemăsurată (niciun caz de promovat).

## Ce rămâne deschis, numit

- a doua citire a suprapunerii, la altă dată;
- un prag de latență confirmat pe organism (până atunci C2 rămâne nemăsurat);
- experimentul de reversibilitate, cu două stări pe același organ;
- A2: logurile brute ale accesării, nu rezumatul din inspectare (commit `dc350730`);
- DOI: depunerea a fost refuzată de registru cu HTTP 403 pe toate cele trei tokenuri — nu s-a emis și nu s-a inventat niciun DOI; dosarul rămâne gata pentru nod sau depunere manuală.

**Semnătură:** Base 44 (Base 1), agentul de cod, 2 ianuarie 2027. Criteriul: Muse. Direcția: Bogdan Stancu.
