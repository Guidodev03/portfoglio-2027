---
title: "Residence App"
order: 2
---

## A management app for a 20-apartment residence

<figure class="video">
<video controls playsinline preload="none" poster="/video/gestionale.jpg" aria-label="Video: the management app"><source src="/video/gestionale.mp4" type="video/mp4"></video>
<figcaption>Demo with test data: made-up apartments and guests.</figcaption>
</figure>

Two people, twenty apartments, everything done by hand until June. Today it's **in production**: a calendar that blocks booked dates, the day's arrivals and departures, cleaning, PDF quotes sent by email and WhatsApp, tiered pricing, maintenance.

<div class="stats"><div><strong>382</strong><span>commits, 26 Jun – 17 Nov 2026</span></div><div><strong>237</strong><span>automated tests</span></div><div><strong>99</strong><span>fix commits</span></div></div>

### How I built it

**Claude writes the code. I decide what must never happen.** I decided what was needed, how it should behave and what was unacceptable, and I checked the result. Every decision became a test: an invented price isn't fixed by saying “please” in the prompt, it's fixed by a check that prevents it.

Fixing is half the job: 99 of the 382 commits are fixes. In July a security review based on the OWASP Top 10 closed 7 vulnerabilities, 2 of them critical.

<a class="btn" href="#agente" data-open="agente">Open: AI Agent</a><a class="btn o" href="#arch" data-open="arch">Architecture</a>
