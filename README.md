# Elizabeth Correa Suárez · Portfolio

Personal portfolio of Elizabeth Correa Suárez: Systems Engineering, Artificial Intelligence, Data and Automation.

The site is plain HTML, CSS and JavaScript with no build step and no external CDN, ready for GitHub Pages.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home: hero, From ideas to impact, awards, selected work, project library, about and contact |
| `work/<project>/` | One static, indexable page per case study |
| `data.js` | Content: projects, awards, capabilities, about and contact |
| `concept.js`, `concept.css` | Case study views and shared interactions |
| `extras.js`, `extras.css` | Search (Ctrl K / ⌘K), spatial gallery, project library and case study storytelling |
| `covers.js` | Illustrated project covers (original vector art, not screenshots) |
| `visuals.js` | Project diagrams |
| `lab.js`, `lab.css` | Liquid glass effects |
| `fonts/`, `fonts.css` | Self-hosted Inter Tight |
| `img/` | Portrait |
| `sitemap.xml`, `robots.txt` | Search engine discovery |
| `tools/build-pages.js` | Regenerates `work/` and `sitemap.xml` from `data.js` |

## Updating content

1. Edit `data.js`.
2. Run `node tools/build-pages.js` to regenerate the case study pages and the sitemap.

## Run locally

Serve the folder with any static server (for example `python3 -m http.server`) and open `http://localhost:8000`.

## Credits and licenses

- **Inter Tight** font by The Inter Project Authors, under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Code, illustrations and diagrams are original to this site. No third-party scripts or templates are used.
- The portrait and the written content are personal and may not be reused without permission.
