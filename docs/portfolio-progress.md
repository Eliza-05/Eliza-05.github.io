# Portfolio progress

Internal tracking for the interactive case studies on branch `design/obsidian-violet`.
`main` stays untouched until the owner approves a release.

## Conventions

- DiNNo keeps its own engine in `assets/dinno/`. Every later case is built on the shared kit in `assets/case-kit/` (`case-kit.js`, `case-kit.css`, prefix `ck-`): the project folder `assets/<project>/` holds `<project>-case.js` (content, registered in `window.CaseSpecs`), `<project>.css` (palette and project-specific components), `documents.js` and media. `index.html` lists kit cases in `KIT` and lazy-loads them when `#/case/<id>` opens.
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
| PowerShell Insight AI | PowerShellInsigthsAI | yes | completed |
| NotiHouse-Pal | NotiHouse-Pal | yes | completed |
| GeoPrioriza | GeoPrioriza | yes | completed |
| ECIxpress v2 | ECIXPRESS | yes | completed |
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

## PowerShell Insight AI

- Status: completed.
- Sources: final report (18 pages), final presentation (17 slides) with its embedded demo video, the app's design tokens and favicon, and the `powershell-insight-ai` repository (develop): documentation, experiment records and commit history.
- Implemented: shared case kit; STAR context with the illustrative obfuscated example and the three modes; 9-step walkthrough with real clips and hotspots; full demo with chapters; two diagrams (container view and A/B/C flow) with selection, flows, zoom and full screen; experimental method (hypotheses, controls, campaigns, infrastructure path, model exploration); results (H1 table, proposed versus published labels, H2 claim review, CPU performance, software validation, conclusions, scope and future work); engineering decisions from the report's difficulties table; contribution by areas; documentation library; team section; palette from the deck and the app (deep green, teal, mint, sage; mode colours A teal, B indigo, C violet).
- Validations: diagram geometry check in ES and EN-light; interaction test (node selection, flows, zoom, full screen and Escape, keyboard tabs, decisions, walkthrough, hotspots, demo chapters, chapter navigation); no horizontal overflow at 390 and 768; accessible names, alt text and unique ids; visual review on desktop 1440 (dark and light) and mobile 390.
- Verified figures (report, November 2026): 16 held-out cases (14 determined, 2 indeterminate), 17 positive labels, 13 blocks; final campaign 48 records (16 A, 32 LLM), 0 timeouts, 4 invalid C responses; H1 micro-F1 0.00 in A, B and C, C − B = 0.00 (p = 1.00); 13 labels proposed by B and 6 by C, all discarded by the verifier; H2 200 claims (B 75: 9 individual, 47 contextual, 10 insufficient, 9 contradictory; C 125: 8, 99, 14, 4), main contrast −0.033 per unit (p = 0.50, Holm 1.00), single reviewer; median call 41.2 s, maximum 95.3 s, about 25 minutes in total; tests 779 backend, 141 frontend, 11 integration, 117 browser scenarios.
- Contribution (from commit history): 1A recovery engine, 1B detection engine, initial project structure, dataset selection, pilot v1 and v2 review, LLM control-layer refactor with Qwen3-Coder regression tests, Linux resource accounting, Ollama store binding, final local integration and publishable evidence, frontend tests. The verifier profile, CTX-01, the final campaign, the H1/H2 evaluation and the interface styling belong to other team members.
- Team (from the report): Elizabeth Correa, Jacobo Díaz, Karol Estupiñán, María Isabel García.
- Pending: owner approval to publish the report and the presentation (both list the team's full names).

## NotiHouse-Pal

- Status: completed.
- Sources: Milestone 2 PDD and SDD v1 (39 pages), final presentation (16 slides) and Synexis & Tech Innovate Summit 2026 deck (10 slides), feature videos, live-demo backup recordings and the summit feature tour; the `notihouse-pal` repository (develop): READMEs, QA closing reports, stage 7 report, presentation design system and commit history.
- Implemented: STAR context with the AS-IS and TO-BE flow and the AI / rules / person roles; 9-step walkthrough with real clips (overview, household management, text and voice requests, ambiguous and incomplete requests, bill by email, embedded instructions, traceability) and hotspots; feature tour with chapters (no narration, mailbox address already blurred in the source); two diagrams (container view and HITL cycle in three lanes) with selection, flows, zoom and full screen; agent governance (A0–A4 autonomy, kill switch, business rules); results (mutation testing, pass^3, real Gemini calls, rule coverage, automated suites, PDD KPIs as target versus measurement, lab timings), the financial model marked as a projection, scope and future work; engineering decisions; contribution by areas; documentation library; team section; palette from the app's design system (crimson, maroon, amber, cream and dark wine).
- Media: the Gmail inbox recording was not used because it shows a personal address; the bill-by-email clip starts at the PDF view. Some walkthrough clips are sped up (1.5× to 1.75×), which the section states.
- Validations: diagram geometry check in ES and EN-light; interaction test (node selection, flows, zoom, full screen and Escape, keyboard tabs, decisions, walkthrough, hotspots, demo chapters, chapter navigation, accessibility); no horizontal overflow at 390 and 768; visual review on desktop 1440 (dark and light), mobile 390 and reduced motion; DiNNo and PowerShell diagrams re-checked.
- Local preview: the local server now supports HTTP range requests, so demo chapters can seek as they do on GitHub Pages.
- Verified figures: 645/645 backend e2e, 214/214 frontend and 37/37 A-7 scenario (final presentation and UX/QA closing report, November 2026); 186/186 PostgreSQL 18 concurrency, 82/82 Gmail stack (simulated), 101/101 voice stack, 54/54 agent evaluation with 16 fabrications before and 0 after, pass^3 6/6, 4 real Gemini calls (4,473 tokens), R1–R17 17/17 and E1–E15 15/15, lab timings 56 s, 30 s, 27 s and 16 s (stage 7 report). KPI targets V1 50%, Q1 95%, O2 90% from the PDD. NPV scenarios −40.12 M, +73.46 M and +396.28 M COP and the 12-week, 30-user pilot are projections from the final presentation.
- Contribution (from commit history and the repository guides): backend structure, schema and migrations, the property, obligation, rental, contract, dashboard, alert and attention modules, authentication and service token, CORS hardening, n8n workflows 01–06 and 05b, document and audio ingestion, HITL proposals and application, deterministic anchoring, kill switch, QA environment and reports, and frontend fixes. The frontend scaffold, landing and login, visual identity and most screens, the assistant text input and its deterministic resolution, and the explicit CORS origin list belong to other team members.
- Team (from the presentations): David Salamanca, Diego Rozo, Elizabeth Correa, Nicolás Duarte.
- Pending: owner approval to publish the PDD/SDD and the two presentations.

## GeoPrioriza

- Status: completed.
- Sources: 5-minute pitch (7 slides), the demo recording of the deployed app (44 s, no audio), the `geoprioriza-demo` repository (README and the eight documents in `docs/`: product brief, prioritization rules, architecture, data contract, design system, map interaction, guardrails, roadmap) and the institutional news article about the award.
- Implemented: STAR context with the six-segment corridor figure, the four data modules and the six hazards; 8-step walkthrough from real clips (overview, segment exploration, decision desk, strategy comparison, 3D lab scenes for runoff, slope and scour, committee report), slowed to 0.6×–0.8× for reading; full demo with chapters; method section with the priority matrix and an interactive budget allocator that reproduces the engine's strict and complementary strategies with the exact case costs; two diagrams (the team's four-module model and the software analysis engine) with selection, flows, zoom and full screen; results with the award, test count, the exact investment plan table, scope and future work; engineering decisions; contribution by areas; documentation library; team section; palette from the app's design tokens (navy, teal, lime, cyan) with the six priority colours unchanged.
- Media: the recording shows the deployment URL in the browser status bar for about one second three times; those moments are blurred in the full demo and left out of the walkthrough clips, because the owner has not yet approved linking the demo. No frames show the reference network map.
- Validations: diagram geometry check in ES and EN-light; interaction test (node selection, flows, zoom, full screen and Escape, keyboard tabs, decisions, walkthrough, hotspots, demo chapters, accessibility); allocator test at COP 150 M (T01 and T02 selected, 40.6% coverage, as in the app) and COP 163,866,820 (T01–T03, 58.2%), complementary strategy and keyboard; no horizontal overflow at 390 and 768; visual review on desktop 1440 (dark and light) and mobile 390. NotiHouse and PowerShell diagrams re-checked.
- Verified figures: third place among 28 teams at Solucionatón 10X (Connect Bogotá, institutional news, October 2026); 248 automated tests passing in 20 files (run locally on the repository, December 2026); academic case: 6 segments, 2,930 m, five works costing COP 281,597,380, COP 150 M budget, T01 and T02 proposed for COP 114,279,100, balance COP 35,720,900, COP 13,866,820 more needed for T03 (prioritization rules document, fixed by tests). The 3,285 km pipeline figure comes from the pitch's challenge statement.
- Contribution (from commit history and the repository): the whole software prototype (single author): analysis engine, corridor and inspector, decision desk, 3D lab, data import and template, reports, tests. The challenge framing, the two-signal matrix, unit costs and business case were team work.
- Team (from the pitch and the news article): Elizabeth Correa, Juliana Gómez, Manuela Maldonado, Mariana Anzola.
- Pending: owner approval to publish the pitch, and to link the repository and the deployed demo (the reference network map is a third-party image whose public use has not been confirmed).

