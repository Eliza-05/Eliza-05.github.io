/* GeoPrioriza case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/geoprioriza/';
  window.CaseSpecs = window.CaseSpecs || {};

  /* Demonstration six-segment corridor, exactly as the analysis engine computes it (COP, integers). */
  const SEG = [
    { id: 'T01', len: 350, rain: 'r', geo: 'r', p: 1, cost: 55246100 },
    { id: 'T02', len: 500, rain: 'y', geo: 'r', p: 2, cost: 59033000 },
    { id: 'T03', len: 420, rain: 'r', geo: 'g', p: 3, cost: 49587720 },
    { id: 'T04', len: 260, rain: 'y', geo: 'y', p: 4, cost: 35592960 },
    { id: 'T05', len: 600, rain: 'g', geo: 'y', p: 5, cost: 82137600 },
    { id: 'T06', len: 800, rain: 'g', geo: 'g', p: 6, cost: 0 }
  ];
  const TOTAL = 281597380, SCALE = 300e6;

  window.CaseSpecs.geoprioriza = {
    base: BASE,
    cls: 'ck-gp',

    hero: K => `<img src="${BASE}gp-hero.webp" width="1600" height="856" alt="${K.L('Vista general de GeoPrioriza: corredor de análisis de seis tramos coloreados por prioridad y plan de inversión', 'GeoPrioriza overview: six-segment analysis corridor coloured by priority, next to the investment plan')}" fetchpriority="high" decoding="async"><div class="ck-hero-mark"><span class="ck-live" aria-hidden="true"></span><div><div class="ck-logo">${mark()}<span>Geo<b>Prioriza</b></span></div><small>${K.L('DECISIONES GEOTÉCNICAS', 'GEOTECHNICAL DECISIONS')}</small></div></div>`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Producto', 'Product')], ['demo', 'Demo'],
      ['method', L('Método', 'Method')], ['architecture', L('Arquitectura', 'Architecture')],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L, num } = K;
      const PN = [null, L('Rojo', 'Red'), L('Naranja', 'Orange'), L('Morado', 'Purple'), L('Turquesa', 'Turquoise'), L('Azul', 'Blue'), L('Verde', 'Green')];
      const SIG = { r: L('rojo', 'red'), y: L('amarillo', 'yellow'), g: L('verde', 'green') };
      const SOL = [null, L('Sistema de drenaje', 'Drainage system'), L('Canaletas', 'Channels'), L('Canaletas', 'Channels'), L('Cunetas', 'Ditches'), L('Cunetas', 'Ditches'), L('Sin obra · monitoreo', 'No works · monitoring')];
      const disc = p => `<i class="gp-p p${p}" aria-hidden="true">${p}</i>`;
      return [problem(), walk(), demo(), method(), arch(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const threats = [L('Erosión', 'Erosion'), L('Socavación', 'Scour'), L('Deslizamientos', 'Landslides'), L('Inestabilidad de taludes', 'Slope instability'), L('Saturación del suelo', 'Soil saturation'), L('Escorrentía concentrada', 'Concentrated runoff')];
        const mods = [
          ['cloud', L('Condiciones ambientales', 'Environmental conditions'), L('Lluvias, escorrentía, infiltración y niveles de ríos: dónde el agua agrava el riesgo.', 'Rainfall, runoff, infiltration and river levels: where water makes the risk worse.')],
          ['layers', L('Información geotécnica', 'Geotechnical information'), L('Mapas, inspecciones, erosión, movimientos en masa y taludes: qué tan vulnerable es el terreno.', 'Maps, inspections, erosion, mass movement and slopes: how vulnerable the ground is.')],
          ['receipt', L('Obras y costos', 'Works and costs'), L('Drenaje, estabilización y protección, con su costo unitario.', 'Drainage, stabilisation and protection works, with their unit cost.')],
          ['chart', L('Priorización', 'Prioritisation'), L('Riesgo, costo y presupuesto disponible: qué ejecutar primero y qué queda pendiente.', 'Risk, cost and available budget: what to build first and what stays pending.')]
        ];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Qué proteger primero cuando el presupuesto no alcanza para todo.', 'What to protect first when the budget cannot cover everything.')}</h2>
   <p class="ck-lead ck-reveal">${L('Promigas opera más de 3.285 km de gasoductos que atraviesan terrenos expuestos a amenazas naturales. Las obras civiles de protección compiten por los mismos recursos, y elegir cuáles ejecutar primero exige combinar datos ambientales, geotécnicos y de costos.', 'Promigas operates more than 3,285 km of gas pipelines crossing terrain exposed to natural hazards. Civil protection works compete for the same funds, and choosing which to build first means combining environmental, geotechnical and cost data.')}</p>
   <p class="ck-quote ck-reveal">${L('¿Cómo priorizar de forma objetiva y sustentada, considerando riesgo, costo y presupuesto?', 'How do you prioritise objectively and with clear reasons, weighing risk, cost and budget?')}</p>
  </div>
  <figure class="gp-corr ck-reveal" aria-label="${L('Corredor de análisis de 2.930 m dividido en seis tramos por prioridad', '2,930 m analysis corridor split into six segments by priority')}">
   <figcaption>${L('Corredor de análisis', 'Analysis corridor')} · 2.930 m</figcaption>
   <div class="gp-corr-bar">${SEG.map(s => `<span class="p${s.p}" style="--w:${s.len}"><b>${s.id}</b><small>${num(s.len)} m</small></span>`).join('')}</div>
   <ol class="gp-corr-leg">${SEG.map(s => `<li>${disc(s.p)}<span>${s.id}</span><small>${SIG[s.rain]} + ${SIG[s.geo]}</small></li>`).join('')}</ol>
   <small class="gp-corr-note">${L('Escenario de demostración del equipo, con datos ficticios.', 'The team’s demonstration scenario, with fictitious data.')}</small>
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Reto planteado por Promigas en la Solucionatón 10X de Connect Bogotá (2026), abordado en la asignatura Fortalecimiento Empresarial por un equipo de <strong>cuatro integrantes</strong> de Ingeniería Civil, Industrial y de Sistemas.', 'A challenge set by Promigas at Connect Bogotá’s Solucionatón 10X (2026), tackled in the Business Strengthening course by a team of <strong>four</strong> from Civil, Industrial and Systems Engineering.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Proponer una forma objetiva de decidir qué obras de protección geotécnica ejecutar primero y demostrarla con un prototipo que la hiciera visible y discutible.', 'Propose an objective way to decide which geotechnical protection works to build first, and show it with a prototype that made it visible and open to discussion.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('El equipo definió una matriz de dos semáforos y un catálogo de costos. Sobre esa base construí GeoPrioriza: un motor determinístico, un corredor interactivo, una mesa de decisiones presupuestales y un laboratorio 3D.', 'The team defined a two-signal matrix and a cost catalogue. On that basis I built GeoPrioriza: a deterministic engine, an interactive corridor, a budget decision desk and a 3D lab.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('<strong>Tercer lugar entre 28 equipos</strong> de distintas universidades. Un prototipo funcional con 248 pruebas automatizadas que lleva de los datos a un plan de inversión justificado.', '<strong>Third place among 28 teams</strong> from several universities. A working prototype with 248 automated tests that goes from data to a justified investment plan.')}</p></div>
 </div>
 <div class="gp-mods">${mods.map(([ic, t, d], i) => `<div class="gp-mod ck-reveal"><span class="gp-mod-n">${L('Módulo', 'Module')} ${i + 1}</span><span class="gp-mod-ic" aria-hidden="true">${K.svgIcon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
 <div class="ck-constraints ck-reveal">
  ${threats.map(t => `<span class="ck-chip">${t}</span>`).join('')}
 </div>
 <p class="gp-note ck-reveal">${L('Prototipo de competencia con datos ficticios. No es un sistema oficial de Promigas ni tiene afiliación con la compañía.', 'Competition prototype with fictitious data. It is not an official Promigas system and has no affiliation with the company.')}</p>`);
      }

      /* ---------------- 02 · Product walkthrough ---------------- */
      function walk() {
        const AN = L('Analista', 'Analyst'), CM = L('Comité', 'Committee');
        const steps = [
          { id: 'vista', actor: CM, t: L('Vista general del corredor', 'Corridor overview'),
            d: L('Seis tramos sobre 2.930 m, coloreados según la matriz. A la derecha, el plan de inversión: qué se propone financiar, qué queda pendiente y qué solo requiere monitoreo.', 'Six segments over 2,930 m, coloured by the matrix. On the right, the investment plan: what is proposed for funding, what stays pending and what only needs monitoring.'),
            stack: ['React 19', 'TypeScript', 'SVG'], spots: [[21, 59, L('Tramo prioritario', 'Priority segment'), L('T01: rojo + rojo, prioridad 1.', 'T01: red + red, priority 1.')], [73, 14, L('Indicadores', 'Indicators'), L('Derivados del motor, nunca escritos a mano.', 'Derived from the engine, never hard-coded.')], [86, 47, L('Plan de inversión', 'Investment plan'), L('Propuestos, pendientes y monitoreo.', 'Proposed, pending and monitoring.')]] },
          { id: 'tramos', actor: AN, t: L('Exploración por tramo', 'Exploring a segment'),
            d: L('Al seleccionar un tramo, el inspector explica su clasificación, la alternativa preliminar, la cantidad de obra, el costo y su lugar en el presupuesto. Lo que la fuente no informa se muestra como «No documentada».', 'Selecting a segment opens the inspector: its classification, the preliminary alternative, the quantity of work, the cost and its place in the budget. Anything the source does not report shows as “Not documented”.'),
            stack: [L('Selección por URL', 'Selection in the URL'), L('Teclado', 'Keyboard')], spots: [[14, 73, L('Selección', 'Selection'), L('Clic, toque o flechas del teclado.', 'Click, tap or arrow keys.')], [19, 29, L('Filtros', 'Filters'), L('Por prioridad, estado del plan o búsqueda.', 'By priority, plan status or search.')], [92, 66, L('Inspector técnico', 'Technical inspector'), L('Costo unitario, costo total y viabilidad sujeta a evaluación.', 'Unit cost, total cost and feasibility subject to assessment.')]] },
          { id: 'presupuesto', actor: CM, t: L('Mesa de decisiones', 'Decision desk'),
            d: L('El presupuesto se ajusta con un control o con los puntos donde cambia el plan. Al subir de $150 M a $163,9 M entra T03 y el saldo llega a cero.', 'The budget is set with a slider or with the points where the plan changes. Raising it from COP 150 M to 163.9 M brings T03 in and leaves no balance.'),
            stack: [L('Orden estricto', 'Strict order'), L('Recalculo inmediato', 'Instant recalculation')], spots: [[13, 25, L('Presupuesto', 'Budget'), L('Valor exacto en COP.', 'Exact value in COP.')], [78, 34, L('Estrategia', 'Strategy'), L('Estricta, complementaria o personalizada.', 'Strict, complementary or custom.')], [83, 55, L('Cobertura', 'Coverage'), L('58,2 % de la inversión estimada.', '58.2% of the estimated investment.')]] },
          { id: 'estrategias', actor: CM, t: L('Comparación de estrategias', 'Comparing strategies'),
            d: L('El mismo presupuesto y los mismos datos, con tres criterios de asignación lado a lado. La tabla señala qué obra cambia entre estrategias y cuántos saltos de prioridad implica cada una.', 'The same budget and data, with three allocation criteria side by side. The table shows which work changes between strategies and how many priority skips each one implies.'),
            stack: [L('Escenarios comparables', 'Comparable scenarios')], spots: [[51, 25, L('Distribución', 'Allocation'), L('Comprometido y saldo por estrategia.', 'Committed and balance per strategy.')], [83, 52, L('Diferencia', 'Difference'), L('T04 cambia entre estrategias.', 'T04 changes between strategies.')]] },
          { id: 'escorrentia', actor: AN, t: L('Laboratorio 3D: escorrentía', '3D lab: runoff'),
            d: L('Una escena ilustra cómo el agua escurre sobre la pendiente y cruza el derecho de vía, y cómo cunetas, canaletas o un sistema de drenaje la conducen. Es una ilustración técnica, no una simulación física.', 'A scene shows how water runs down the slope and crosses the right of way, and how ditches, channels or a drainage system carry it away. It is a technical illustration, not a physical simulation.'),
            stack: ['three.js', 'React Three Fiber'], spots: [[36, 61, L('Cuneta revestida', 'Lined ditch'), L('Variante de obra seleccionada.', 'Selected works variant.')], [86, 31, L('Variantes', 'Variants'), L('Cunetas, canaletas o drenaje.', 'Ditches, channels or drainage.')], [34, 86, L('Tubería enterrada', 'Buried pipeline'), L('El activo que se protege.', 'The asset being protected.')]] },
          { id: 'talud', actor: AN, t: L('Laboratorio 3D: talud', '3D lab: slope'),
            d: L('La inestabilidad de talud se muestra con su superficie de deslizamiento esquemática y, con la intervención, un muro de gaviones. Cada escena alterna entre la condición inicial y la obra.', 'Slope instability is shown with its schematic slip surface and, with the intervention, a gabion wall. Every scene switches between the initial condition and the works.'),
            stack: [L('Capas y anotaciones', 'Layers and labels')], spots: [[49, 68, L('Muro de gaviones', 'Gabion wall'), L('Estabilización ilustrativa del catálogo.', 'Illustrative stabilisation from the catalogue.')], [27, 71, L('Superficie de deslizamiento', 'Slip surface'), L('Esquemática, no un deslizamiento ocurrido.', 'Schematic, not an actual landslide.')], [72, 28, L('Condición e intervención', 'Condition and works'), L('Antes y después.', 'Before and after.')]] },
          { id: 'socavacion', actor: AN, t: L('Laboratorio 3D: socavación', '3D lab: scour'),
            d: L('El cruce de la tubería bajo un cauce, la zona de remoción en la margen y su protección con enrocado y filtro granular. El panel describe mecanismo, condición, intervención y función.', 'A pipeline crossing under a stream, the material removed at the bank and its protection with riprap and a granular filter. The panel describes the mechanism, condition, intervention and function.'),
            stack: [L('Mecanismo explicado', 'Mechanism explained')], spots: [[24, 59, L('Enrocado', 'Riprap'), L('Protección de la margen y el lecho.', 'Bank and bed protection.')], [52, 60, L('Cauce', 'Stream'), L('Dirección del flujo.', 'Flow direction.')], [86, 76, L('Mecanismo', 'Mechanism'), L('Cómo actúa el agua sobre el cruce.', 'How water acts on the crossing.')]] },
          { id: 'informe', actor: CM, t: L('Informe para el comité', 'Report for the committee'),
            d: L('Un resumen imprimible con el plan, la distribución por prioridad, la validación técnica pendiente y los supuestos del ejercicio, listo para discutir en comité.', 'A printable summary with the plan, the priority distribution, the pending technical validation and the exercise’s assumptions, ready for a committee discussion.'),
            stack: [L('Vista imprimible', 'Printable view')], spots: [[70, 38, L('Distribución', 'Distribution'), L('Un tramo por nivel de prioridad.', 'One segment per priority level.')], [40, 62, L('Validación técnica', 'Technical validation'), L('Sujeta a estudios de cada tramo.', 'Subject to studies of each segment.')], [40, 86, L('Supuestos', 'Assumptions'), L('Declarados, no ocultos.', 'Stated, not hidden.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido del producto', 'Product walkthrough'), L('De los datos a un plan de inversión justificado.', 'From data to a justified investment plan.'), L('Fragmentos de la versión desplegada, a velocidad reducida para leerlos con calma. Los puntos señalan dónde mirar.', 'Footage of the deployed version, slowed down so it can be read calmly. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Vista general', 'Overview')], [3, L('Exploración de tramos', 'Segment exploration')], [11, L('Mesa de decisiones', 'Decision desk')], [20, L('Comparación de estrategias', 'Strategy comparison')], [24, L('Laboratorio 3D', '3D lab')], [40, L('Informe', 'Report')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('Recorrido completo.', 'Full tour.'), L('Grabación de la aplicación desplegada, organizada por capítulos.', 'Recording of the deployed application, organised in chapters.'))}
 ${K.demo({ src: BASE + 'gp-demo.mp4', poster: BASE + 'gp-demo.webp', label: L('Recorrido completo de GeoPrioriza', 'GeoPrioriza full tour'), chapters: ch, note: L('Video sin audio. Escenario de demostración con datos ficticios.', 'Video without sound. Demonstration scenario with fictitious data.') })}`);
      }

      /* ---------------- 04 · Method: matrix and budget desk ---------------- */
      function method() {
        const comb = [[1, 'r', 'r', 157846], [2, 'r', 'y', 118066], [3, 'r', 'g', 118066], [4, 'y', 'y', 136896], [5, 'y', 'g', 136896], [6, 'g', 'g', 0]];
        const marks = [[55246100, 'T01'], [114279100, 'T02'], [163866820, 'T03'], [199459780, 'T04'], [281597380, 'T05']];
        return K.section('method', `${K.head('method', L('Método', 'Method'), L('Dos semáforos, una prioridad y un orden que no se salta.', 'Two signals, one priority and an order that is never skipped.'), L('La condición ambiental y la geotécnica se combinan en una de seis prioridades. Cada prioridad tiene una alternativa preliminar y un costo por metro; el presupuesto se asigna en ese orden.', 'The environmental and geotechnical conditions combine into one of six priorities. Each priority has a preliminary alternative and a cost per metre; the budget is allocated in that order.'))}
 <div class="gp-method">
  <div class="gp-matrix ck-reveal"><h3>${L('Matriz de priorización', 'Prioritisation matrix')}</h3>
   <div class="gp-tbl-wrap"><table class="gp-tbl"><thead><tr><th>${L('Prioridad', 'Priority')}</th><th>${L('Lluvias + geotecnia', 'Rain + geotechnics')}</th><th>${L('Alternativa preliminar', 'Preliminary alternative')}</th><th>${L('COP por metro', 'COP per metre')}</th></tr></thead><tbody>
    ${comb.map(([p, a, b, c]) => `<tr><td>${disc(p)}<span>${PN[p]}</span></td><td>${SIG[a]} + ${SIG[b]}</td><td>${SOL[p]}</td><td>${c ? '$' + num(c) : '—'}</td></tr>`).join('')}
   </tbody></table></div>
   <p class="gp-cap">${L('La combinación es conmutativa: amarillo + rojo equivale a rojo + amarillo. Es una regla preliminar del equipo, no una metodología certificada; la viabilidad de cada obra depende de los estudios del tramo.', 'The combination is commutative: yellow + red equals red + yellow. It is the team’s preliminary rule, not a certified methodology; whether a work is feasible depends on the studies of each segment.')}</p>
  </div>
  <div class="gp-sim ck-reveal" data-gp-sim>
   <h3>${L('Prueba la asignación', 'Try the allocation')}</h3>
   <div class="gp-sim-ctl">
    <label for="gp-budget">${L('Presupuesto disponible', 'Available budget')} <output data-gp-out></output></label>
    <input id="gp-budget" type="range" min="0" max="${SCALE / 1e6}" step="0.5" value="150" data-gp-range>
    <div class="gp-sim-marks" role="group" aria-label="${L('Puntos de cambio del plan estricto', 'Points where the strict plan changes')}">${marks.map(([v, t]) => `<button type="button" class="ck-chip" data-gp-set="${v}">${t} · $${num(Math.round(v / 1e5) / 10, 1)} M</button>`).join('')}<button type="button" class="ck-chip" data-gp-set="150000000">$150 M</button></div>
    <div class="gp-sim-str" role="radiogroup" aria-label="${L('Estrategia de asignación', 'Allocation strategy')}">
     <label><input type="radio" name="gp-str" value="strict" checked> <span><b>${L('Priorización estricta', 'Strict priority')}</b><small>${L('La primera obra que no cabe detiene la selección.', 'The first work that does not fit stops the selection.')}</small></span></label>
     <label><input type="radio" name="gp-str" value="fill"> <span><b>${L('Asignación complementaria', 'Complementary allocation')}</b><small>${L('Se siguen evaluando las obras posteriores que caben en el saldo.', 'Later works that fit the balance keep being evaluated.')}</small></span></label>
    </div>
   </div>
   <div class="gp-sim-bar" aria-hidden="true"><div data-gp-bar></div><i data-gp-cap></i></div>
   <dl class="gp-sim-kpi" aria-live="polite"><div><dt>${L('Comprometido', 'Committed')}</dt><dd data-gp-k="c"></dd></div><div><dt>${L('Saldo', 'Balance')}</dt><dd data-gp-k="s"></dd></div><div><dt>${L('Obras seleccionadas', 'Works selected')}</dt><dd data-gp-k="n"></dd></div><div><dt>${L('Cobertura', 'Coverage')}</dt><dd data-gp-k="v"></dd></div></dl>
   <ol class="gp-sim-list" data-gp-list>${SEG.map(s => `<li data-gp-seg="${s.id}">${disc(s.p)}<b>${s.id}</b><span>${SOL[s.p]}</span><em>${s.cost ? '$' + num(s.cost) : L('sin obra civil', 'no civil works')}</em><small data-gp-st></small></li>`).join('')}</ol>
   <p class="gp-cap">${L('Mismas reglas y cifras del motor de la aplicación. Con $150 M se proponen T01 y T02; T04 cabría en el saldo, pero el orden estricto no permite financiarlo antes que T03.', 'Same rules and figures as the app’s engine. With COP 150 M, T01 and T02 are proposed; T04 would fit the balance, but strict order does not allow funding it before T03.')}</p>
  </div>
 </div>`);
      }

      /* ---------------- 05 · Architecture ---------------- */
      function arch() {
        const modules = {
          id: 'modules', name: L('Cuatro módulos', 'Four modules'), vb: [0, 0, 1170, 440], minw: 940,
          nodes: [
            { id: 'm1', x: 40, y: 40, w: 220, h: 100, c: 'svc', center: 1, ic: 'cloud', t: L('Hidrometeorología', 'Hydrometeorology'), d: L('semáforo de lluvias', 'rainfall signal'), i: { h: L('Módulo 1 · Condición ambiental', 'Module 1 · Environmental condition'), p: L('Lluvias históricas y pronosticadas, escorrentía, infiltración y niveles de ríos se resumen en rojo, amarillo o verde.', 'Historical and forecast rainfall, runoff, infiltration and river levels are summarised as red, yellow or green.') } },
            { id: 'm2', x: 40, y: 290, w: 220, h: 100, c: 'svc', center: 1, ic: 'layers', t: L('Geotecnia', 'Geotechnics'), d: L('semáforo geotécnico', 'geotechnical signal'), i: { h: L('Módulo 2 · Condición geotécnica', 'Module 2 · Geotechnical condition'), p: L('Estudios, mapas e inspecciones sobre erosión, socavación, taludes y movimientos en masa se resumen en rojo, amarillo o verde.', 'Studies, maps and inspections of erosion, scour, slopes and mass movement are summarised as red, yellow or green.') } },
            { id: 'mx', x: 330, y: 165, w: 220, h: 100, c: 'svc', center: 1, ic: 'filter', t: L('Matriz de prioridad', 'Priority matrix'), d: L('seis niveles · conmutativa', 'six levels · commutative'), i: { h: L('Clasificación', 'Classification'), p: L('Combina los dos semáforos en una prioridad de 1 a 6 con su color. Un valor no reconocido se rechaza en lugar de adivinarse.', 'Combines both signals into a priority from 1 to 6 with its colour. An unrecognised value is rejected rather than guessed.') } },
            { id: 'm3', x: 620, y: 165, w: 220, h: 100, c: 'svc', center: 1, ic: 'receipt', t: L('Catálogo de obras', 'Works catalogue'), d: L('alternativa · cantidad · costo', 'alternative · quantity · cost'), i: { h: L('Módulo 3 · Obras y costos', 'Module 3 · Works and costs'), p: L('Asigna la alternativa preliminar y calcula el costo como cantidad por costo unitario, en pesos enteros. Las familias de estabilización y protección contra socavación quedan sin costo hasta validarse.', 'Assigns the preliminary alternative and computes cost as quantity times unit cost, in whole pesos. Stabilisation and scour-protection families stay unpriced until validated.') } },
            { id: 'm4', x: 910, y: 165, w: 220, h: 100, c: 'focus', center: 1, ic: 'chart', t: L('Priorización', 'Prioritisation'), d: L('plan y justificación', 'plan and justification'), i: { h: L('Módulo 4 · Priorización de inversiones', 'Module 4 · Investment prioritisation'), p: L('Ordena las obras por prioridad, recorre el presupuesto y explica cada decisión, incluida la primera obra que no alcanza y los recursos que faltan.', 'Ranks works by priority, walks through the budget and explains every decision, including the first work that does not fit and the funds it would need.'), li: [L('«Seleccionada en el plan», nunca «aprobada»', '“Selected in the plan”, never “approved”'), L('El monitoreo no consume presupuesto', 'Monitoring does not use budget')] } },
            { id: 'bud', x: 620, y: 330, w: 220, h: 80, c: 'client', center: 1, ic: 'key', t: L('Presupuesto', 'Budget'), d: L('COP disponibles', 'available COP'), i: { h: L('Restricción presupuestal', 'Budget constraint'), p: L('El comité fija el monto disponible. En el caso de demostración son $150 M; la mesa de decisiones permite cambiarlo y comparar estrategias.', 'The committee sets the available amount. In the demonstration case it is COP 150 M; the decision desk lets you change it and compare strategies.') } }
          ],
          edges: [
            { a: 'm1', b: 'mx', p: [[260, 90], [295, 90], [295, 195], [330, 195]] },
            { a: 'm2', b: 'mx', p: [[260, 340], [295, 340], [295, 235], [330, 235]] },
            { a: 'mx', b: 'm3', p: [[550, 215], [620, 215]] },
            { a: 'm3', b: 'm4', p: [[840, 215], [910, 215]] },
            { a: 'bud', b: 'm4', p: [[840, 370], [1020, 370], [1020, 265]] }
          ],
          legend: [['line', L('Flujo de información', 'Information flow')], ['focus', L('Módulo protagonista', 'Lead module')]],
          flows: [
            { n: L('Condición ambiental', 'Environmental condition'), path: ['m1', 'mx', 'm3', 'm4'] },
            { n: L('Condición geotécnica', 'Geotechnical condition'), path: ['m2', 'mx', 'm3', 'm4'] },
            { n: L('Restricción presupuestal', 'Budget constraint'), path: ['bud', 'm4'] }
          ],
          intro: { h: L('Los cuatro módulos', 'The four modules'), p: L('Dos fuentes de datos se reducen a semáforos, la matriz las convierte en prioridad, el catálogo les pone costo y la priorización las ordena contra el presupuesto.', 'Two data sources are reduced to signals, the matrix turns them into a priority, the catalogue prices them and prioritisation ranks them against the budget.') },
          note: () => L('Modelo conceptual del equipo. El prototipo recibe los semáforos ya clasificados, como los entregan las diapositivas del caso.', 'The team’s conceptual model. The prototype receives the signals already classified, as the case slides provide them.')
        };
        const engine = {
          id: 'engine', name: L('Motor de análisis', 'Analysis engine'), vb: [0, 0, 1040, 420], minw: 900,
          nodes: [
            { id: 'src', x: 40, y: 50, w: 200, h: 100, c: 'client', center: 1, ic: 'doc', t: L('Escenario', 'Scenario'), d: L('plantilla .xlsx o librería', '.xlsx template or library'), i: { h: L('Entrada controlada', 'Controlled input'), p: L('La plantilla del caso se reconoce por su huella SHA-256 y se procesa con el escenario local equivalente. Un archivo distinto se rechaza y nunca se muestra como analizado.', 'The case template is recognised by its SHA-256 fingerprint and processed with the equivalent local scenario. Any other file is rejected and never shown as analysed.') } },
            { id: 'rec', x: 290, y: 50, w: 200, h: 100, c: 'svc', center: 1, ic: 'list', t: L('Normalización', 'Normalisation'), d: 'records.ts', i: { h: L('Contrato de datos', 'Data contract'), p: L('Columnas, clasificaciones, identificadores, longitudes y presupuesto se validan fila por fila, con mensajes de error por campo.', 'Columns, classifications, IDs, lengths and budget are validated row by row, with field-level error messages.') } },
            { id: 'val', x: 540, y: 50, w: 200, h: 100, c: 'svc', center: 1, ic: 'check', t: L('Validación', 'Validation'), d: 'validateScenario', i: { h: L('Validación estructural', 'Structural validation'), p: L('Comprueba el escenario completo antes de analizarlo, para que ninguna cifra salga de datos inconsistentes.', 'Checks the whole scenario before analysis, so no figure comes from inconsistent data.') } },
            { id: 'unit', x: 790, y: 50, w: 210, h: 100, c: 'svc', center: 1, ic: 'filter', t: L('Análisis por unidad', 'Per-unit analysis'), d: [L('clasificar · alternativa', 'classify · alternative'), L('cantidad · costo', 'quantity · cost')], i: { h: 'analyzeUnit', p: L('Funciones puras: clasificación conmutativa, alternativa preliminar con comprobación técnica, cantidad de obra con su base y costo en COP enteros.', 'Pure functions: commutative classification, preliminary alternative with a technical check, quantity of work with its basis and cost in whole COP.') } },
            { id: 'sort', x: 790, y: 270, w: 210, h: 100, c: 'svc', center: 1, ic: 'chart', t: L('Orden por prioridad', 'Priority ranking'), d: L('desempate por abscisa', 'tie-break by chainage'), i: { h: 'sortByPriority', p: L('Ordena por prioridad ascendente; en empate, por abscisa y luego por orden en la fuente.', 'Sorts by ascending priority; on ties, by chainage and then by source order.') } },
            { id: 'plan', x: 540, y: 270, w: 200, h: 100, c: 'focus', center: 1, ic: 'receipt', t: L('Plan de inversión', 'Investment plan'), d: L('estricto o complementario', 'strict or complementary'), i: { h: 'buildInvestmentPlan', p: L('Registra por obra el costo, el acumulado teórico, lo comprometido, el saldo y el estado, y redacta la justificación con esos mismos valores.', 'Records per work the cost, theoretical running total, committed amount, balance and status, and writes the justification from those same values.') } },
            { id: 'prov', x: 290, y: 270, w: 200, h: 100, c: 'svc', center: 1, ic: 'layers', t: 'ScenarioProvider', d: L('caché por escenario', 'cache per scenario'), i: { h: L('Estado de la aplicación', 'Application state'), p: L('Guarda el escenario activo y su análisis. Cambiar de escenario reemplaza todas las cifras; no quedan restos del anterior.', 'Holds the active scenario and its analysis. Switching scenarios replaces every figure; nothing from the previous one remains.') } },
            { id: 'ui', x: 40, y: 270, w: 200, h: 100, c: 'person', center: 1, ic: 'grid', t: L('Interfaz', 'Interface'), d: L('seis secciones', 'six sections'), i: { h: L('Presentación', 'Presentation'), p: L('Vista general, datos, mapa y tramos, priorización, laboratorio 3D e informes solo presentan: no calculan cifras propias.', 'Overview, data, map and segments, prioritisation, 3D lab and reports only present: they compute no figures of their own.') } }
          ],
          edges: [
            { a: 'src', b: 'rec', p: [[240, 100], [290, 100]] },
            { a: 'rec', b: 'val', p: [[490, 100], [540, 100]] },
            { a: 'val', b: 'unit', p: [[740, 100], [790, 100]] },
            { a: 'unit', b: 'sort', p: [[895, 150], [895, 270]] },
            { a: 'sort', b: 'plan', p: [[790, 320], [740, 320]] },
            { a: 'plan', b: 'prov', p: [[540, 320], [490, 320]] },
            { a: 'prov', b: 'ui', p: [[290, 320], [240, 320]] }
          ],
          legend: [['line', L('Flujo de datos', 'Data flow')], ['focus', L('Resultado central', 'Core output')]],
          flows: [
            { n: L('Análisis completo', 'Full analysis'), path: ['src', 'rec', 'val', 'unit', 'sort', 'plan', 'prov', 'ui'] },
            { n: L('Cambio de presupuesto', 'Budget change'), path: ['plan', 'prov', 'ui'] }
          ],
          intro: { h: L('Un solo motor, una sola fuente', 'One engine, one source'), p: L('Toda cifra visible sale de analyzeScenario. La matriz, los costos y las amenazas viven en configuración; la lógica, en funciones puras con pruebas.', 'Every visible figure comes from analyzeScenario. The matrix, costs and hazards live in configuration; the logic lives in pure, tested functions.') },
          note: () => L('Aplicación estática sin backend: React, TypeScript y Vite, desplegada en Vercel.', 'A static app with no backend: React, TypeScript and Vite, deployed on Vercel.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Del modelo del equipo a un motor que se puede auditar.', 'From the team’s model to an engine that can be audited.'), L('Selecciona un componente para ver su responsabilidad o reproduce un flujo.', 'Select a component to see its responsibility, or play a flow.'))}
 ${K.arch([modules, engine])}`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const st = {
          1: ['ok', L('Seleccionada en el plan', 'Selected in the plan')], 2: ['ok', L('Seleccionada en el plan', 'Selected in the plan')],
          3: ['bud', L('Pendiente: presupuesto insuficiente', 'Pending: insufficient budget')], 4: ['ord', L('Pendiente: orden estricto (cabe en el saldo)', 'Pending: strict order (fits the balance)')],
          5: ['ord', L('Pendiente: orden estricto', 'Pending: strict order')], 6: ['mon', L('Monitoreo', 'Monitoring')]
        };
        let acc = 0;
        const rows = SEG.map(s => { acc += s.cost; return `<tr><td>${disc(s.p)}<b>${s.id}</b></td><td>${num(s.len)} m</td><td>${SIG[s.rain]} + ${SIG[s.geo]}</td><td>${SOL[s.p]}</td><td>${s.cost ? '$' + num(s.cost) : '—'}</td><td>${s.cost ? '$' + num(acc) : '—'}</td><td><span class="gp-st is-${st[s.p][0]}">${st[s.p][1]}</span></td></tr>`; }).join('');
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('Tercer lugar entre 28 equipos.', 'Third place among 28 teams.'), L('El reconocimiento de la Solucionatón 10X y un prototipo cuyas cifras están fijadas por pruebas automatizadas.', 'Recognition at Solucionatón 10X, and a prototype whose figures are locked in by automated tests.'))}
 ${K.metrics([['3.º', 0, '', L('lugar entre 28 equipos de distintas universidades', 'place among 28 teams from several universities'), L('Solucionatón 10X', 'Solucionatón 10X'), L('3.º', '3rd')], [248, 0, '', L('pruebas automatizadas superadas en 20 archivos: motor, importación, corredor y páginas', 'automated tests passing across 20 files: engine, import, corridor and pages'), L('Calidad', 'Quality')], [114.3, 1, '', L('millones de COP propuestos para T01 y T02 con un presupuesto de $150 M; saldo de $35,7 M', 'million COP proposed for T01 and T02 with a COP 150 M budget; balance of COP 35.7 M'), L('Caso de estudio', 'Case study')], [6, 0, '', L('tramos sobre 2.930 m, uno por cada nivel de prioridad', 'segments over 2,930 m, one per priority level'), L('Escenario', 'Scenario')]])}
 <div class="gp-case ck-reveal"><h3>${L('Plan de inversión del caso de demostración', 'Investment plan for the demonstration case')}</h3>
  <div class="gp-tbl-wrap"><table class="gp-tbl gp-tbl-case"><thead><tr><th>${L('Tramo', 'Segment')}</th><th>${L('Longitud', 'Length')}</th><th>${L('Lluvias + geotecnia', 'Rain + geotechnics')}</th><th>${L('Alternativa', 'Alternative')}</th><th>${L('Costo', 'Cost')}</th><th>${L('Acumulado teórico', 'Running total')}</th><th>${L('Estado con $150 M', 'Status with COP 150 M')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="gp-cap">${L('Costo de las cinco obras: $281.597.380. Para incorporar T03 en orden se requieren $13.866.820 adicionales. Valores en COP; la cantidad de obra es la longitud del tramo, un supuesto simplificador del ejercicio.', 'Cost of the five works: COP 281,597,380. Adding T03 in order needs COP 13,866,820 more. Values in COP; the quantity of work is the segment length, a simplifying assumption of the exercise.')}</p>
 </div>
 <div class="gp-scope">
  <div class="ck-reveal"><h3>${L('Alcance y límites', 'Scope and limits')}</h3><ul>
   <li>${L('Los semáforos llegan ya clasificados; no hay predicción de lluvias ni de sismos.', 'Signals arrive already classified; there is no rainfall or earthquake prediction.')}</li>
   <li>${L('La viabilidad técnica nunca se confirma: queda «sujeta a evaluación».', 'Technical feasibility is never confirmed: it stays “subject to assessment”.')}</li>
   <li>${L('El corredor es esquemático; los tramos no se ubican sobre el mapa real de la red.', 'The corridor is schematic; segments are not placed on the real network map.')}</li></ul></div>
  <div class="ck-reveal"><h3>${L('Trabajo futuro', 'Future work')}</h3><ul>
   <li>${L('Costos validados para estabilización de taludes y protección contra socavación.', 'Validated costs for slope stabilisation and scour protection.')}</li>
   <li>${L('Trazados digitalizados con coordenadas verificadas.', 'Digitised alignments with verified coordinates.')}</li>
   <li>${L('Validación de la matriz con especialistas de la compañía.', 'Validating the matrix with the company’s specialists.')}</li></ul></div>
 </div>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Un motor puro y determinístico', 'A pure, deterministic engine'), heads,
            p: L('Un comité necesita poder repetir el cálculo y obtener exactamente el mismo plan, y las pantallas no podían mostrar cifras distintas entre sí.', 'A committee needs to repeat the calculation and get exactly the same plan, and screens could not show figures that disagree.'),
            d: L('Toda la lógica vive en funciones puras con montos en pesos enteros, y las páginas solo presentan el resultado de analyzeScenario. Las cifras del caso quedaron fijadas por pruebas.', 'All logic lives in pure functions with amounts in whole pesos, and pages only present the output of analyzeScenario. The case figures are locked in by tests.'),
            w: L('Si una cifra se calcula en un solo lugar, se puede auditar y defender.', 'A figure computed in one place can be audited and defended.') },
          { who: 'mine', t: L('Orden estricto frente a llenar el saldo', 'Strict order versus filling the balance'), heads,
            p: L('Con $150 M, T04 cabe en el saldo de $35,7 M, pero va después de T03, que no alcanza. Saltarlo contradice la prioridad que el equipo definió.', 'With COP 150 M, T04 fits the 35.7 M balance but comes after T03, which does not fit. Skipping ahead contradicts the priority the team defined.'),
            d: L('La estrategia estricta se detiene en la primera obra que no cabe y lo explica; la asignación complementaria se ofrece aparte, como alternativa comparable, sin cambiar la referencia.', 'The strict strategy stops at the first work that does not fit and says so; complementary allocation is offered separately as a comparable alternative, without changing the reference.'),
            w: L('Mostrar la regla y su alternativa lado a lado deja la decisión en manos del comité.', 'Showing the rule and its alternative side by side leaves the decision to the committee.') },
          { who: 'mine', t: L('No inferir lo que la fuente no dice', 'Not inferring what the source does not say'), heads,
            p: L('El caso de seis tramos no informa qué amenaza tiene cada tramo, y un color rojo podía leerse como un deslizamiento.', 'The six-segment case does not state each segment’s hazard, and a red colour could be read as a landslide.'),
            d: L('La amenaza se muestra como «No documentada», la viabilidad como «Sujeta a evaluación» y una alternativa de drenaje frente a una amenaza de talud se marca para revisión técnica.', 'The hazard shows as “Not documented”, feasibility as “Subject to assessment”, and a drainage alternative against a slope hazard is flagged for technical review.'),
            w: L('Un prototipo convincente también dice con claridad lo que no sabe.', 'A convincing prototype also states clearly what it does not know.') },
          { who: 'mine', t: L('Una importación que no aparenta', 'An import that does not pretend'), heads,
            p: L('El recorrido pedía cargar un Excel, pero leer libros arbitrarios no era parte del alcance y fingirlo habría sido engañoso.', 'The flow called for loading an Excel file, but reading arbitrary workbooks was out of scope and faking it would have been misleading.'),
            d: L('La plantilla publicada se reconoce por su huella SHA-256; cualquier otro archivo se rechaza. La plantilla se genera con un script sin dependencias y una prueba verifica que coincide con su fuente.', 'The published template is recognised by its SHA-256 fingerprint; any other file is rejected. The template is generated by a dependency-free script, and a test checks it matches its source.'),
            w: L('Las etapas de procesamiento solo muestran operaciones que realmente ocurrieron.', 'Processing stages only show operations that actually happened.') },
          { who: 'mine', t: L('El mapa real, sin tramos inventados', 'The real map, without invented segments'), heads,
            p: L('El mapa de gasoductos disponible es una imagen sin coordenadas, y dibujar los tramos sobre ella atribuiría riesgos a lugares reales.', 'The available pipeline map is an image without coordinates, and drawing the segments on it would attribute risks to real places.'),
            d: L('El corredor de análisis es un esquema propio, proporcional y rotulado como no georreferenciado; el mapa se muestra aparte, con su leyenda original y su atribución.', 'The analysis corridor is a separate, proportional schematic labelled as not georeferenced; the map is shown on its own, with its original legend and attribution.'),
            w: L('La honestidad cartográfica es parte de la credibilidad técnica.', 'Cartographic honesty is part of technical credibility.') },
          { who: 'team', t: L('Dos semáforos en lugar de un puntaje', 'Two signals instead of a score'), heads,
            p: L('Un índice ponderado habría exigido pesos difíciles de justificar ante especialistas de distintas disciplinas.', 'A weighted index would have required weights that are hard to justify to specialists from different disciplines.'),
            d: L('El equipo resumió cada fuente en rojo, amarillo o verde y combinó ambos en una matriz de seis niveles con una alternativa y un costo por nivel.', 'The team summarised each source as red, yellow or green and combined both into a six-level matrix with one alternative and one cost per level.'),
            w: L('Una regla simple y explícita es más fácil de discutir, validar y mejorar.', 'A simple, explicit rule is easier to discuss, validate and improve.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Rigor técnico sin aparentar más de lo que hay.', 'Technical rigour without claiming more than there is.'), L('Decisiones tomadas durante el diseño del método y la construcción del prototipo.', 'Decisions made while designing the method and building the prototype.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['filter', L('Motor de análisis', 'Analysis engine'), L('Clasificación, alternativas, cantidades y costos, el plan de inversión con sus estrategias y las justificaciones de cada decisión.', 'Classification, alternatives, quantities and costs, the investment plan with its strategies and the justification of every decision.'), ['TypeScript', L('Funciones puras', 'Pure functions')]],
          ['pin', L('Corredor e inspector técnico', 'Corridor and technical inspector'), L('El corredor SVG interactivo con zoom, filtros y teclado, la selección compartida por URL y la ficha técnica por tramo.', 'The interactive SVG corridor with zoom, filters and keyboard, URL-shared selection and the per-segment technical sheet.'), ['SVG', 'React Router']],
          ['chart', L('Mesa de decisiones', 'Decision desk'), L('Control de presupuesto, puntos de cambio, estrategias, comparación lado a lado y gráficos de distribución y costo acumulado.', 'Budget control, change points, strategies, side-by-side comparison, and allocation and running-total charts.'), [L('Escenarios', 'Scenarios')]],
          ['box', L('Laboratorio 3D', '3D lab'), L('Escenas técnicas de escorrentía, talud y socavación, con condición inicial, intervención, capas y anotaciones.', 'Technical scenes for runoff, slope and scour, with initial condition, intervention, layers and labels.'), ['three.js', 'React Three Fiber']],
          ['doc', L('Datos e informes', 'Data and reports'), L('Contrato de datos, importación controlada, plantilla reproducible y el informe imprimible para comité.', 'Data contract, controlled import, reproducible template and the printable committee report.'), ['SHA-256', 'xlsx']],
          ['check', L('Calidad y accesibilidad', 'Quality and accessibility'), L('Pruebas del motor, de componentes y de páginas, navegación por teclado, nombres accesibles y movimiento reducido.', 'Engine, component and page tests, keyboard navigation, accessible names and reduced motion.'), ['Vitest', 'Testing Library']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Construí el prototipo de software completo a partir del método que definimos como equipo.', 'I built the complete software prototype from the method we defined as a team.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('El planteamiento del reto, la matriz de dos semáforos, los costos unitarios y el caso de negocio se construyeron en conjunto. Las perspectivas de ingeniería civil e industrial dieron forma a las reglas de priorización y al pitch que presentamos en la Solucionatón.', 'The framing of the challenge, the two-signal matrix, the unit costs and the business case were built together. The civil and industrial engineering perspectives shaped the prioritisation rules and the pitch we presented at the Solucionatón.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Presentación del reto.', 'Challenge presentation.'), '')}
 ${K.docs(window.GP_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Juliana Gómez', 'Manuela Maldonado', 'Mariana Anzola'])}
 ${K.links([['https://www.escuelaing.edu.co/es/noticias/estudiantes-de-la-escuela-obtuvieron-el-tercer-lugar-en-solucionaton-10x-de-connect-bogota/', L('Noticia institucional', 'Institutional news')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L, num } = K;
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });

      const sim = root.querySelector('[data-gp-sim]');
      if (!sim) return;
      const range = sim.querySelector('[data-gp-range]'), out = sim.querySelector('[data-gp-out]'), bar = sim.querySelector('[data-gp-bar]'), cap = sim.querySelector('[data-gp-cap]');
      let budget = 150e6;
      const money = v => '$' + num(Math.round(v));
      const mill = v => v < 5e4 ? '$0' : '$' + num(Math.round(v / 1e5) / 10, 1) + ' M';
      const LBL = {
        sel: L('Seleccionada', 'Selected'), bud: L('Pendiente: presupuesto', 'Pending: budget'),
        ord: L('Pendiente: orden estricto', 'Pending: strict order'), mon: L('Monitoreo', 'Monitoring')
      };
      function plan(strat) {
        let left = budget, blocked = false;
        return SEG.map(s => {
          if (!s.cost) return 'mon';
          if (blocked) return 'ord';
          if (s.cost <= left) { left -= s.cost; return 'sel'; }
          if (strat === 'strict') blocked = true;
          return 'bud';
        });
      }
      function render() {
        const strat = (sim.querySelector('input[name="gp-str"]:checked') || {}).value || 'strict';
        const res = plan(strat);
        let used = 0, n = 0;
        bar.innerHTML = SEG.map((s, i) => {
          if (res[i] !== 'sel') return '';
          used += s.cost; n++;
          return `<span class="p${s.p}" style="--w:${(s.cost / SCALE * 100).toFixed(2)}%" title="${s.id}">${s.id}</span>`;
        }).join('');
        cap.style.setProperty('--x', Math.min(100, budget / SCALE * 100).toFixed(2) + '%');
        out.textContent = money(budget);
        range.setAttribute('aria-valuetext', money(budget));
        sim.querySelector('[data-gp-k="c"]').textContent = mill(used);
        sim.querySelector('[data-gp-k="s"]').textContent = mill(budget - used);
        sim.querySelector('[data-gp-k="n"]').textContent = n + ' / 5';
        sim.querySelector('[data-gp-k="v"]').textContent = K.pct(used / TOTAL * 100, 1);
        SEG.forEach((s, i) => {
          const li = sim.querySelector(`[data-gp-seg="${s.id}"]`);
          li.className = 'is-' + res[i];
          li.querySelector('[data-gp-st]').textContent = LBL[res[i]];
        });
      }
      K.on(range, 'input', () => { budget = +range.value * 1e6; render(); });
      sim.querySelectorAll('[data-gp-set]').forEach(b => K.on(b, 'click', () => { budget = +b.dataset.gpSet; range.value = (budget / 1e6).toFixed(1); render(); }));
      sim.querySelectorAll('input[name="gp-str"]').forEach(r => K.on(r, 'change', render));
      render();
    }
  };

  function mark() {
    return `<svg class="gp-mark" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#00A599"/><path d="M6 25.5h7l4.5-9h4.5l3 5.5H30" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19.75" cy="10" r="3.5" fill="#BED600" stroke="#102238" stroke-width="1.5"/></svg>`;
  }
})();
