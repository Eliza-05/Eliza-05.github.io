/* UrbanStyle document library. A url of null shows "Available on request" until the owner approves publication. */
window.US_DOCS = {
  categories: [
    { id: 'pres', es: 'Presentación', en: 'Presentation' },
    { id: 'tech', es: 'Técnico', en: 'Technical' }
  ],
  items: [
    { id: 'pitch', category: 'pres', format: 'PDF', pages: 17, url: 'https://drive.google.com/file/d/1hwbvcL3FzNyP8Z6W4zb9u6PtQM8Xbf2q/view',
      es: ['Presentación final', 'El caso de negocio, la arquitectura de la aplicación, las cuatro tareas con sus resultados y el guion de la demo en vivo.'],
      en: ['Final presentation', 'The business case, the application architecture, the four tasks with their results and the live demo script.'] },
    { id: 'notes', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Notas técnicas por tarea', 'Datos, decisiones, métricas y limitaciones de cada tarea, escritas para el informe final.'],
      en: ['Technical notes per task', 'Data, decisions, metrics and limitations of each task, written for the final report.'] },
    { id: 'plan', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Plan de trabajo', 'Alcance, reparto de tareas, cronograma y criterios de calidad acordados al inicio del proyecto.'],
      en: ['Work plan', 'Scope, task split, schedule and quality criteria agreed at the start of the project.'] }
  ]
};
