/* SmartHome Valuator document library. A url of null shows "Available on request" until the owner approves publication. */
window.SH_DOCS = {
  categories: [
    { id: 'paper', es: 'Artículo', en: 'Paper' },
    { id: 'tech', es: 'Técnico', en: 'Technical' },
    { id: 'pres', es: 'Presentación', en: 'Presentation' }
  ],
  items: [
    { id: 'article', category: 'paper', format: 'PDF', pages: 23, url: 'https://drive.google.com/file/d/1u-Tf218Ydqe-VXj7-YZLa6DJMfDly_L5/view',
      es: ['PropTech y aprendizaje automático: un marco de referencia', 'Problema, marco teórico, estado del arte, arquitectura general y del prototipo, y diseño metodológico de la evaluación.'],
      en: ['PropTech and machine learning: a reference framework', 'Problem, theoretical framework, state of the art, general and prototype architecture, and the evaluation design.'] },
    { id: 'techdoc', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Documentación técnica', 'ETL, modelos XGBoost, API B2B, gateway interno, base de datos multi-tenant, tablero y flujo completo de una solicitud.'],
      en: ['Technical documentation', 'ETL, XGBoost models, B2B API, internal gateway, multi-tenant database, dashboard and the full request flow.'] },
    { id: 'results', category: 'tech', format: 'MD', pages: null, url: null,
      es: ['Resultados de evaluación', 'Métricas de los modelos, concurrencia de los dos tenants en Azure, prueba de estrés progresiva y conclusiones.'],
      en: ['Evaluation results', 'Model metrics, concurrency of both tenants on Azure, the progressive stress test and conclusions.'] },
    { id: 'pitch', category: 'pres', format: 'PDF', pages: 13, url: 'https://drive.google.com/file/d/1Dn-NETdlZ1Ox4oXI1ddAp7z4oar0OwVz/view',
      es: ['Presentación del proyecto', 'Problema, estado del arte, decisiones de arquitectura, despliegue en Azure, validación de concurrencia, límites y demo.'],
      en: ['Project presentation', 'Problem, state of the art, architecture decisions, Azure deployment, concurrency validation, limits and demo.'] }
  ]
};
