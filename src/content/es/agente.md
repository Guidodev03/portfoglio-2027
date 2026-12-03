---
title: "Agente IA"
order: 3
---

## Un agente IA que pide permiso

**El prompt orienta. El código protege.**

<figure class="video">
<video controls playsinline preload="none" poster="/video/agente.jpg" aria-label="Video: el agente en Telegram"><source src="/video/agente.mp4" type="video/mp4"></video>
<figcaption>Demo con datos de prueba: apartamentos y huéspedes inventados.</figcaption>
</figure>

El dueño está afuera, recibe una llamada, y un cliente pregunta "¿libre del 20 al 27 de diciembre? ¿Cuánto sale?". Él le escribe al bot por Telegram y el agente contesta con los datos reales del sistema. Python y FastAPI, con **Gemma en local** (Ollama) o **Claude por API**: el modelo es una pieza intercambiable. Presentado en mi examen final de IA Avanzada del ITS Smart Academy, noviembre de 2026.

<div class="flow"><div class="ai"><b>1 · Propone</b>«¿Preparo un presupuesto?»</div><div><b>2 · Decidís vos</b>Hace falta un «sí»</div><div><b>3 · Ejecuta</b>El servidor controla y guarda</div></div>

- El agente no es un cerebro libre: es un usuario más del sistema. Usa el token de quien escribe (con una duración de 5 minutos) y no puede hacer más que él.
- El presupuesto lo propone el agente; el «sí» lo pide el sistema, no el modelo.
- Lo que *NO* tiene que hacer *NO* existe como herramienta: nada para borrar, reservar ni escribirle a clientes.
- Todo importe en € tiene que salir de la `tool` `calcola_prezzo`. Si no, la respuesta no sale.

### Decir «funciona» no alcanza: lo medí

9 tareas × 3 repeticiones contra el sistema real, corregidas por código.

<div class="stats"><div><strong>27/27</strong><span>gemma4:12b en local (antes 25/27: fechas mal, frenadas en el código)</span></div><div><strong>16/27</strong><span>Qwen 9B: no siempre ayuda, pero ya no engaña</span></div><div><strong>3/3</strong><span>pruebas de seguridad, con los dos</span></div></div>

### Arquitectura

- El dueño escribe por Telegram.
- Un servicio en Python (FastAPI) recibe el mensaje y elige entre 4 herramientas.
- El modelo es gemma4:12b en local (Ollama) o Claude por API.
- Para leer o guardar datos usa la API del sistema de gestión con el token del usuario. No toca la base de datos directamente.

### Cómo lo construí

Decidí yo los límites del agente: qué herramientas existen y cuáles no, cuándo hace falta el «sí» del dueño y de dónde tienen que salir los precios. Después lo medí con tareas repetidas, en lugar de confiar en una demo. El código nace en **AI Pair Programming**, igual que el sistema de gestión: el LLM implementa, yo defino, reviso y decido.

<a class="btn" href="#kela" data-open="kela">Siguiente: Kela</a>