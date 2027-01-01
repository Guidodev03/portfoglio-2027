import type { IconId } from './data/icons';

export const LANGS = ['it', 'es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

type UI = {
  label: string; ogLocale: string; clock: string;
  title: string; description: string; ogTitle: string; ogDescription: string; personDescription: string;
  role: string; school: string; pitch: string; available: string; projects: string; contacts: string; photoAlt: string; hint: string;
  open: string; close: string;
  dock: { about: string; note: string; contatti: string; cv: string };
  icons: Record<IconId, string>;
};

export const ui: Record<Lang, UI> = {
  it: {
    label: 'Italiano', ogLocale: 'it_IT', clock: 'it-IT',
    title: 'Guido Daniel Verini – Full Stack Developer',
    description: "Guido Verini, Full Stack Developer a Porto Sant'Elpidio, ITS Smart Academy. Un gestionale in produzione, un agente IA su Telegram e Kela. Cerco uno stage.",
    ogTitle: 'Guido Daniel Verini · Full Stack Developer',
    ogDescription: 'Un gestionale in produzione, un agente IA che chiede permesso e videochiamate con sottotitoli dal vivo. Portfolio da esplorare come un desktop.',
    personDescription: 'Studente Full Stack Developer. Ha portato in produzione un gestionale per un residence e costruito un agente IA su Telegram e Kela, videochiamate con sottotitoli dal vivo.',
    role: 'Full Stack Developer', school: 'ITS Smart Academy, Fermo', pitch: 'Cerco uno stage', available: 'Disponibile da febbraio–marzo 2027', projects: 'Progetti', contacts: 'Contatti',
    photoAlt: 'Foto di Guido',
    hint: 'Trascina le icone. Clic per aprire.',
    open: 'Apri', close: 'Chiudi',
    dock: { about: 'Chi sono', note: 'Soft skill', contatti: 'Contatti', cv: 'CV' },
    icons: { gestionale: 'Gestionale Residence', agente: 'Agente IA', kela: 'Kela', portfolio: 'Questo portfolio', codice: 'Codice', experiencia: 'Esperienza', note: 'Soft skill.txt', formazione: 'Formazione' },
  },
  es: {
    label: 'Español', ogLocale: 'es_ES', clock: 'es-AR',
    title: 'Guido Daniel Verini – Full Stack Developer',
    description: 'Guido Verini, Full Stack Developer en el ITS Smart Academy, Fermo (Italia). Sistema de gestión en producción, agente IA en Telegram y Kela. Busco una pasantía.',
    ogTitle: 'Guido Daniel Verini · Full Stack Developer',
    ogDescription: 'Un sistema de gestión en producción, un agente IA que pide permiso y videollamadas con subtítulos en vivo. Un portfolio para explorar como un escritorio.',
    personDescription: 'Estudiante Full Stack Developer. Llevó a producción un sistema de gestión para un residence y construyó un agente IA en Telegram y Kela, videollamadas con subtítulos en vivo.',
    role: 'Full Stack Developer', school: 'ITS Smart Academy, Fermo (Italia)', pitch: 'Busco un stage', available: 'Disponible desde febrero–marzo 2027', projects: 'Proyectos', contacts: 'Contacto',
    photoAlt: 'Foto de Guido',
    hint: 'Arrastrá los íconos. Clic para abrir.',
    open: 'Abrir', close: 'Cerrar',
    dock: { about: 'Sobre mí', note: 'Soft skills', contatti: 'Contacto', cv: 'CV' },
    icons: { gestionale: 'Gestión Residence', agente: 'Agente IA', kela: 'Kela', portfolio: 'Este portfolio', codice: 'Código', experiencia: 'Experiencia', note: 'Soft skills.txt', formazione: 'Formación' },
  },
  en: {
    label: 'English', ogLocale: 'en_GB', clock: 'en-GB',
    title: 'Guido Daniel Verini – Full Stack Developer',
    description: 'Guido Verini, Full Stack Developer at ITS Smart Academy in Fermo, Italy. Management app in production, Telegram AI agent and Kela. Looking for an internship.',
    ogTitle: 'Guido Daniel Verini · Full Stack Developer',
    ogDescription: 'A management app in production, an AI agent that asks for permission and video calls with live captions. A portfolio you explore like a desktop.',
    personDescription: 'Full Stack Developer student. Shipped a management app for a holiday residence to production, built an AI agent on Telegram and Kela, video calls with live captions.',
    role: 'Full Stack Developer', school: 'ITS Smart Academy, Fermo (Italy)', pitch: 'Looking for an internship', available: 'Available from February–March 2027', projects: 'Projects', contacts: 'Contact',
    photoAlt: 'Photo of Guido',
    hint: 'Drag the icons. Click to open.',
    open: 'Open', close: 'Close',
    dock: { about: 'About me', note: 'Soft skills', contatti: 'Contact', cv: 'CV' },
    icons: { gestionale: 'Residence App', agente: 'AI Agent', kela: 'Kela', portfolio: 'This portfolio', codice: 'Code', experiencia: 'Experience', note: 'Soft skills.txt', formazione: 'Education' },
  },
};
