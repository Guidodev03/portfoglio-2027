---
title: "Gestionale Residence"
order: 2
---

## Gestionale per un residence di 20 appartamenti

<figure class="video">
<video controls playsinline preload="none" poster="/video/gestionale.jpg" aria-label="Video: il gestionale"><source src="/video/gestionale.mp4" type="video/mp4"></video>
<figcaption>Demo con dati di prova: appartamenti e ospiti inventati.</figcaption>
</figure>

Due persone, venti appartamenti, tutto a mano fino a giugno. Oggi è **in produzione**: calendario che blocca le date occupate, arrivi e partenze del giorno, pulizie, preventivi gestiti via WhatsApp ed email, conferme e cancellazioni inviate automaticamente per mail, e tariffe a scaglioni.

### Come l'ho costruito

**Quello che ho fatto io:** per due mesi ho parlato con le due persone che gestiscono il residence, ho deciso cosa serviva, come doveva comportarsi il sistema e cosa non doveva succedere mai, e ho verificato ogni risultato. Il codice nasce in AI Pair Programming con Claude: io definisco e reviso, l'IA implementa. Ogni decisione è diventata un test: un prezzo inventato non si risolve con «per favore» nel prompt, si risolve con un controllo che lo impedisce.

Sistemare è metà del lavoro: 99 commit su 382 sono correzioni. A luglio ho fatto una revisione di sicurezza basata su OWASP Top 10 insieme a un LLM: ho trovato e chiuso 7 vulnerabilità, 2 critiche. Da quando è in produzione lo controllo una volta al mese, o quando serve, per aggiornare le librerie.

### Architettura

- Interfaccia in React, TypeScript e Vite, con solo 5 dipendenze.
- Server in Node ed Express, con login tramite JWT.
- Database SQLite. Tutto gira in Docker.
- L'agente IA si collega alla stessa API, come un utente in più.

<a class="btn" href="#agente" data-open="agente">Apri: Agente IA</a><a class="btn o" href="#kela" data-open="kela">Avanti: Kela</a>
