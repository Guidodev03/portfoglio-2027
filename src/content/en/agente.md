---
title: "AI Agent"
order: 3
---

## An AI agent that asks for permission

**The prompt guides. The code protects.**

<figure class="video">
<video controls playsinline preload="none" poster="/video/agente.jpg" aria-label="Video: the agent on Telegram"><source src="/video/agente.mp4" type="video/mp4"></video>
<figcaption>Demo with test data: made-up apartments and guests.</figcaption>
</figure>

The owner is out and a customer asks “free from 20 to 27 December? How much?”. The owner messages the bot on Telegram and the agent answers with real data from the management app. Python and FastAPI, with **Gemma running locally** (Ollama) or **Claude via API**: the model is a swappable part. Presented at the ITS Smart Academy AI Hackathon, November 2026.

<div class="flow"><div class="ai"><b>1 · Proposes</b>“Shall I prepare a quote?”</div><div><b>2 · You decide</b>It needs a “yes”</div><div><b>3 · Executes</b>The server checks and saves</div></div>

- The agent isn't a free-roaming brain: it's one more user of the system. It uses the sender's token (5 minutes) and can't do more than they can.
- The agent proposes the quote; the app asks for the “yes”, not the model.
- What it must not do doesn't exist as a tool: nothing to delete, book or message customers.
- Every € amount must come from `calcola_prezzo`. Otherwise the reply isn't sent.

### Saying “it works” isn't enough: I measured it

9 tasks × 3 runs against the real app, graded by code.

<div class="stats"><div><strong>27/27</strong><span>Gemma 12B, local (was 25/27: wrong dates, stopped in code)</span></div><div><strong>16/27</strong><span>Qwen 9B: not always helpful, but no longer misleading</span></div><div><strong>3/3</strong><span>security tests, both models</span></div></div>
