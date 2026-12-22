/* SecureDeps document library. A url of null shows "Available on request" until the owner approves publication. */
window.SD_DOCS = {
  categories: [
    { id: 'paper', es: 'Artículo', en: 'Paper' },
    { id: 'tech', es: 'Técnico', en: 'Technical' },
    { id: 'pres', es: 'Presentación', en: 'Presentation' }
  ],
  items: [
    { id: 'article', category: 'paper', format: 'PDF', pages: 10, url: 'https://drive.google.com/file/d/1V29cM2f0BScVb1LgpQGMm387OOxzVICJ/view',
      es: ['Integración de SCA en pipelines CI/CD', 'Artículo en formato IEEE: marco teórico, arquitectura de cinco workflows, implementación, resultados del ciclo de demostración, limitaciones y trabajo futuro.'],
      en: ['SCA integration in CI/CD pipelines', 'IEEE-format paper: background, the five-workflow architecture, implementation, demo-cycle results, limitations and future work.'] },
    { id: 'network', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Análisis de seguridad de red y arquitectura', 'Tipos de red, puertos, vulnerabilidades intencionales, riesgos del pipeline, controles aplicados y recomendados, y flujo de datos sensibles.'],
      en: ['Network security and architecture analysis', 'Network types, ports, intentional vulnerabilities, pipeline risks, applied and recommended controls, and sensitive data flow.'] },
    { id: 'diagram', category: 'tech', format: 'SVG', pages: null, url: null,
      es: ['Diagrama de arquitectura del pipeline', 'Pipeline secuencial de tres workflows, pista paralela de secretos y SAST, pestaña Security y dashboard.'],
      en: ['Pipeline architecture diagram', 'The three-workflow sequential pipeline, the parallel secrets and SAST track, the Security tab and the dashboard.'] },
    { id: 'threat', category: 'tech', format: 'SVG', pages: null, url: null,
      es: ['Modelo de amenazas del pipeline', 'Fronteras de confianza entre runner, plataforma GitHub y sistemas externos, con seis amenazas y su estado de mitigación.'],
      en: ['Pipeline threat model', 'Trust boundaries between the runner, the GitHub platform and external systems, with six threats and their mitigation status.'] },
    { id: 'pitch', category: 'pres', format: 'PDF', pages: 20, url: 'https://drive.google.com/file/d/1-2IdS_AnkAdZ8vZI0wQLhs69uEkKC6k0/view',
      es: ['Presentación del proyecto', 'Problema, arquitectura, stack, evidencia de impacto, controles OWASP, defensa en profundidad y demo.'],
      en: ['Project presentation', 'Problem, architecture, stack, impact evidence, OWASP controls, defence in depth and demo.'] }
  ]
};
