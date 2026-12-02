---
title: "Architecture.png"
order: 4
---

## Architecture

<div class="flow"><div><b>Frontend</b>React · TypeScript · Vite</div><div><b>Server</b>Node · Express · JWT · per-route permissions</div><div><b>Data & deploy</b>SQLite · migrations · Docker · Railway</div><div class="ai"><b>Telegram</b>The owner messages the bot</div><div class="ai"><b>Agent</b>Python · FastAPI · 4 tools</div><div class="ai"><b>Model</b>gemma4 (Ollama) or Claude</div></div>

Only 5 frontend dependencies. The agent calls the same APIs as the app, with the user's token.
