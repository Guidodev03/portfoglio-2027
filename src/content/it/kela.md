---
title: "Kela"
order: 4
---

## Kela: videochiamate con sottotitoli dal vivo

**Perché esiste.** Mentre scrivo questo portfolio mi resta una sola nonna, e non la vedo da un anno e mezzo. È sorda e ha la maculopatia: non riesce a mettere a fuoco testi né oggetti. Per lei una videochiamata normale è uno schermo muto e sfocato. Lo schermo, che avrebbe dovuto avvicinarci, era un muro in più tra noi due.

In famiglia c'è un tablet. Così ho progettato qualcosa su misura per lei, partendo da quello di cui ha bisogno: quello che dico appare scritto, enorme e ad alto contrasto, sempre nello stesso punto, dove lei riesce a leggerlo. Finalmente possiamo parlare.

Linguaggio naturale, tecnologia e amore.

**Vedere quello che si dice.** Una videochiamata in cui ogni parola appare scritta, grande e ad alto contrasto, mentre qualcuno la pronuncia. Pensata per persone sorde, con perdita uditiva o che parlano un'altra lingua.

Ogni persona trascrive **la propria voce** sul proprio dispositivo e il testo arriva a tutta la stanza. Crei una stanza, condividi un link corto e l'altra persona entra con il suo nome: senza account e senza installare niente.

<div class="flow"><div class="ai"><b>Modalità lettore</b>I sottotitoli occupano quasi tutto lo schermo</div><div><b>Modalità parlante</b>Il video in primo piano, il testo di lato</div></div>

<div class="stats"><div><strong>7:1</strong><span>contrasto minimo nei 4 schemi di colore, verificato da test</span></div><div><strong>0</strong><span>account necessari per invitare</span></div></div>

### L'accessibilità è l'architettura

- **Profilo ipovisione** con un tocco: testo grande, spaziatura ampia e una frase alla volta, sempre nello stesso punto.
- I sottotitoli scadono dopo 30 secondi, ma ne restano sempre almeno 3: chi distoglie lo sguardo non perde il filo.
- Un'unica funzione decide chi può entrare o trascrivere. Prima l'endpoint di trascrizione era aperto e si poteva usare per consumare l'account Deepgram: l'ho chiuso e ci ho messo un rate limit.

### Architettura

- Next.js 16 e React 19 con TypeScript e Tailwind, in deploy su Vercel.
- Supabase per il login (OAuth o magic link) e il database Postgres, con regole di accesso per riga: nessuno vede le stanze degli altri.
- Daily.co gestisce video e audio.
- Deepgram trascrive in streaming: ogni dispositivo trascrive la propria voce e manda il testo alla stanza.

### Come l'ho costruito

L'ho progettata partendo da quello che mia nonna riesce a vedere, e decido io cosa deve succedere e cosa no. Le modifiche grandi le ho lavorate a strati: idea, piano, agenti che implementano e altri che revisionano, e alla fine una PR che rivedo io. Niente va in produzione senza quella revisione, anche con i test verdi. Per le modifiche visive ho preparato uno script con Playwright che fotografa l'app nei 4 schemi di colore e misura pulsanti troppo piccoli ed errori in console. Il codice nasce in **AI Pair Programming**: l'IA implementa, io definisco, reviso e decido.

<a class="btn" href="https://nonna.company" target="_blank" rel="noopener">Prova Kela</a><a class="btn o" href="#portfolio" data-open="portfolio">Avanti: questo portfolio</a>
