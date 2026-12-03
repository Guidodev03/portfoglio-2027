---
title: "Kela"
order: 4
---

## Kela: videollamadas con subtítulos en vivo

**Por qué existe.** Mientras escribo este portfolio me queda una sola abuela, y hace un año y medio que no la veo. Es sorda y tiene maculopatía: no puede enfocar textos ni objetos. Para ella, una videollamada común es una pantalla muda y borrosa. La pantalla, que tendría que acercarnos, era una pared más entre los dos.

En mi familia hay una tablet. Así que diseñé algo a su medida, a partir de lo que ella necesita: lo que digo aparece escrito, enorme y con mucho contraste, siempre en el mismo lugar, donde ella lo puede leer. Por fin podemos hablar.

Lenguaje natural, tecnología y amor.

**Ver lo que se dice.** Una videollamada en la que cada palabra aparece escrita, grande y con alto contraste, mientras alguien la dice. Pensada para personas sordas, con pérdida auditiva o que hablan otro idioma.

Cada persona transcribe **su propia voz** en su dispositivo y el texto llega a toda la sala. Creás una sala, compartís un link corto y la otra persona entra con su nombre: sin cuenta y sin instalar nada.

<div class="flow"><div class="ai"><b>Modo lector</b>Los subtítulos ocupan casi toda la pantalla</div><div><b>Modo hablante</b>El video manda, el texto va al costado</div></div>

<div class="stats"><div><strong>7:1</strong><span>contraste mínimo en los 4 esquemas de color, verificado por test</span></div><div><strong>0</strong><span>cuentas necesarias para invitar</span></div></div>

### La accesibilidad es la arquitectura

- **Perfil de baja visión** de un toque: texto grande, espaciado amplio y una frase a la vez, siempre en el mismo lugar.
- Los subtítulos expiran a los 30 segundos, pero siempre quedan al menos 3 frases: quien aparta la vista no pierde el hilo.
- Una única función decide quién puede unirse o transcribir. Antes, el endpoint de transcripción estaba abierto y se podía usar para gastar la cuenta de Deepgram: lo cerré y le puse rate limit.

### Arquitectura

- Next.js 16 y React 19 con TypeScript y Tailwind, desplegado en Vercel.
- Supabase para el login (OAuth o magic link) y la base de datos Postgres, con reglas de acceso por fila: nadie ve las salas de otra persona.
- Daily.co lleva el video y el audio.
- Deepgram transcribe en streaming: cada dispositivo transcribe su propia voz y manda el texto a la sala.

### Cómo lo construí

La diseñé a partir de lo que mi abuela puede ver, y decido yo qué tiene que pasar y qué no. Los cambios grandes los trabajé por capas: idea, plan, agentes que implementan y otros que revisan, y al final un PR que reviso yo. Nada llega a producción sin esa revisión, aunque los tests estén en verde. Para los cambios visuales armé un script con Playwright que saca capturas de la app en los 4 esquemas de color y mide botones demasiado chicos y errores de consola. El código nace en **AI Pair Programming**: la IA implementa, yo defino, reviso y decido.

<a class="btn" href="https://nonna.company" target="_blank" rel="noopener">Probar Kela</a><a class="btn o" href="#portfolio" data-open="portfolio">Siguiente: este portfolio</a>