## ECIxpress v2

- Status: completed.
- Sources: product vision, software architecture, quality and validation, frontend guide, security and project management documents, the brand identity manual, the first and final presentations, five screen recordings of the deployed platform (about 13 minutes in total), the deployment diagram and the ten public repositories of the ECIEXPRESSV2 organisation (gateway, seven services, frontend, documentation).
- Implemented: STAR context with the buyer flow and the four roles; 11-step walkthrough from real clips across buyer, vendor and administrator roles (campus map, menu, 3D product, invoice and scheduled pickup, wallet top-up in the Wompi sandbox, vendor orders and chat, pickup QR, handover validation, returns, store creation, opening hours and temporary closures); full demo (video of the buyer flow followed by the order lifecycle, 6 min 19 s, with chapters); an interactive order lifecycle explorer built from the orders service state machine (eight main states with acting services and events, and five detours: out of stock, payment failed, buyer cancellation, expired QR, return); two diagrams (runtime platform and deployment pipeline) with selection, flows, zoom and full screen; results; engineering decisions; contribution by areas; documentation library; team section; palette and logo mark from the brand manual (amber, coral, cream, deep brown).
- Corrections to the existing portfolio data: the event broker is Azure Service Bus (topic eciexpress_events), not RabbitMQ; the platform is an API gateway plus seven microservices; the contribution text no longer mentions observability, which does not appear in her commits; the results text no longer claims eleven documents.
- Media: browser chrome (address bar and tabs) is cropped from every clip and the demo; the user-management screens, which show personal email addresses, are not used; the Mac recording with the desktop bar is not used.
- Validations: diagram geometry check in ES-dark and EN-light; interaction test (node selection, flows, zoom, full screen and Escape, keyboard, decisions, walkthrough 11/11 clips, hotspots, demo chapters, accessibility with no findings); lifecycle explorer test in ES and EN (state selection, detours, keyboard); no horizontal overflow at 390 and 768; visual review on desktop 1440 (dark and light) and mobile 390. GeoPrioriza diagrams re-checked.
- Verified figures (team results, from the quality document and the project board): 89 endpoints evaluated in five integration rounds across all nine components; k6 load test of 2 min 32 s ramping to 50 virtual users, 9,864 requests, 64.8 req/s, mean 51.78 ms, median 9.65 ms, p95 237.51 ms, 95.83% checks passed, with 16.66% failed requests, all from the Products health check (shown in the case); Gitleaks found no real credentials (six documentation placeholders); 7 epics and 32 of 32 stories done, 45 of 47 subtasks; six one-week sprints from 4 June to 16 July 2026. Business-model figures from the final presentation are shown separately as a projection.
- Contribution (from commit history of the identity, fulfillment, frontend and orders repositories and the project management document): store management, hours, temporary closures, sessions and event envelope in Identity; foundation, transactional outbox, handovers, idempotent confirmation, audit, QR endpoint, order projection and the Prisma to TypeORM migration in Fulfillment; account, password reset and email verification, profile and payments, supervisor role, vendor mode, order pages and the CI workflow in the frontend. The gateway, messaging and general service maintenance, the AI, 3D models and catalogue, and most of the interface were led by other team members, and the case says so.
- Team (from the project management document, the final presentation and commit history): Elizabeth Correa, Esteban Aguilera, Sebastián Ortega, Sebastián Velásquez, Marlio Charry, Alison Valderrama. The management document lists five members; Alison Valderrama appears in the final presentation credits and in the orders and products commits.
- Recognition: the "Winning Project · Software Development" badge comes from the existing portfolio data; no document in the project folder confirms it, so the case does not repeat it.
- Pending: owner approval to publish the documents and presentations; confirmation of the team list (five or six members) and of the course recognition.
