# Portfolio progress

Internal tracking for the interactive case studies on branch `design/obsidian-violet`.
`main` stays untouched until the owner approves a release.

## Conventions

- Each case lives in `assets/<project>/` (`<project>-case.js`, `<project>-case.css`, media) and is lazy-loaded by `index.html` when `#/case/<id>` opens.
- Each case keeps the shared Aurora Glass structure (dark default, light mode, ES default, EN) and adds its own palette through a class on `<html>` that is removed when the case closes.
- Diagrams are rebuilt in SVG from the original project diagrams, with orthogonal connectors routed through explicit waypoints. A geometry check (no edge through a node, no overlapping labels, no text outside its box) runs before each delivery.
- Public copy states verified figures directly. Evidence stays in this file and in the project sources, not in the interface.
- No pull request links, numbers or commit timelines in the public interface; only general repository links.
- Documentation libraries are configured in `assets/<project>/documents.js`. An item without an approved `url` shows as "available on request", never as a broken button.
- Group projects end with a "Team" section listing verified names only.
- `node tools/build-pages.js` regenerates every `work/<id>/` page and the sitemap; only the page of the project being changed is committed.

## Inventory

| Project | Source folder | In portfolio | Status |
|---|---|---|---|
| DiNNo | DiNNo | yes | completed |
| PowerShell Insight AI | PowerShellInsigthsAI | yes | pending |
| NotiHouse-Pal | NotiHouse-Pal | yes | pending |
| GeoPrioriza | GeoPrioriza | yes | pending |
| ECIxpress v2 | ECIXPRESS | yes | pending |
| SecureDeps | SecureDeps | yes | pending |
| LogiFlow | Logiflow | yes | pending |
| SmartHome Valuator | SmartHomeValuator | yes | pending |
| UrbanStyle | UrbanStyle | yes | pending |
| Pollos El Cantor | none in the projects folder | no | needs owner input: the only related files found are business spreadsheets (expense audit, hours log) and a canvas image, which were not opened because they may hold private business data |

## DiNNo

- Status: completed.
- Sources: requirements, use cases, backend and frontend architecture documents, C4, Azure, ERD and use-case diagrams, brand manual, pitch and technical presentation, full demo video; DiNNo-team backend, frontend and mobile repositories (develop).
- Implemented: STAR context, 11-step scrollytelling walkthrough with real clips and hotspots, full demo with chapters, six interactive diagrams (C4 context, Azure reference and current deployment, data model, backend modules, real-time sequences, CI/CD) with selection, flow animation, zoom and full screen, engineering decisions with a concurrency simulator, contribution by areas of responsibility, quality metrics and charts, documentation library, team section, DiNNo palette (petrol, orange, ivory) in both themes, branded standalone page.
- Validations: diagram geometry check in ES/EN and both themes; desktop 1440, tablet 768 and mobile 390; no horizontal overflow; reduced motion; keyboard navigation of tabs, diagram nodes and challenges; videos pause off-screen.
- Verified figures: 3,554 automated tests (1,664 API unit, 757 API e2e, 147 API against PostgreSQL, 823 web, 163 mobile); 93.17% line coverage in API unit tests; 47 functional and 21 non-functional requirements; 23 use cases (CU-01 to CU-24, CU-09 removed); 10 entities. Sources: repository READMEs and the requirements and use-case documents (November 2026).
- Pending: owner approval of which documents can be published and their links (the originals contain team members' full names).
