---
title: "Agente IA"
order: 3
---

## Un agente IA che chiede permesso

**Il prompt orienta. Il codice protegge.**

<figure class="video">
<video controls playsinline preload="none" poster="/video/agente.jpg" aria-label="Video: l'agente su Telegram"><source src="/video/agente.mp4" type="video/mp4"></video>
<figcaption>Demo con dati di prova: appartamenti e ospiti inventati.</figcaption>
</figure>

Il proprietario è fuori, riceve una chiamata e un cliente chiede "libero dal 20 al 27 dicembre? Quanto costa?". Lui scrive al bot su Telegram e l'agente risponde con i dati veri del gestionale. Python e FastAPI, con **Gemma in locale** (Ollama) oppure **Claude via API**: il modello è un pezzo sostituibile. Presentato all'esame finale di IA Avanzata dell'ITS Smart Academy, novembre 2026.

<div class="flow"><div class="ai"><b>1 · Propone</b>"Preparo un preventivo?"</div><div><b>2 · Decidi tu</b>Serve un "sì"</div><div><b>3 · Esegue</b>Il server controlla e salva</div></div>

- L'agente non è un cervello libero: è un utente in più del sistema. Usa il token di chi scrive (con una durata di 5 minuti) e non può fare più di lui.
- Il preventivo lo propone l'agente; il "sì" lo chiede il sistema, non il modello.
- Quello che *NON* deve fare *NON* esiste come strumento: niente per cancellare, prenotare o scrivere ai clienti.
- Ogni importo in € deve venire dalla `tool` `calcola_prezzo`. Altrimenti la risposta non parte.

### "Funziona" non basta dirlo: l'ho misurato

9 compiti × 3 ripetizioni con il sistema vero, corretti dal codice.

<div class="stats"><div><strong>27/27</strong><span>gemma4:12b in locale (prima 25/27: date sbagliate, fermate nel codice)</span></div><div><strong>16/27</strong><span>Qwen 9B: non aiuta sempre, ma non inganna più</span></div><div><strong>3/3</strong><span>prove di sicurezza, con entrambi</span></div></div>

### Architettura

- Il proprietario scrive su Telegram.
- Un servizio in Python (FastAPI) riceve il messaggio e sceglie tra 4 strumenti.
- Il modello è gemma4:12b in locale (Ollama) o Claude via API.
- Per leggere o salvare dati usa l'API del gestionale con il token dell'utente. Non tocca il database direttamente.

### Come l'ho costruito

Ho deciso io i limiti dell'agente: quali strumenti esistono e quali no, quando serve il "sì" del proprietario e da dove devono arrivare i prezzi. Poi l'ho misurato con compiti ripetuti, invece di fidarmi di una demo. Il codice nasce in **AI Pair Programming**, come il gestionale: l'LLM implementa, io definisco, rivedo e decido.

<button class="btn o" type="button" data-close>Chiudi</button>
