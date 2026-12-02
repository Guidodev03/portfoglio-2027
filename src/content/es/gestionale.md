---
title: "Gestión Residence"
order: 2
---

## Un sistema de gestión para un residence de 20 apartamentos

<figure class="video">
<video controls playsinline preload="none" poster="/video/gestionale.jpg" aria-label="Video: el sistema de gestión"><source src="/video/gestionale.mp4" type="video/mp4"></video>
<figcaption>Demo con datos de prueba: apartamentos y huéspedes inventados.</figcaption>
</figure>

Dos personas, veinte apartamentos, todo a mano hasta junio. Hoy está **en producción**: calendario que bloquea las fechas ocupadas, llegadas y salidas del día, limpiezas, presupuestos gestionados por WhatsApp y email, confirmaciones y cancelaciones que se envían automáticamente por mail, y tarifas escalonadas.


### Cómo lo construí

**AI Pair Programming: Claude escribe el código, yo lo dirijo y decido lo que no tiene que pasar nunca.** Decidía qué hacía falta, cómo tenía que comportarse y qué era inaceptable, y verificaba el resultado. Cada decisión se convirtió en un test: un precio inventado no se arregla con un "por favor" en el prompt, se arregla con un control que lo impide.

Arreglar es la mitad del trabajo: 99 de los 382 commits son correcciones. En julio, una revisión de seguridad basada en el OWASP Top 10 cerró 7 vulnerabilidades, 2 críticas.

### Arquitectura

- Interfaz en React, TypeScript y Vite, con solo 5 dependencias.
- Servidor en Node y Express, con login por JWT.
- Base de datos SQLite. Todo corre en Docker.
- El agente IA se conecta a la misma API, como un usuario más.

<a class="btn" href="#agente" data-open="agente">Abrir: Agente IA</a><a class="btn o" href="#kela" data-open="kela">Siguiente: Kela</a>
