/* LogiFlow document library. A url of null shows "Available on request" until the owner approves publication. */
window.LF_DOCS = {
  categories: [
    { id: 'paper', es: 'Artículo', en: 'Paper' },
    { id: 'tech', es: 'Técnico', en: 'Technical' },
    { id: 'pres', es: 'Presentación', en: 'Presentation' }
  ],
  items: [
    { id: 'article', category: 'paper', format: 'PDF', pages: 5, url: 'https://drive.google.com/file/d/1CXWukHHsA66BcT77DzEsY_yu596NS1u-/view',
      es: ['Plataforma distribuida para ruteo dinámico de flotas', 'Artículo en formato IEEE: metodología, arquitectura, decisiones, atributos de calidad medidos en producción y limitaciones.'],
      en: ['A distributed platform for dynamic fleet routing', 'IEEE-format paper: method, architecture, decisions, quality attributes measured in production and limitations.'] },
    { id: 'arch', category: 'tech', format: 'PDF', pages: 40, url: null,
      es: ['Documento de arquitectura', 'Requerimientos, atributos de calidad con escenarios, vista de arquitectura, siete diagramas UML, CI/CD, seguridad y bitácora de sprints.'],
      en: ['Architecture document', 'Requirements, quality attributes with scenarios, architecture view, seven UML diagrams, CI/CD, security and sprint log.'] },
    { id: 'uml', category: 'tech', format: 'PNG', pages: null, url: null,
      es: ['Diagramas UML y C4', 'Contexto, componentes, clases, entidad-relación, secuencia de reoptimización, despliegue en Azure y actividades.'],
      en: ['UML and C4 diagrams', 'Context, components, classes, entity-relationship, the re-optimisation sequence, Azure deployment and activity.'] },
    { id: 'runbook', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Runbook de la demo del backend', 'Pasos reproducibles para disparar un evento de tráfico en producción y verificar logs y rutas en Redis.'],
      en: ['Backend demo runbook', 'Reproducible steps to trigger a traffic event in production and check the logs and routes in Redis.'] },
    { id: 'pitch', category: 'pres', format: 'PDF', pages: 18, url: 'https://drive.google.com/file/d/1PIgmSmG9YW1CCq-1kZk9J5vbSAjPAgMY/view',
      es: ['Presentación del proyecto', 'Problema, solución, despliegue, flujo del evento a la ruta, decisiones, demo y atributos de calidad.'],
      en: ['Project presentation', 'Problem, solution, deployment, event-to-route flow, decisions, demo and quality attributes.'] }
  ]
};
