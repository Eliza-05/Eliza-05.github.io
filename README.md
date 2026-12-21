# Elizabeth Correa Suárez · Portfolio

Personal portfolio of Elizabeth Correa Suárez: Systems Engineering, Artificial Intelligence, Data and Automation.

The site is plain HTML, CSS and JavaScript with no build step and no external CDN, ready for GitHub Pages.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home: hero, From ideas to impact, awards, selected work, project library, technical skills, about and contact |
| `work/<project>/` | One static, indexable page per case study |
| `data.js` | Content: projects, awards, capabilities, about, contact and CV paths (`cv`, hidden while empty) |
| `concept.js`, `concept.css` | Case study views and shared interactions |
| `extras.js`, `extras.css` | Search (Ctrl K / ⌘K), spatial gallery, project library and case study storytelling |
| `covers.js`, `assets/aurora/cover-*.webp` | Project covers for the 3D gallery and the list view |
| `assets/<project>/` | Interactive case studies: real captures, clips, diagrams and documents |
| `expertise.js`, `expertise.css` | Technical skills by area, linked to the case studies |
| `theme.js` | Theme for the static pages; theme and language are shared through `localStorage` |
| `visuals.js` | Project diagrams |
| `lab.js`, `lab.css` | Liquid glass effects |
| `fonts/`, `fonts.css` | Self-hosted Inter Tight |
| `img/` | Portrait and award illustrations |
| `sitemap.xml`, `robots.txt` | Search engine discovery |
| `tools/build-pages.js` | Regenerates `work/` and `sitemap.xml` from `data.js` |

## Updating content

1. Edit `data.js`.
2. Run `node tools/build-pages.js` to regenerate the case study pages and the sitemap.
3. Run `node tools/test-gallery.js` (needs Playwright and Chrome) to check the 3D gallery on desktop, tablet and phone.

## Run locally

Serve the folder with any static server (for example `python3 -m http.server`) and open `http://localhost:8000`.

## Credits and licenses

- **Inter Tight** font by The Inter Project Authors, under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Code, covers, illustrations and diagrams are original to this site. Captures and clips inside the case studies come from the projects themselves. No third-party scripts or templates are used.
- The portrait and the written content are personal and may not be reused without permission.
