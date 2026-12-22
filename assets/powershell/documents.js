/* PowerShell Insight AI · document library configuration.
   ---------------------------------------------------------------
   This is the only file to edit when publishing the original documents.
   For each document set `url` to a public link (for example a Google Drive
   "Anyone with the link" share URL or a file inside assets/powershell/docs/).
   Google Drive links are opened in the integrated viewer through /preview.

   While `url` is null the card is shown without view or download actions,
   so the public site never exposes broken buttons or placeholder links.
   Both originals list the team members' full names: review them before publishing. */
window.PS_DOCS = {
  categories: [
    { id: 'research', es: 'Investigación', en: 'Research' }
  ],
  items: [
    { id: 'report', category: 'research', format: 'PDF', pages: 18, url: 'https://drive.google.com/file/d/13b-GxDWZ7EQT7gaJCVlKGIfZm6aMRd8D/view',
      es: ['Informe final', 'Arquitectura, alcance, diseño experimental, resultados de H1 y H2, dificultades, amenazas a la validez y trabajo futuro.'],
      en: ['Final report', 'Architecture, scope, experimental design, H1 and H2 results, difficulties, threats to validity and future work.'] },
    { id: 'deck', category: 'research', format: 'PPTX', pages: 17, url: null,
      es: ['Presentación final', 'Problema, evolución del enfoque, prototipo, infraestructura, experimento y conclusiones, con la demostración en video.'],
      en: ['Final presentation', 'Problem, how the approach evolved, prototype, infrastructure, experiment and conclusions, with the video demo.'] }
  ]
};
