/* ECIxpress v2 document library. A url of null shows "Available on request" until the owner approves publication. */
window.EX_DOCS = {
  categories: [
    { id: 'prod', es: 'Producto', en: 'Product' },
    { id: 'tech', es: 'Técnico', en: 'Technical' },
    { id: 'pres', es: 'Presentación', en: 'Presentation' }
  ],
  items: [
    { id: 'vision', category: 'prod', format: 'DOCX', pages: 18, url: null,
      es: ['Visión, alcance y producto', 'Problema, objetivos, roles, servicios que componen el sistema y alcance de la plataforma.'],
      en: ['Vision, scope and product', 'Problem, goals, roles, the services that make up the system and the platform’s scope.'] },
    { id: 'identity', category: 'prod', format: 'DOCX', pages: null, url: null,
      es: ['Manual de identidad', 'Logotipo, paleta ámbar y coral, tipografía Fredoka e Inter, radios, tono de voz y accesibilidad.'],
      en: ['Brand identity manual', 'Logo, amber and coral palette, Fredoka and Inter typography, radii, tone of voice and accessibility.'] },
    { id: 'arch', category: 'tech', format: 'DOCX', pages: null, url: null,
      es: ['Arquitectura de software', 'Gateway, microservicios, eventos en Azure Service Bus, outbox transaccional y despliegue en Azure.'],
      en: ['Software architecture', 'Gateway, microservices, events on Azure Service Bus, transactional outbox and deployment on Azure.'] },
    { id: 'front', category: 'tech', format: 'DOCX', pages: 30, url: null,
      es: ['Arquitectura y guía del frontend', 'Estructura de la SPA, rutas por rol, clientes de API, tiempo real y sistema de diseño.'],
      en: ['Frontend architecture and guide', 'SPA structure, role-based routes, API clients, real time and design system.'] },
    { id: 'quality', category: 'tech', format: 'DOCX', pages: 42, url: null,
      es: ['Calidad de software y validación', 'Atributos de calidad, cinco rondas de integración, prueba de carga con k6 y análisis de seguridad.'],
      en: ['Software quality and validation', 'Quality attributes, five integration rounds, a k6 load test and security analysis.'] },
    { id: 'security', category: 'tech', format: 'DOCX', pages: 13, url: null,
      es: ['Seguridad de la plataforma', 'Autenticación, autorización por roles, manejo de secretos y riesgos residuales.'],
      en: ['Platform security', 'Authentication, role-based authorisation, secrets handling and residual risks.'] },
    { id: 'mgmt', category: 'tech', format: 'DOCX', pages: 12, url: null,
      es: ['Gestión del proyecto', 'Seis sprints, backlog por microservicio, definiciones de listo y terminado, riesgos y lecciones.'],
      en: ['Project management', 'Six sprints, a backlog per microservice, definitions of ready and done, risks and lessons.'] },
    { id: 'pitch', category: 'pres', format: 'PPTX', pages: 27, url: null,
      es: ['Presentación final', 'Problema, solución, identidad visual, demo en vivo y modelo de negocio.'],
      en: ['Final presentation', 'Problem, solution, visual identity, live demo and business model.'] }
  ]
};
