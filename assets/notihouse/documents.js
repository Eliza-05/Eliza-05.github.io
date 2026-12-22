/* NotiHouse-Pal document library. A url of null shows "Available on request" until the owner approves publication. */
window.NH_DOCS = {
  categories: [
    { id: 'design', es: 'Diseño del proceso y del agente', en: 'Process and agent design' },
    { id: 'pres', es: 'Presentaciones', en: 'Presentations' }
  ],
  items: [
    { id: 'pdd', category: 'design', format: 'PDF', pages: 39, url: 'https://drive.google.com/file/d/1-kSZfRgpaQZRZIvWpLCGsr1b6u-hMh5u/view',
      es: ['Hito 2 · PDD y SDD v1', 'Proceso AS-IS y TO-BE, reglas de negocio R1–R17, excepciones, KPI, diseño del agente, herramientas, escalación y controles de seguridad.'],
      en: ['Milestone 2 · PDD and SDD v1', 'AS-IS and TO-BE process, business rules R1–R17, exceptions, KPIs, agent design, tools, escalation and security controls.'] },
    { id: 'final', category: 'pres', format: 'PDF', pages: 15, url: 'https://drive.google.com/file/d/1-43FXToEgqxhf36n_6fkKrCM4TIlDCjF/view',
      es: ['Sustentación final', 'Problema, arquitectura, casos de demostración, pruebas, autonomía, kill switch, modelo financiero y piloto propuesto.'],
      en: ['Final presentation', 'Problem, architecture, demo cases, testing, autonomy, kill switch, financial model and proposed pilot.'] },
    { id: 'summit', category: 'pres', format: 'PPTX', pages: 10, url: null,
      es: ['Synexis & Tech Innovate Summit 2026', 'Versión corta para el evento: de la solicitud cotidiana a una gestión controlada.'],
      en: ['Synexis & Tech Innovate Summit 2026', 'Short version for the event: from an everyday request to controlled management.'] }
  ]
};
