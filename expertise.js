/* Skills by category, linked to the case studies where they were applied.
   Content comes from EC.capabilities (data.js); Spanish copy lives here. Needs data.js (EC) and concept.js (C). */
(function () {
  const mount = document.getElementById('skills-grid');
  if (!mount || !window.EC || !window.C) return;
  const es = window.AURORA_ES, L = (a, b) => es ? a : b, esc = C.esc;
  const ES = {
    swe: ['Ingeniería de software y arquitectura', 'Requisitos, diseño, decisiones de arquitectura y documentación sobre la que un equipo puede construir.'],
    ai: ['Inteligencia artificial y ML', 'Modelos predictivos, aprendizaje profundo y LLM, evaluados frente a líneas base honestas.'],
    auto: ['Automatización inteligente', 'Flujos donde las reglas, la IA y las personas hacen cada una la parte que mejor saben hacer.'],
    cloud: ['Sistemas distribuidos y nube', 'Servicios que se comunican de forma confiable y en tiempo real, desplegados en contenedores y descritos como código.'],
    sec: ['Seguridad, DevSecOps y calidad', 'DevSecOps, modelado de amenazas, operaciones de seguridad, pruebas automatizadas y observabilidad.'],
    fullstack: ['Desarrollo full stack', 'Backends, APIs y frontends web y móviles, desde el modelo de datos hasta la interfaz.'],
    data: ['Analítica e ingeniería de datos', 'ETL, ingeniería de variables y visualización que convierten los datos en una decisión.']
  };
  const ORDER = ['swe', 'ai', 'auto', 'cloud', 'sec', 'fullstack', 'data'], FEATURED = new Set(['swe', 'ai', 'auto', 'cloud', 'sec']);
  const caps = ORDER.map(id => EC.capabilities.find(c => c.id === id)).filter(Boolean);
  const byId = Object.fromEntries(EC.projects.map(p => [p.id, p]));
  /* A technology is tagged with a project only when that exact name is in the project's stack. */
  const usedIn = t => EC.projects.filter(p => (p.stack || []).some(s => s.toLowerCase() === t.toLowerCase())).map(p => p.name);
  const head = document.getElementById('skills-head');
  if (head) head.innerHTML = `<h2 id="skills-title">${L('Competencias<br>técnicas.', 'Technical<br>skills.')}</h2><p>${L('Agrupadas por área y enlazadas a los casos de estudio donde las apliqué. El punto marca las tecnologías que figuran en el stack de un caso.', 'Grouped by area and linked to the case studies where I applied them. The dot marks technologies listed in a case study’s stack.')}</p>`;
  mount.innerHTML = caps.map((c, i) => {
    const [name, text] = es && ES[c.id] ? ES[c.id] : [c.name, c.text];
    const projects = (c.projects || []).map(id => byId[id]).filter(Boolean);
    const chips = c.tech.map(t => {
      const u = usedIn(t);
      return `<li${u.length ? ` class="on" title="${esc(L('En el stack de ', 'In the stack of ') + u.join(', '))}"` : ''}>${esc(t)}</li>`;
    }).join('');
    return `<article class="skill${FEATURED.has(c.id) ? ' skill-key' : ''}" style="--k:${i}" data-skill="${c.id}">
      <span class="skill-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(name)}</h3><p>${esc(text)}</p>
      <ul class="skill-tech" aria-label="${L('Tecnologías y métodos', 'Technologies and methods')}">${chips}</ul>
      <p class="skill-used">${L('Aplicado en', 'Applied in')}</p>
      <div class="skill-projects">${projects.map(p => `<a href="work/${esc(p.id)}/" data-open="${esc(p.id)}">${esc(p.name)}</a>`).join('')}</div>
    </article>`;
  }).join('');
  if (!C.reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    mount.querySelectorAll('.skill').forEach(el => { el.classList.add('pre'); io.observe(el); });
  }
})();
