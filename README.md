<div align="center">

<a href="https://guidoverini.com"><img src="public/og-image.png" alt="Guido Verini — Full Stack Developer" width="720"></a>

# guidoverini.com

**A portfolio you explore like a computer desktop.**
Drag the icons, open the windows, poke around.

[**Open the site →**](https://guidoverini.com)

[Italiano](https://guidoverini.com/it/) · [Español](https://guidoverini.com/es/) · [English](https://guidoverini.com/en/)

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![JavaScript](https://img.shields.io/badge/vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/dependencies-2-111?style=flat-square)
![Languages](https://img.shields.io/badge/languages-IT_·_ES_·_EN-2f6fec?style=flat-square)

</div>

---

## The idea

I wanted getting to know me to feel more like looking around someone's computer than reading a CV. Every project is a file on a desktop: you can drag it around, click it, and read it in its own window.

Under the hood it's deliberately small: **two dependencies** (Astro and its sitemap plugin), no UI framework, and the whole desktop in one plain JavaScript file.

## What's inside

| Window | What it is |
| --- | --- |
| 🗓️ **Gestionale Residence** | Management app in production for a 20-apartment residence: calendar, arrivals and departures, cleaning, quotes, tiered pricing, automatic emails. React, TypeScript, Node.js, Express, SQLite, Docker. OWASP Top 10 review: 7 vulnerabilities fixed, 2 critical. |
| 🤖 **AI agent on Telegram** | Answers with the real data from the management app and asks the owner for a "yes" before acting. Python, FastAPI, Gemma running locally with Ollama, or Claude via API. 27/27 on a 9-task × 3-run benchmark. |
| 💬 **Kela** | Video calls with large, high-contrast live captions for deaf or low-vision people, built for my grandmother. Next.js, Supabase, Daily.co, Deepgram. [Demo](https://nonna.company) |
| 🖥️ **This portfolio** | The site you're looking at. |
| 💻 **Code** | Direct links to my public repositories, including [Il Pianerottolo](https://github.com/Guidodev03/condominiumSystem) and [DevOps CI/CD Lab](https://github.com/Guidodev03/devops-cicd-lab). |
| 📄 Experience, education, notes, CV, contacts | The rest of the desktop. |

## How it works

- **Static site, one page per language.** Astro builds `/it/`, `/es/` and `/en/`. The root `/` picks your language (the one you chose before, then your browser's, otherwise Italian) and never gets indexed itself.
- **Every window is a Markdown file.** Adding a project means writing a `.md` in `src/content/<lang>/`. No code changes.
- **Works without JavaScript.** The content is rendered as plain `<article>` elements, so search engines and no-JS visitors read a normal page. With JavaScript, `desk.js` turns those same articles into draggable windows.
- **Remembers you.** Switch language and the same window stays open.
- **Mobile-friendly.** On phones the icons snap into a grid and windows open full width.
- **SEO and GEO.** hreflang, Open Graph, JSON-LD `Person` data, a sitemap and an [`llms.txt`](public/llms.txt) for AI assistants.

## Performance and accessibility

Lighthouse 13 scores the Italian page 100 in Performance, Accessibility, Best Practices and SEO, on mobile and desktop. On a local production build with Lighthouse's simulated mobile connection, the largest element is painted in 0.8 s.

What keeps it that way:

- **No third-party requests.** Inter is a single variable font file served by the site and preloaded; Astro generates the fallback.
- **Videos load on demand.** The demos use `preload="none"` and the CV PDF is only fetched when its window opens.
- **Keyboard first-class.** Every icon is a real `<button>`. `Enter` opens a window, `Esc` closes the front one, and focus goes back to whatever opened it.
- **Comfortable targets.** Every control on the desktop is at least 24 × 24 px, and the close button is 44 × 44 px on touch screens.
- **Reduced motion.** Window, icon and dock animations switch off with `prefers-reduced-motion`.

No WCAG A/AA violations found by [axe-core](https://github.com/dequelabs/axe-core) on the desktop or with any project window open, at 1280 px and 390 px. Automated checks don't cover everything: I haven't tested it with a full screen reader session yet.

To measure it yourself:

```bash
npm run build && npm run preview
npx lighthouse http://localhost:4321/it/ --view
```

## Project structure

```text
src/
├── pages/
│   ├── index.astro          # language picker at "/"
│   └── [lang]/index.astro   # one page per language
├── components/Desktop.astro # menu bar, icons, dock
├── layouts/Base.astro       # <head>: SEO, Open Graph, JSON-LD
├── assets/fonts/            # Inter, self-hosted
├── content/{it,es,en}/*.md  # one Markdown file = one window
├── data/icons.ts            # icon positions and SVG thumbnails
├── i18n.ts                  # UI strings in three languages
├── scripts/desk.js          # the desktop: drag, windows, clock
└── styles/global.css
public/                      # CVs, demo videos, og-image, llms.txt
```

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the build
```

### Add a window

1. Create `src/content/<lang>/my-project.md` for each language:

   ```markdown
   ---
   title: "My project"
   order: 6
   ---

   ## My project
   ...
   ```

2. Add an icon for `my-project` in [`src/data/icons.ts`](src/data/icons.ts) and its label in [`src/i18n.ts`](src/i18n.ts).

## How I built it

I decided what to say and how to say it. AI helped me write the code and review the texts in all three languages, in **AI pair programming**, as in my other projects: I define, review and decide; the AI implements.

## Contact

I'm a Full Stack Developer student at ITS Smart Academy (Fermo, Italy) and I'm **looking for an internship**.

[guidoverini.com](https://guidoverini.com) · [LinkedIn](https://www.linkedin.com/in/guido-verini-b040691a5/) · [GitHub](https://github.com/Guidodev03) · CV: [IT](https://guidoverini.com/cvGuidoVerini-it.pdf) · [ES](https://guidoverini.com/cvGuidoVerini-es.pdf) · [EN](https://guidoverini.com/cvGuidoVerini-en.pdf)

## License

The code is [MIT](LICENSE): feel free to learn from it or use the desktop as a starting point. My personal content (texts, photos, CVs, videos and logo) is not included in that license; see [LICENSE](LICENSE) for details. The Inter font is under the [SIL Open Font License](src/assets/fonts/OFL.txt).
