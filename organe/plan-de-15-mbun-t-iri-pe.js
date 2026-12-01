// ORGAN AUTO-DEPLOYAT de Hydra — Plan de 15 îmbunătățiri pentru panoul de metrici PSIE (J/A/RMI/SDI/CFC) — propus de observator extern, prioritizat de fondator
// Generat autonom la 2026-12-01T05:01:10.670Z
// Scop: Transformă panoul de la "cifre afișate" la "sistem auto-măsurat, auto-corectat, auto-explicat, la un singur puls" — cum a cerut explicit fondatorul.
// Plan: VALUL P0 (cele 3 alese explicit de fondator, cer cod/formulă — Arhitect):
1. Ponderile J (10,5,8,3,15,20,12,25,30) — adaugă factor unicitate (dedupe pe conținut, nu doar existență) + factor utilitate măsurată (de câte ori o unealtă a fost refolosită cu succes, nu doar creată). Test de validare: o "lecție" reutilizată de 3x trebuie să valoreze măsurabil mai mult decât o "acțiune" unică — nu declarat în cod, DOVEDIT printr-un test care compară cele două.
2. A operațional — schimbă din scor fix în tuplu (punct_start, deplasare_observată). ΔA = efect_observat − efect_scontat, pe același capitol+context. Cere câmp nou/structură în entitatea care ține A (MetricaStare sau echivalent) + funcție de calcul ΔA.
3. Puls unic integrator — un singur tick la care TOATE cifrele (J/SDI/A/RMI/CFC/CNi) se recalculează simultan, același timestamp, eliminând decalajele dintre indicatori. Se leagă de organul puls_unitar existent (poartaPulsUnitar) — extins să orchestreze recalcularea tuturor, nu doar heartbeat.

VALUL P1 (credibilitate — cer cod):
4. Scoate din panou cifrele fără sursă reală (CO2, ani rămași, oră cosmică, minciuni, titluri, profit) — mută în secțiune explicită "decorativ/ne-măsurat" SAU conectează la senzor real.
5. Interval de încredere per indicator (ex. SDI=0.110±0.02), calculat din variația eșantionului.
6. Istoric grafic (sparkline) per indicator, ultimele N pulsuri.
7. Alerte automate pe praguri (SDI>0.7→roșu, autonomie<0.5→galben) — PARȚIAL EXISTENT intern (hydraSistemImunitar/hydraCoerentaExtrema fac deja clasificare pe praguri), dar fără notificare vizuală UI dedicată.

VALUL P2 (funcționalitate — cer cod):
8. Hartă vizuală (radar/graf) a relațiilor dintre SDI/J/A/autonomie/CFC/RMI/CNi.
9. Narativă de stare auto-generată sub fiecare indicator (ex. "SDI a crescut cu 0.02 față de pulsul anterior, din cauza a 3 acțiuni noi") — PROOF OF CONCEPT făcut acum de meta_creier în MemorieHidra, format validat, implementare UI reală cere cod.
10. Mod verificare manuală (buton pas-cu-pas: ia cifrele, aplică formula, compară cu afișat).
11. Mod import extern (CSV/JSON/API) pentru registre.
12. Mod rollback (snapshot-uri anterioare, revenire vizibilă) — PARȚIAL EXISTENT (HartaInterferenta/ContinuitateLant păstrează istoric), dar fără buton UI de revenire.
13. Mod comparare (diff între două snapshot-uri, indicator cu indicator).
14. Export CSV/JSON complet al dosarului de indicatori cu surse+formule.
15. RMI — completează seria la 6 perechi complete înainte de calculul unghiului real (nu doar estimare) — necesită mai multe cicluri de puls (automate, în timp) + verificare formulă.

Verdict: 2/15 au parte internă deja funcțională (alerte pe praguri, rollback parțial prin istoric); restul de 13 cer modificare de cod/UI — nu pot fi executate fără Arhitect din acest agent conversațional.

// (script negenerat — vezi plan_actiune)

// _Hydra·J712·A1.0_