import type { IconId } from './data/icons';

export const LANGS = ['it', 'es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

type UI = {
  label: string; ogLocale: string; clock: string;
  title: string; description: string; ogTitle: string; ogDescription: string; personDescription: string;
  role: string; projects: string; contacts: string; photoBtn: string; photoAlt: string; hint: string;
  open: string; close: string;
  dock: { about: string; note: string; contatti: string };
  icons: Record<IconId, string>;
};

export const ui: Record<Lang, UI> = {
  it: {
    label: 'Italiano', ogLocale: 'it_IT', clock: 'it-IT',
    title: 'Guido Verini · Full Stack Developer · Portfolio',
    description: "Guido Verini, studente Full Stack all'ITS Smart Academy di Fermo. Un gestionale in produzione con 237 test, un agente IA su Telegram che chiede permesso e Kela, videochiamate con sottotitoli dal vivo. Cerco uno stage come sviluppatore.",
    ogTitle: 'Guido Verini · Full Stack Developer',
    ogDescription: 'Un gestionale in produzione, un agente IA che chiede permesso e videochiamate con sottotitoli dal vivo. Portfolio da esplorare come un desktop.',
    personDescription: 'Studente Full Stack Developer. Ha portato in produzione un gestionale per un residence e costruito un agente IA su Telegram e Kela, videochiamate con sottotitoli dal vivo.',
    role: 'Full Stack Developer', projects: 'Progetti', contacts: 'Contatti',
    photoBtn: 'Metti la tua foto', photoAlt: 'Foto di Guido',
    hint: 'Trascina le icone. Clic per aprire. Puoi trascinare una tua foto sullo sfondo.',
    open: 'Apri', close: 'Chiudi',
    dock: { about: 'Chi sono', note: 'Note: soft skill', contatti: 'Mail' },
    icons: { gestionale: 'Gestionale Residence', agente: 'Agente IA', kela: 'Kela', portfolio: 'Questo portfolio', experiencia: 'Esperienza', note: 'Soft skill.txt', formazione: 'Formazione' },
  },
  es: {
    label: 'Español', ogLocale: 'es_ES', clock: 'es-AR',
    title: 'Guido Verini · Full Stack Developer · Portfolio',
    description: 'Guido Verini, estudiante Full Stack en el ITS Smart Academy de Fermo (Italia). Un sistema de gestión en producción con 237 tests, un agente IA en Telegram que pide permiso y Kela, videollamadas con subtítulos en vivo. Busco un stage como desarrollador.',
    ogTitle: 'Guido Verini · Full Stack Developer',
    ogDescription: 'Un sistema de gestión en producción, un agente IA que pide permiso y videollamadas con subtítulos en vivo. Un portfolio para explorar como un escritorio.',
    personDescription: 'Estudiante Full Stack Developer. Llevó a producción un sistema de gestión para un residence y construyó un agente IA en Telegram y Kela, videollamadas con subtítulos en vivo.',
    role: 'Full Stack Developer', projects: 'Proyectos', contacts: 'Contacto',
    photoBtn: 'Poné tu foto', photoAlt: 'Foto de Guido',
    hint: 'Arrastrá los íconos. Clic para abrir. Podés soltar una foto tuya en el fondo.',
    open: 'Abrir', close: 'Cerrar',
    dock: { about: 'Sobre mí', note: 'Notas: soft skills', contatti: 'Mail' },
    icons: { gestionale: 'Gestión Residence', agente: 'Agente IA', kela: 'Kela', portfolio: 'Este portfolio', experiencia: 'Experiencia', note: 'Soft skills.txt', formazione: 'Formación' },
  },
  en: {
    label: 'English', ogLocale: 'en_GB', clock: 'en-GB',
    title: 'Guido Verini · Full Stack Developer · Portfolio',
    description: 'Guido Verini, Full Stack student at ITS Smart Academy in Fermo, Italy. A management app in production with 237 tests, a Telegram AI agent that asks for permission and Kela, video calls with live captions. Looking for a developer internship.',
    ogTitle: 'Guido Verini · Full Stack Developer',
    ogDescription: 'A management app in production, an AI agent that asks for permission and video calls with live captions. A portfolio you explore like a desktop.',
    personDescription: 'Full Stack Developer student. Shipped a management app for a holiday residence to production, built an AI agent on Telegram and Kela, video calls with live captions.',
    role: 'Full Stack Developer', projects: 'Projects', contacts: 'Contact',
    photoBtn: 'Add your photo', photoAlt: 'Photo of Guido',
    hint: 'Drag the icons. Click to open. You can drop a photo of yourself on the background.',
    open: 'Open', close: 'Close',
    dock: { about: 'About me', note: 'Notes: soft skills', contatti: 'Mail' },
    icons: { gestionale: 'Residence App', agente: 'AI Agent', kela: 'Kela', portfolio: 'This portfolio', experiencia: 'Experience', note: 'Soft skills.txt', formazione: 'Education' },
  },
};
