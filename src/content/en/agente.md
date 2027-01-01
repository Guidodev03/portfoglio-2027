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

The owner is out, gets a phone call, and a customer asks “free from 20 to 27 December? How much?”. The owner messages the bot on Telegram and the agent answers with real data from the system. Python and FastAPI, with **Gemma running locally** (Ollama) or **Claude via API**: the model is a swappable part. Presented at my Advanced AI final exam at ITS Smart Academy, November 2026.

<div class="flow"><div class="ai"><b>1 · Proposes</b>“Shall I prepare a quote?”</div><div><b>2 · You decide</b>It needs a “yes”</div><div><b>3 · Executes</b>The server checks and saves</div></div>

- The agent isn't a free-roaming brain: it's one more user of the system. It uses the sender's token (valid for 5 minutes) and can't do more than they can.
- The agent proposes the quote; the system asks for the “yes”, not the model.
- What it must *NOT* do does *NOT* exist as a tool: nothing to delete, book or message customers.
- Every € amount must come from the `calcola_prezzo` `tool`. Otherwise the reply isn't sent.

### Saying “it works” isn't enough: I measured it

9 tasks × 3 runs against the real system, graded by code.

<div class="stats"><div><strong>27/27</strong><span>gemma4:12b, local (was 25/27: wrong dates, stopped in code)</span></div><div><strong>16/27</strong><span>Qwen 9B: not always helpful, but no longer misleading</span></div><div><strong>3/3</strong><span>security tests, both models</span></div></div>

### Architecture

- The owner writes on Telegram.
- A Python service (FastAPI) receives the message and picks one of 4 tools.
- The model is gemma4:12b running locally (Ollama) or Claude via API.
- To read or save data it uses the management app's API with the user's token. It never touches the database directly.

### How I built it

I decided the agent's limits: which tools exist and which don't, when the owner's “yes” is required and where prices must come from. Then I measured it with repeated tasks instead of trusting a demo. The code is written in **AI Pair Programming**, like the management app: the LLM implements, I define, review and decide.

<button class="btn o" type="button" data-close>Close</button>
