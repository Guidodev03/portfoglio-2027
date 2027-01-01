import type { Lang } from '../i18n';

// Pagine indicizzabili: una per progetto e per lingua (/it/kela/, /es/kela/, /en/kela/).
// Il testo viene dallo stesso .md della finestra; qui solo i metadati per i motori di ricerca.
export type Project = {
  id: 'gestionale' | 'agente' | 'kela' | 'portfolio';
  stack: string[];
  demo?: string;
  description: Record<Lang, string>;
};

export const PROJECTS: Project[] = [
  {
    id: 'gestionale',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'JWT', 'SQLite', 'Docker'],
    description: {
      it: 'Gestionale in produzione per un residence di 20 appartamenti: calendario, arrivi, pulizie, preventivi e tariffe. React, Node.js, Express, SQLite e Docker.',
      es: 'Sistema de gestión en producción para un residence de 20 apartamentos: calendario, llegadas, limpiezas, presupuestos y tarifas. React, Node.js y SQLite.',
      en: 'Management app in production for a 20-apartment residence: calendar, arrivals, cleaning, quotes and pricing. React, Node.js, Express, SQLite and Docker.',
    },
  },
  {
    id: 'agente',
    stack: ['Python', 'FastAPI', 'Telegram', 'Ollama', 'Gemma', 'Claude API'],
    description: {
      it: "Agente IA su Telegram che risponde con i dati veri del gestionale e chiede il \"sì\" prima di agire. Python, FastAPI, Gemma in locale o Claude via API.",
      es: 'Agente IA en Telegram que contesta con los datos reales del sistema y pide un "sí" antes de actuar. Python, FastAPI, Gemma en local o Claude por API.',
      en: 'Telegram AI agent that answers with real data from the management app and asks for a "yes" before acting. Python, FastAPI, local Gemma or Claude API.',
    },
  },
  {
    id: 'kela',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Supabase', 'Postgres', 'Daily.co', 'Deepgram', 'Vercel'],
    demo: 'https://nonna.company',
    description: {
      it: 'Kela: videochiamate con sottotitoli dal vivo, grandi e ad alto contrasto, per persone sorde o ipovedenti. Next.js, Supabase, Daily.co e Deepgram.',
      es: 'Kela: videollamadas con subtítulos en vivo, grandes y de alto contraste, para personas sordas o con baja visión. Next.js, Supabase, Daily.co y Deepgram.',
      en: 'Kela: video calls with live captions, large and high-contrast, for deaf or low-vision people. Built with Next.js, Supabase, Daily.co and Deepgram.',
    },
  },
  {
    id: 'portfolio',
    stack: ['Astro', 'JavaScript', 'Markdown', 'Cloudflare'],
    description: {
      it: 'Il portfolio di Guido Verini: un sito statico in Astro, in tre lingue, che si esplora come la scrivania di un computer. JavaScript puro, senza framework.',
      es: 'El portfolio de Guido Verini: un sitio estático en Astro, en tres idiomas, que se explora como el escritorio de una compu. JavaScript puro, sin frameworks.',
      en: "Guido Verini's portfolio: a static Astro site in three languages that you explore like a computer desktop. Plain JavaScript, no framework.",
    },
  },
];

export const projectUi: Record<Lang, { stack: string; page: string; desk: string; others: string; demo: string; home: string }> = {
  it: { stack: 'Stack', page: 'Pagina del progetto', desk: 'Apri nella scrivania', others: 'Altri progetti', demo: 'Prova la demo', home: 'Portfolio' },
  es: { stack: 'Stack', page: 'Página del proyecto', desk: 'Abrir en el escritorio', others: 'Otros proyectos', demo: 'Probar la demo', home: 'Portfolio' },
  en: { stack: 'Stack', page: 'Project page', desk: 'Open on the desktop', others: 'Other projects', demo: 'Try the demo', home: 'Portfolio' },
};
