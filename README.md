# gateway

Source for [marcauscruz.com](https://marcauscruz.com): a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed on Vercel from `master`.

## Commands

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # type-check, then build static pages into dist/
npm run preview  # serve dist/
npm run format   # Prettier
```

## Where things live

| What                                                 | File                               |
| ---------------------------------------------------- | ---------------------------------- |
| Name, links, homepage copy, highlight numbers        | `src/data/site.ts`                 |
| Projects (one `defineProject` entry each)            | `src/data/projects.ts`             |
| Employers and roles (each gets `/experience/<slug>`) | `src/data/experience.ts`           |
| Skills                                               | `src/data/skills.ts`               |
| Colours and fonts                                    | `src/styles/global.css` (`@theme`) |
| Redirects from the old site's URLs                   | `vercel.json`                      |

Adding a project or a job is adding an entry to its registry; no page needs editing. Images go in `src/assets/images` and are resized and converted to WebP at build time.

## Resume PDF

`public/Marcaus_Cruz_Resume.pdf` is built from `resume/Marcaus_Cruz_Resume.tex`: run `xelatex Marcaus_Cruz_Resume.tex` in that folder (or upload it to Overleaf with the XeLaTeX compiler) and copy the PDF into `public/`.
