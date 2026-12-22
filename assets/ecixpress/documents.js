/* ECIxpress v2 document library. A url of null shows "Available on request" until the owner approves publication. */
window.EX_DOCS = {
  categories: [
    { id: 'prod', es: 'Producto', en: 'Product' },
    { id: 'tech', es: 'Técnico', en: 'Technical' },
    { id: 'pres', es: 'Presentación', en: 'Presentation' }
  ],
  items: [
    { id: 'vision', category: 'prod', format: 'PDF', pages: 17, url: 'https://drive.google.com/file/d/11BHIJS7CwwIYwCscxJJz30yPVesgW8sM/view',
      es: ['Visión, alcance y producto', 'Problema, objetivos, roles, servicios que componen el sistema y alcance de la plataforma.'],
      en: ['Vision, scope and product', 'Problem, goals, roles, the services that make up the system and the platform’s scope.'] },
    { id: 'identity', category: 'prod', format: 'PDF', pages: 32, url: 'https://drive.google.com/file/d/1RC6M-kTYIK-NZspcOSBzlsc7f7yHsWbP/view',
      es: ['Manual de identidad', 'Logotipo, paleta ámbar y coral, tipografía Fredoka e Inter, radios, tono de voz y accesibilidad.'],
      en: ['Brand identity manual', 'Logo, amber and coral palette, Fredoka and Inter typography, radii, tone of voice and accessibility.'] },
    { id: 'arch', category: 'tech', format: 'DOCX', pages: null, url: null,
      es: ['Arquitectura de software', 'Gateway, microservicios, eventos en Azure Service Bus, outbox transaccional y despliegue en Azure.'],
      en: ['Software architecture', 'Gateway, microservices, events on Azure Service Bus, transactional outbox and deployment on Azure.'] },
    { id: 'front', category: 'tech', format: 'PDF', pages: 29, url: 'https://drive.google.com/file/d/1UEov027og_txxSiOYxV6g-vPVW4r97JA/view',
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
    { id: 'techpres', category: 'pres', format: 'PDF', pages: 15, url: 'https://drive.google.com/file/d/1iVt1h_aQ0qT-uJN0Nlb2I8Y7zCYY1ccb/view',
      es: ['Presentación técnica', 'Presentación técnica del equipo sobre la plataforma.'],
      en: ['Technical presentation', 'The team’s technical presentation of the platform.'] },
    { id: 'pitch', category: 'pres', format: 'PDF', pages: 16, url: 'https://drive.google.com/file/d/1sJCKH8ldK6MlNX8F8IkwAMHqhjd05zul/view',
      es: ['Presentación final', 'Presentación final del equipo sobre el problema, la solución y el producto.'],
      en: ['Final presentation', 'The team’s final presentation of the problem, the solution and the product.'] }
  ]
};
