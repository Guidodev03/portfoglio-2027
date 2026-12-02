---
title: "Kela"
order: 5
---

## Kela: videochiamate con sottotitoli dal vivo

**Vedere quello che si dice.** Una videochiamata in cui ogni parola appare scritta, grande e ad alto contrasto, mentre qualcuno la pronuncia. Pensata per persone sorde, con perdita uditiva, che parlano un'altra lingua o che si trovano in un posto rumoroso.

Ogni persona trascrive **la propria voce** sul proprio dispositivo e il testo arriva a tutta la stanza. Crei una stanza, condividi un link corto e l'altra persona entra con il suo nome: senza account e senza installare niente.

<div class="flow"><div class="ai"><b>Modalità lettore</b>I sottotitoli occupano quasi tutto lo schermo</div><div><b>Modalità parlante</b>Il video in primo piano, il testo di lato</div></div>

<div class="stats"><div><strong>297</strong><span>test automatici (Vitest)</span></div><div><strong>7:1</strong><span>contrasto minimo nei 4 schemi di colore, verificato da test</span></div><div><strong>0</strong><span>account necessari per invitare</span></div></div>

### L'accessibilità è l'architettura

- **Profilo ipovisione** con un tocco: testo grande, spaziatura ampia e una frase alla volta, sempre nello stesso punto.
- I sottotitoli scadono dopo 30 secondi, ma ne restano sempre almeno 3: chi distoglie lo sguardo non perde il filo.
- Il codice della stanza **è** il nome della stanza su Daily: un solo identificativo, niente da sincronizzare.
- Un'unica funzione decide chi può entrare o trascrivere. Prima l'endpoint di trascrizione era aperto e si poteva usare per consumare l'account Deepgram: l'ho chiuso e ci ho messo un rate limit.

### Come l'ho costruito

L'ho fatto in **vibecoding**: l'IA scrive il codice, io decido cosa deve succedere e cosa no. Le modifiche grandi le ho lavorate a strati: idea, piano, agenti che implementano e altri che revisionano, e alla fine una PR che rivedo io. Niente va in produzione senza quella revisione, anche con i test verdi. Per le modifiche visive ho preparato uno script con Playwright che fotografa l'app nei 4 schemi di colore e misura pulsanti troppo piccoli ed errori in console.

Next.js 16 · React 19 · TypeScript · Supabase · Daily.co · Deepgram · Tailwind · Vercel

<a class="btn" href="https://nonna.company" target="_blank" rel="noopener">Prova Kela</a><a class="btn o" href="#gestionale" data-open="gestionale">Vedi un altro progetto</a>
