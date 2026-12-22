/* DiNNo · document library configuration.
   ---------------------------------------------------------------
   This is the only file to edit when publishing the original documents.
   For each document set `url` to a public link (for example a Google Drive
   "Anyone with the link" share URL or a file inside assets/dinno/docs/).
   Google Drive links are opened in the integrated viewer through /preview.

   Only documents with a public `url` are shown; the rest are left out of
   the site, so it never exposes broken buttons or placeholder links.
   Review each original before publishing: some contain team members'
   personal data or internal details. */
window.DINNO_DOCS = {
  categories: [
    { id: 'product', es: 'Producto y estrategia', en: 'Product and strategy' },
    { id: 'analysis', es: 'Análisis y diseño', en: 'Analysis and design' },
    { id: 'architecture', es: 'Arquitectura e ingeniería', en: 'Architecture and engineering' }
  ],
  items: [
    { id: 'requirements', category: 'analysis', format: 'PDF', pages: 63, url: 'https://drive.google.com/file/d/16mVFFOM4YAzpO2W2M2eRURpeJqC4Ht97/view',
      es: ['Especificación de requerimientos', '47 requisitos funcionales y 21 no funcionales, con roles, ciclos de vida, flujos alternos y criterios de aceptación.'],
      en: ['Requirements specification', '47 functional and 21 non-functional requirements, with roles, lifecycles, alternative flows and acceptance criteria.'] },
    { id: 'use-cases', category: 'analysis', format: 'PDF', pages: 58, url: 'https://drive.google.com/file/d/1iZR76oJCPIuRPwiREudfgq85DgXjCNXS/view',
      es: ['Casos de uso', '23 casos de uso con historia de usuario, flujos principal y alternos, reglas de negocio y criterios de aceptación.'],
      en: ['Use cases', '23 use cases with user story, main and alternative flows, business rules and acceptance criteria.'] },
    { id: 'use-case-diagram', category: 'analysis', format: 'PNG', pages: null, url: null,
      es: ['Diagrama de casos de uso', 'Actores del sistema, herencia del usuario registrado y casos de uso por prioridad.'],
      en: ['Use case diagram', 'System actors, registered-user inheritance and use cases by priority.'] },
    { id: 'backend', category: 'architecture', format: 'PDF', pages: 24, url: 'https://drive.google.com/file/d/1gAWccvr8ush70DrrDgg9mMcbmlwKkJA5/view',
      es: ['Arquitectura backend', 'Monolito modular en NestJS, modelo de datos, concurrencia, eventos en tiempo real y despliegue.'],
      en: ['Backend architecture', 'NestJS modular monolith, data model, concurrency, real-time events and deployment.'] },
    { id: 'frontend', category: 'architecture', format: 'PDF', pages: 24, url: 'https://drive.google.com/file/d/15K9bvsHJ3x6geDzSR3FdCcKP3PdiEJBt/view',
      es: ['Arquitectura frontend', 'Organización de la plataforma web y la app móvil, estado del servidor y comunicación en tiempo real.'],
      en: ['Frontend architecture', 'Structure of the web platform and mobile app, server state and real-time communication.'] },
    { id: 'c4', category: 'architecture', format: 'PNG', pages: null, url: 'https://drive.google.com/file/d/1m9Q9nPVVySAfke1JFSI_pjKiDrhhoT9O/view',
      es: ['Diagrama de contexto C4', 'Personas, sistema DiNNo y servicios externos con sus protocolos.'],
      en: ['C4 context diagram', 'People, the DiNNo system and external services with their protocols.'] },
    { id: 'azure', category: 'architecture', format: 'PNG', pages: null, url: null,
      es: ['Arquitectura en Azure', 'Arquitectura de referencia con Container Apps, PostgreSQL, Redis, Key Vault y observabilidad.'],
      en: ['Azure architecture', 'Reference architecture with Container Apps, PostgreSQL, Redis, Key Vault and observability.'] },
    { id: 'erd', category: 'architecture', format: 'PNG', pages: null, url: null,
      es: ['Modelo entidad-relación', 'Diez entidades con claves, restricciones y cardinalidades.'],
      en: ['Entity-relationship model', 'Ten entities with keys, constraints and cardinalities.'] },
    { id: 'technical-defense', category: 'product', format: 'PDF', pages: 13, url: 'https://drive.google.com/file/d/1crXC2je0ooix4p_e2nR6J52sDXevzLg_/view',
      es: ['Sustentación técnica', 'Presentación de la solución, la arquitectura y las decisiones de ingeniería.'],
      en: ['Technical presentation', 'Presentation of the solution, the architecture and the engineering decisions.'] },
    { id: 'pitch', category: 'product', format: 'PPTX', pages: 15, url: null,
      es: ['Presentación comercial', 'Propuesta de valor, mercado, modelo de negocio y plan de piloto.'],
      en: ['Business pitch', 'Value proposition, market, business model and pilot plan.'] },
    { id: 'brand', category: 'product', format: 'PDF', pages: 16, url: 'https://drive.google.com/file/d/1tGCR8HirifZYE_b6u6BeN2sMf_2w1gRf/view',
      es: ['Manual de identidad visual', 'Logotipo, paleta, tipografía y aplicaciones de la marca DiNNo.'],
      en: ['Brand identity guide', 'Logo, palette, typography and applications of the DiNNo brand.'] }
  ]
};
