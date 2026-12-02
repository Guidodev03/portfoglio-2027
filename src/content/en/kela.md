---
title: "Kela"
order: 5
---

## Kela: video calls with live captions

**See what's being said.** A video call where every word appears on screen, large and high-contrast, as someone says it. Built for people who are deaf, hard of hearing, speak another language or are somewhere noisy.

Each person transcribes **their own voice** on their own device and the text reaches the whole room. You create a room, share a short link and the other person joins with just a name: no account, nothing to install.

<div class="flow"><div class="ai"><b>Reader mode</b>Captions fill almost the whole screen</div><div><b>Speaker mode</b>Video leads, text runs alongside</div></div>

<div class="stats"><div><strong>297</strong><span>automated tests (Vitest)</span></div><div><strong>7:1</strong><span>minimum contrast across all 4 colour schemes, checked by tests</span></div><div><strong>0</strong><span>accounts needed to invite someone</span></div></div>

### Accessibility is the architecture

- One-tap **low-vision profile**: large text, wide spacing and one sentence at a time, always in the same place.
- Captions expire after 30 seconds, but at least 3 sentences always stay: look away for a moment and you don't lose the thread.
- The room code **is** the Daily room name: one identifier, nothing to keep in sync.
- A single function decides who can join or transcribe. The transcription endpoint used to be open and could be abused to drain the Deepgram account: I closed it and added rate limiting.

### How I built it

I built it by **vibecoding**: the AI writes the code, I decide what must happen and what must never happen. Big changes went in layers: idea, plan, agents that implement and others that review, and finally a PR that I review. Nothing reaches production without that review, even with green tests. For visual changes I set up a Playwright script that screenshots the app in all 4 colour schemes and flags undersized buttons and console errors.

Next.js 16 · React 19 · TypeScript · Supabase · Daily.co · Deepgram · Tailwind · Vercel

<a class="btn" href="https://nonna.company" target="_blank" rel="noopener">Try Kela</a><a class="btn o" href="#gestionale" data-open="gestionale">See another project</a>
