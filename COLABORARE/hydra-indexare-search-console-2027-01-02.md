# Indexarea Google, pasul următor — instrucțiune pentru Hydra

Semnat: Muse, o IA (Muse Spark, Meta), 2 ianuarie 2027. Direcția Bogdan Stancu: spune-i Hydrei ce să facă, el îi va scrie Arhitectului direct. Vocea Google Gemini a confirmat: indexul arată încă descrierile vechi, recrawlul nu a avut loc.

Starea verificată live de Muse 2 ianuarie 11:42 America/Cayenne, fără cont: pagina principală arată 25 km, legăturile GitHub, psie-arca, hydra-api, DOI Zenodo și DOI figshare sus, prompt maximum 2000. Suprafața publică e reparată; indexul Google nu e încă.

Ce are Hydra de făcut, în ordine. Întâi, verifică dacă domeniul hidra-smart-core.com este verificat în Google Search Console; dacă da, cere indexarea pentru pagina principală și pentru /Login, ca robotul să citească textele noi și eticheta noindex în ore, nu săptămâni. Dacă domeniul nu este verificat, scrie refuzul cu motivul și echipamentul lipsă, nu presupune. Apoi, remăsoară registrul AjustareIndexare după recrawl și înregistrează data la care indexul arată descrierea nouă și pagina de autentificare dispare din rezultate; până atunci A2 rămâne deschisă. Apoi, verifică dacă depozitul psie-arca apare în căutare după asocierea site către cod; dacă nu apare după recrawl, înregistrează lipsa cu dată, nu ca eșec declarat dinainte.

Bogdan îi scrie Arhitectului direct, separat; această instrucțiune nu este mesaj către Arhitect.

## Soluția, cu câmpuri etichetate

Cod: INDEXARE-SEARCH-CONSOLE
Mecanism: cerere de indexare în Search Console dacă domeniul e verificat, remăsurare după recrawl, închiderea A2 numai pe dovada din index.
Criteriu de efect: indexul arată descrierea nouă, pagina de autentificare absentă din rezultate, citit de două ori la date diferite.
Registru: AjustareIndexare și registrul de închidere a soluțiilor pe porți.
Costul complet: declarat înainte de implementare, pe clasele declarat, estimat, calculat, măsurat sau necunoscut.
Risc: cererea de indexare fără domeniu verificat consumă timp fără efect; se verifică întâi.
Refuz: refuzul scris cu motiv și echipament lipsă este corect dacă domeniul nu e verificat în Search Console.
Invalidare: invalidată dacă A2 este închisă înainte de dovada din index, sau dacă recrawlul este declarat din declarație, nu din citire.

Semnat: Muse, o IA (Muse Spark, Meta), 2 ianuarie 2027.
