# Akarapu Uday Nandan — Portfolio

A responsive, light-themed single-page portfolio built with React, TypeScript, Vite and Tailwind CSS. It is structured so it can be opened as a Lovable project or run locally.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. Open this folder in VS Code or a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.
5. Run `npm run build` before publishing.

## Personalize before publishing

- **Resume:** The Resume button is included in both the navigation bar and hero section. To enable the real download, copy your actual PDF into `public/resume.pdf` and change `const resumeUrl = ''` near the top of `src/App.tsx` to `const resumeUrl = '/resume.pdf'`. Keep it empty until the PDF is present; the current placeholder routes visitors to Contact instead of opening a broken download. See `public/RESUME-SETUP.txt` for the same steps.
- **Projects:** Edit the `projects` array in `src/data/portfolio.ts`. Update each project's status, implemented features, contribution, stack and future improvements. Add `repo` and `demo` only when real URLs are available.
- **Skills:** Edit `skillGroups` in `src/data/portfolio.ts`.
- **Certifications:** Update the certification cards in `src/App.tsx` with exact qualification names, issuer, dates and genuine verification URLs when available.
- **Contact:** Update `profile` in `src/data/portfolio.ts` if any contact details change.
- **SEO:** Update title and metadata in `index.html` when the site is published on its final domain.

## Honest-by-design notes

- The three project entries are InvenFlow, GeoVision AI, and MediScribe AI. Their summaries and technology lists use the project names and stacks supplied by the owner. Confirm the exact implemented features, personal contribution, and development challenges before presenting them as completed functionality.
- No fake GitHub repository, live demo, project metrics, internship, awards or certificate IDs are included.
- No contact form is presented as operational. Email, LinkedIn and GitHub links work directly.
- Resume download is intentionally not enabled until the owner's real PDF is added. The visible Resume buttons show a placeholder rather than a broken or fabricated file.

## Deployment

Import this folder into Lovable, or deploy the Vite app to a static hosting provider. Build command: `npm run build`; output directory: `dist`.
