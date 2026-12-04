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

**Lo que hice yo:** durante dos meses hablé con las dos personas que manejan el residence, decidí qué hacía falta, cómo tenía que comportarse el sistema y qué no tenía que pasar nunca, y verifiqué cada resultado. El código nace en AI Pair Programming con Claude: yo defino y reviso, la IA implementa. Cada decisión se convirtió en un test: un precio inventado no se arregla con un «por favor» en el prompt, se arregla con un control que lo impide.

Arreglar es la mitad del trabajo: 99 de los 382 commits son correcciones. En julio hice una revisión de seguridad basada en el OWASP Top 10 junto con un LLM: encontré y cerré 7 vulnerabilidades, 2 críticas. Desde que está en producción lo reviso una vez al mes, o cuando hace falta, para actualizar las librerías.

### Arquitectura

- Interfaz en React, TypeScript y Vite, con solo 5 dependencias.
- Servidor en Node y Express, con login por JWT.
- Base de datos SQLite. Todo corre en Docker.
- El agente IA se conecta a la misma API, como un usuario más.

<a class="btn" href="#agente" data-open="agente">Abrir: Agente IA</a><a class="btn o" href="#kela" data-open="kela">Siguiente: Kela</a>
