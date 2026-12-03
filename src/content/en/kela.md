---
title: "Kela"
order: 4
---

## Kela: video calls with live captions

**Why it exists.** As I write this portfolio, I have only one grandmother left, and I haven't seen her in a year and a half. She's deaf and has macular degeneration: she can't focus on text or objects. For her, an ordinary video call is a silent, blurry screen. The screen that should have brought us closer was one more wall between us.

My family has a tablet. So I designed something just for her, built around what she needs: what I say appears as text, huge and high-contrast, always in the same place, where she can read it. At last we can talk.

Natural language, technology and love.

**See what's being said.** A video call where every word appears on screen, large and high-contrast, as someone says it. Built for people who are deaf, hard of hearing or speak another language.

Each person transcribes **their own voice** on their own device and the text reaches the whole room. You create a room, share a short link and the other person joins with just a name: no account, nothing to install.

<div class="flow"><div class="ai"><b>Reader mode</b>Captions fill almost the whole screen</div><div><b>Speaker mode</b>Video leads, text runs alongside</div></div>

<div class="stats"><div><strong>7:1</strong><span>minimum contrast across all 4 colour schemes, checked by tests</span></div><div><strong>0</strong><span>accounts needed to invite someone</span></div></div>

### Accessibility is the architecture

- One-tap **low-vision profile**: large text, wide spacing and one sentence at a time, always in the same place.
- Captions expire after 30 seconds, but at least 3 sentences always stay: look away for a moment and you don't lose the thread.
- A single function decides who can join or transcribe. The transcription endpoint used to be open and could be abused to drain the Deepgram account: I closed it and added rate limiting.

### Architecture

- Next.js 16 and React 19 with TypeScript and Tailwind, deployed on Vercel.
- Supabase for login (OAuth or magic link) and the Postgres database, with row-level access rules: nobody sees anyone else's rooms.
- Daily.co carries the video and audio.
- Deepgram transcribes in streaming: each device transcribes its own voice and sends the text to the room.

### How I built it

I designed it around what my grandmother can actually see, and I decide what must and must not happen. Big changes went in layers: idea, plan, agents that implement and others that review, and finally a PR that I review. Nothing reaches production without that review, even with green tests. For visual changes I set up a Playwright script that screenshots the app in all 4 colour schemes and flags undersized buttons and console errors. The code is written in **AI Pair Programming**: the AI implements, I define, review and decide.

<a class="btn" href="https://nonna.company" target="_blank" rel="noopener">Try Kela</a><a class="btn o" href="#portfolio" data-open="portfolio">Next: this portfolio</a>
