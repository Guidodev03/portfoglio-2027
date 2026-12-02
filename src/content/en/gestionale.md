---
title: "Residence App"
order: 2
---

## A management app for a 20-apartment residence

<figure class="video">
<video controls playsinline preload="none" poster="/video/gestionale.jpg" aria-label="Video: the management app"><source src="/video/gestionale.mp4" type="video/mp4"></video>
<figcaption>Demo with test data: made-up apartments and guests.</figcaption>
</figure>

Two people, twenty apartments, everything done by hand until June. Today it's **in production**: a calendar that blocks booked dates, the day's arrivals and departures, cleaning, quotes handled via WhatsApp and email, confirmations and cancellations sent automatically by email, and tiered pricing.

### How I built it

**AI Pair Programming: Claude writes the code, I steer it and decide what must never happen.** I decided what was needed, how it should behave and what was unacceptable, and I checked the result. Every decision became a test: an invented price isn't fixed by saying “please” in the prompt, it's fixed by a check that prevents it.

Fixing is half the job: 99 of the 382 commits are fixes. In July a security review based on the OWASP Top 10 closed 7 vulnerabilities, 2 of them critical.

### Architecture

- Frontend in React, TypeScript and Vite, with only 5 dependencies.
- Node and Express server, with JWT login.
- SQLite database. Everything runs in Docker.
- The AI agent connects to the same API, as one more user.

<a class="btn" href="#agente" data-open="agente">Open: AI Agent</a><a class="btn o" href="#kela" data-open="kela">Next: Kela</a>
