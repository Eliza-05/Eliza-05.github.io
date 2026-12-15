/* PowerShell Insight AI case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/powershell/';
  window.CaseSpecs = window.CaseSpecs || {};

  window.CaseSpecs.powershell = {
    base: BASE,
    cls: 'ck-ps',

    hero: K => `<img src="${BASE}ps-hero.webp" width="1600" height="825" alt="${K.L('Interfaz de PowerShell Insight AI mostrando la recuperación de un comando codificado en Base64', 'PowerShell Insight AI interface showing the recovery of a Base64-encoded command')}" fetchpriority="high" decoding="async"><div class="ck-hero-mark"><span class="ck-live" aria-hidden="true"></span><div><div class="ck-logo"><span class="ps-prompt">&gt;_</span>PowerShell <b>Insight AI</b></div><small>${K.L('ANÁLISIS ESTÁTICO Y EXPLICABLE', 'STATIC, EXPLAINABLE ANALYSIS')}</small></div></div>`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Producto', 'Product')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['method', L('Método', 'Method')],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L, es, num, pct } = K;
      const dec = (v, d) => num(v, d);
      return [problem(), walk(), demo(), arch(), method(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const modes = [
          ['A', '', L('Determinista', 'Deterministic'), L('Sin LLM', 'No LLM'), L('Recuperación 1A y 12 reglas de comportamiento 1B sobre el script original. Es la línea base.', '1A recovery and 12 behaviour rules (1B) on the original script. This is the baseline.')],
          ['B', 'mb', L('LLM directo', 'Direct LLM'), 'Qwen3-Coder 30B', L('El modelo recibe el script original, tras una sanitización común, y propone comportamientos con citas.', 'The model receives the original script, after a common sanitisation step, and proposes behaviours with citations.')],
          ['C', 'mc', 'LLM + 1A', 'Qwen3-Coder 30B', L('El mismo modelo recibe además el contenido recuperado y verificado por 1A. Nunca recibe las etiquetas de 1B.', 'The same model also receives the content recovered and verified by 1A. It never sees the 1B labels.')]
        ];
        const tax = [['B01', L('Descarga', 'Download')], ['B02', L('Ejecución dinámica', 'Dynamic execution')], ['B03', L('Persistencia', 'Persistence')], ['B04', L('Alteración de defensas', 'Defence tampering')], ['B05', L('Reconocimiento', 'Reconnaissance')], ['B06', L('Comunicación de red', 'Network communication')], ['B07', L('Acceso a credenciales', 'Credential access')]];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El problema', 'The problem')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Explicar un script sin ejecutarlo y sin confiar a ciegas en la IA.', 'Explaining a script without running it, and without blindly trusting AI.')}</h2>
   <p class="ck-lead ck-reveal">${L('PowerShell es una herramienta legítima de administración, pero la ofuscación con Base64, concatenaciones o comandos construidos en tiempo de ejecución puede ocultar lo que un script hace. Las reglas estáticas cubren pocos patrones y un LLM puede producir explicaciones convincentes sin evidencia suficiente.', 'PowerShell is a legitimate administration tool, but obfuscation with Base64, concatenation or commands built at run time can hide what a script does. Static rules cover few patterns, and an LLM can produce convincing explanations without enough evidence.')}</p>
   <p class="ck-quote ck-reveal">${L('¿La recuperación determinista previa mejora los resultados <em>del mismo modelo</em>?', 'Does prior deterministic recovery improve the results <em>of the same model</em>?')}</p>
  </div>
  <figure class="ps-term ck-reveal" aria-label="${L('Ejemplo ilustrativo de código ofuscado', 'Illustrative example of obfuscated code')}">
   <div class="ps-term-bar"><i></i><i></i><i></i><span>${L('Código ofuscado · ejemplo ilustrativo', 'Obfuscated code · illustrative example')}</span></div>
<pre><span class="v">$c</span> = <span class="s">'Down'</span> + <span class="s">'load'</span> + <span class="s">'Str'</span> + <span class="s">'ing'</span>
<span class="v">$b</span> = <span class="k">[Convert]</span>::FromBase64String(<span class="s">'SQBFAFgA…'</span>)
&amp; (<span class="k">[scriptblock]</span>::Create(<span class="v">$x</span>))</pre>
   <figcaption class="ps-term-q">${L('¿Qué hace realmente este código?', 'What does this code actually do?')}<small>${L('El objetivo era responderlo con evidencia verificable, sin ejecutar el script.', 'The goal was to answer that with verifiable evidence, without running the script.')}</small></figcaption>
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto de ciberinteligencia desarrollado en 2026 por un equipo de <strong>cuatro integrantes</strong> en la Escuela Colombiana de Ingeniería Julio Garavito.', 'A 2026 cyber-intelligence project built by a team of <strong>four</strong> at Escuela Colombiana de Ingeniería Julio Garavito.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Construir un prototipo de análisis estático y un experimento controlado para medir si la recuperación previa mejora la <strong>identificación de comportamientos</strong> y el <strong>respaldo de las explicaciones</strong> de un LLM local.', 'Build a static analysis prototype and a controlled experiment to measure whether prior recovery improves a local LLM’s <strong>behaviour identification</strong> and the <strong>support behind its explanations</strong>.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Recuperación determinista, 12 reglas, tres modos comparables con <strong>Qwen3-Coder 30B</strong> en Ollama y un pipeline que valida citas y verifica la evidencia antes de publicar una etiqueta.', 'Deterministic recovery, 12 rules, three comparable modes with <strong>Qwen3-Coder 30B</strong> on Ollama, and a pipeline that validates citations and checks evidence before publishing a label.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('Prototipo funcional y evaluación completa sobre 16 casos reservados. <strong>Ninguna de las dos hipótesis obtuvo respaldo</strong>, y el resultado se reporta tal como se observó.', 'A working prototype and a complete evaluation on 16 held-out cases. <strong>Neither hypothesis was supported</strong>, and the result is reported as observed.')}</p></div>
 </div>
 <div class="ck-actors">
  ${modes.map(([k, c, t, sub, d]) => `<div class="ck-actor ck-reveal ${c}"><span class="ck-actor-ic" aria-hidden="true">${k}</span><span class="ck-chip is-dn"><i></i>${sub}</span><h3>${L('Modo', 'Mode')} ${k} · ${t}</h3><p>${d}</p></div>`).join('')}
 </div>
 <div class="ps-tax ck-reveal"><b>${L('Taxonomía', 'Taxonomy')}</b>${tax.map(([id, n]) => `<span class="ck-chip"><b>${id}</b>${n}</span>`).join('')}</div>
 <div class="ck-constraints ck-reveal">
  ${[L('Análisis estático: el script nunca se ejecuta', 'Static analysis: the script never runs'), L('Archivos .ps1 o .txt en UTF-8 de hasta 64 KiB', '.ps1 or .txt files in UTF-8, up to 64 KiB'), L('Ollama solo en 127.0.0.1:11434', 'Ollama only on 127.0.0.1:11434'), L('Una inferencia a la vez, con límite de 300 s', 'One inference at a time, 300 s limit'), L('MVP sin autenticación ni base de datos', 'MVP without authentication or database')].map(t => `<span class="ck-chip">${t}</span>`).join('')}
 </div>`);
      }

      /* ---------------- 02 · Product walkthrough ---------------- */
      function walk() {
        const UI = L('Interfaz', 'Interface'), MA = L('Modo A', 'Mode A'), CMP = L('Comparar A/B/C', 'Compare A/B/C');
        const steps = [
          { id: 'status', actor: UI, t: L('Estado del sistema y entrada del script', 'System status and script input'),
            d: L('Antes de analizar, la interfaz muestra el modelo, la versión de Ollama y la memoria disponible, y advierte que la salida del LLM es experimental y requiere revisión humana. El script se pega o se carga como archivo.', 'Before analysing, the interface shows the model, the Ollama version and available memory, and warns that LLM output is experimental and needs human review. The script is pasted or loaded as a file.'),
            stack: ['React', 'TypeScript', 'FastAPI'], spots: [[87, 29, L('Estado del sistema', 'System status'), L('qwen3-coder:30b, API y Ollama 0.40.16 disponibles.', 'qwen3-coder:30b, API and Ollama 0.40.16 available.')], [28, 64, L('Editor', 'Editor'), L('Texto pegado o archivo .ps1/.txt en UTF-8.', 'Pasted text or a UTF-8 .ps1/.txt file.')], [6, 15, L('Modo de análisis', 'Analysis mode'), L('A, B, C o Comparar.', 'A, B, C or Compare.')]] },
          { id: 'analyze', actor: MA, t: L('Análisis determinista', 'Deterministic analysis'),
            d: L('Sin LLM, la recuperación 1A normaliza el texto y las reglas 1B identifican comportamientos de la taxonomía. En este ejemplo se detecta B05 · Reconocimiento.', 'Without an LLM, 1A recovery normalises the text and the 1B rules identify behaviours from the taxonomy. In this example B05 · Reconnaissance is detected.'),
            stack: ['1A', '1B', L('12 reglas', '12 rules')], spots: [[48, 31, L('Resultado A', 'Result A'), L('Estado del análisis y comportamientos encontrados.', 'Analysis status and behaviours found.')], [43, 63, 'B05', L('Reconocimiento, con su regla y su evidencia.', 'Reconnaissance, with its rule and evidence.')], [87, 34, L('Traza', 'Trace'), L('Capas analizadas y cobertura del análisis.', 'Layers analysed and analysis coverage.')]] },
          { id: 'evidence', actor: MA, t: L('Evidencia localizada', 'Located evidence'),
            d: L('Cada hallazgo enlaza el fragmento exacto que lo respalda, con capa, línea y columna. Aquí, la llamada a Get-Process en L0·L2:C1.', 'Every finding links to the exact fragment that supports it, with layer, line and column. Here, the Get-Process call at L0·L2:C1.'),
            spots: [[47, 54, L('Pestaña de evidencias', 'Evidence tab'), L('Citas que respaldan cada comportamiento.', 'Citations behind each behaviour.')], [48, 70, L('Cita', 'Citation'), L('Posición exacta dentro del texto analizado.', 'Exact position in the analysed text.')]] },
          { id: 'recover', actor: MA, t: L('Recuperación de un comando codificado', 'Recovering an encoded command'),
            d: L('El caso V2-D04 usa EncodedCommand. 1A decodifica el Base64 UTF-16LE, conserva una traza por capas con desplazamientos y procedencia, y declara el caso como indeterminado o de alcance parcial cuando no puede concluir.', 'Case V2-D04 uses EncodedCommand. 1A decodes the UTF-16LE Base64, keeps a layered trace with offsets and provenance, and flags the case as indeterminate or partial when it cannot conclude.'),
            stack: ['Base64', 'UTF-16LE', L('Capas L0 · L1', 'Layers L0 · L1')], spots: [[22, 43, 'EncodedCommand', L('Comando codificado en el script original.', 'Encoded command in the original script.')], [57, 81, L('Texto recuperado', 'Recovered text'), L('Contenido decodificado sin ejecutar nada.', 'Decoded content, without running anything.')], [57, 58, L('Alcance parcial', 'Partial scope'), L('El sistema declara lo que no puede concluir.', 'The system states what it cannot conclude.')], [88, 35, L('Traza por capas', 'Layered trace'), L('Origen de cada fragmento recuperado.', 'Origin of each recovered fragment.')]] },
          { id: 'compare', actor: CMP, t: L('Tres análisis sobre el mismo script', 'Three analyses of the same script'),
            d: L('Comparar ejecuta A, B y C sobre el caso de desarrollo V2-D02. A termina con alcance parcial, B completa en 98,33 s y la respuesta de C se rechaza a los 64,91 s. En el video, la espera de inferencia está recortada (2 min 37 s reales).', 'Compare runs A, B and C on development case V2-D02. A ends with partial scope, B completes in 98.33 s and C’s response is rejected at 64.91 s. The inference wait is trimmed in the video (2 min 37 s in real time).'),
            dual: ['A', 'B · Qwen3-Coder', 'C · Qwen3-Coder + 1A'], spots: [[46, 40, 'A', L('Determinista: alcance parcial.', 'Deterministic: partial scope.')], [57, 38, 'B', L('LLM directo: completado.', 'Direct LLM: completed.')], [68, 38, 'C', L('LLM + 1A: respuesta rechazada.', 'LLM + 1A: response rejected.')]] },
          { id: 'verify', actor: L('Modo B', 'Mode B'), t: L('Predicción frente a resultado verificado', 'Prediction versus verified result'),
            d: L('El modelo propuso B01 · Descarga, pero el verificador evidence-check-v2-bounded no encontró una operación completa que lo respaldara y no conservó ninguna etiqueta. Es una observación aislada de un caso de desarrollo.', 'The model proposed B01 · Download, but the evidence-check-v2-bounded verifier did not find a complete operation to support it and kept no label. This is a single observation from a development case.'),
            stack: [L('JSON estricto', 'Strict JSON'), L('Validación de citas', 'Citation check'), L('Verificador', 'Verifier')], spots: [[73, 37, L('Predicción original', 'Original prediction'), L('Lo que propuso el modelo.', 'What the model proposed.')], [76, 50, L('Verificador', 'Verifier'), 'evidence-check-v2-bounded.'], [65, 65, L('B01 no verificado', 'B01 not verified'), L('Descartado por falta de soporte suficiente.', 'Discarded for lack of sufficient support.')]] },
          { id: 'reject', actor: L('Modo C', 'Mode C'), t: L('Respuesta que no supera la validación', 'A response that fails validation'),
            d: L('Si la salida no cumple el JSON estricto o sus citas no se pueden localizar, se registra como invalid_response. No se repara ni se reintenta.', 'If the output breaks the strict JSON contract or its citations cannot be located, it is recorded as invalid_response. It is neither repaired nor retried.'),
            spots: [[68, 42, L('Resultado C', 'Result C'), L('Respuesta rechazada.', 'Response rejected.')], [57, 81, L('Motivo', 'Reason'), L('Detalle del error de validación.', 'Details of the validation error.')]] },
          { id: 'export', actor: UI, t: L('Exportación en JSON', 'JSON export'),
            d: L('El resultado completo se descarga en JSON: configuración, límites, trazas, predicciones originales y decisiones del verificador.', 'The full result downloads as JSON: configuration, limits, traces, original predictions and verifier decisions.'),
            spots: [[6, 15, L('Configuración', 'Configuration'), L('Modelo, parámetros y versión del análisis.', 'Model, parameters and analysis version.')], [10, 51, L('Límites', 'Limits'), L('Restricciones aplicadas a la solicitud.', 'Constraints applied to the request.')]] },
          { id: 'limit', actor: UI, t: L('Límites de entrada', 'Input limits'),
            d: L('Un archivo de más de 64 KiB se rechaza antes del análisis, y el último resultado A/B/C sigue disponible.', 'A file larger than 64 KiB is rejected before analysis, and the last A/B/C result remains available.'),
            spots: [[9, 24, L('Error de tamaño', 'Size error'), L('El archivo supera el límite de 64 KiB.', 'The file exceeds the 64 KiB limit.')], [91, 32, L('Resultado anterior', 'Previous result'), L('Se conserva el último análisis.', 'The last analysis is kept.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido del producto', 'Product walkthrough'), L('Del script al resultado verificado.', 'From script to verified result.'), L('Fragmentos reales de la interfaz v0.3.0 en ejecución. Cada paso muestra una parte del flujo; los puntos señalan dónde mirar.', 'Real footage of interface v0.3.0 running. Each step shows part of the flow; the dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Inicio', 'Start')], [20, L('Estado del sistema', 'System status')], [36, L('Análisis A', 'Analysis A')], [60, L('Evidencias', 'Evidence')], [76, L('Script codificado', 'Encoded script')], [88, L('Recuperación 1A', '1A recovery')], [140, L('Comparar A/B/C', 'Compare A/B/C')], [184, L('Predicción y verificación', 'Prediction and verification')], [236, L('Respuesta rechazada', 'Rejected response')], [284, L('Exportación JSON', 'JSON export')], [324, L('Límite de 64 KiB', '64 KiB limit')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('Demostración completa.', 'Full demo.'), L('Seis minutos de uso real del prototipo, organizados por capítulos.', 'Six minutes of real use of the prototype, organised in chapters.'))}
 ${K.demo({ src: BASE + 'ps-demo.mp4', poster: BASE + 'ps-demo.webp', label: L('Demostración de PowerShell Insight AI', 'PowerShell Insight AI demo'), chapters: ch, note: L('Grabación de la versión 0.3.0 en ejecución local, sin audio. La espera de inferencia del modo Comparar está recortada.', 'Recording of version 0.3.0 running locally, without audio. The inference wait in Compare mode is trimmed.') })}`);
      }

      /* ---------------- 04 · Architecture ---------------- */
      function arch() {
        const MA = 'var(--ma)', MB = 'var(--mb)', MC = 'var(--mc)';
        const containers = {
          id: 'containers', name: L('Contenedores', 'Containers'), vb: [0, 0, 1230, 500], minw: 980,
          groups: [[480, 30, 730, 440, L('VM GCP · Ubuntu 24.04.5 · 12 vCPU / 48 GB RAM', 'GCP VM · Ubuntu 24.04.5 · 12 vCPU / 48 GB RAM'), 'ext']],
          nodes: [
            { id: 'user', x: 20, y: 85, w: 150, h: 100, c: 'person', center: 1, head: 1, t: L('Analista', 'Analyst'), s: L('Interacción humana', 'Human interaction'), i: { h: L('Analista', 'Analyst'), p: L('Pega o carga un script, elige el modo y revisa los hallazgos, sus evidencias y las decisiones del verificador.', 'Pastes or loads a script, chooses the mode and reviews findings, their evidence and the verifier’s decisions.') } },
            { id: 'web', x: 220, y: 75, w: 180, h: 110, c: 'client', center: 1, ic: 'grid', t: L('Navegador', 'Browser'), d: 'React · TypeScript · Vite', i: { h: L('Interfaz web', 'Web interface'), p: L('Editor y carga de archivos, selector A/B/C, comparación, trazas, evidencias, estado del sistema y exportación JSON.', 'Editor and file upload, A/B/C selector, comparison, traces, evidence, system status and JSON export.'), li: [L('Acceso remoto por un túnel SSH al puerto 8000', 'Remote access through an SSH tunnel to port 8000')] } },
            { id: 'api', x: 520, y: 75, w: 180, h: 110, c: 'focus', center: 1, ic: 'box', t: 'Backend', d: ['FastAPI', L('validación y orquestación', 'validation, orchestration')], i: { h: L('API y orquestación', 'API and orchestration'), p: L('FastAPI con esquemas Pydantic: valida tamaño, Unicode y estructura, controla recursos y concurrencia, y decide la ruta de cada análisis.', 'FastAPI with Pydantic schemas: validates size, Unicode and structure, controls resources and concurrency, and routes each analysis.'), li: [L('Una solicitud LLM a la vez', 'One LLM request at a time'), L('Error identificado si el proveedor no está disponible', 'An identified error if the provider is unavailable')] } },
            { id: 'bc', x: 760, y: 75, w: 180, h: 110, c: 'svc', center: 1, ic: 'shield', t: L('Ruta B/C', 'B/C path'), d: [L('preparación, validación', 'preparation, validation'), L('y verificación', 'and verification')], i: { h: L('Ruta B/C', 'B/C path'), p: L('Sanitiza el texto (los comentarios se reemplazan por espacios conservando posiciones), llama al modelo, exige JSON estricto, valida las citas y aplica el verificador de evidencias.', 'Sanitises the text (comments become spaces, keeping positions), calls the model, requires strict JSON, validates citations and applies the evidence verifier.'), li: [L('Perfil qwen3coder-v2 y digest fijo', 'qwen3coder-v2 profile and pinned digest'), L('Conserva la respuesta cruda y cada decisión', 'Keeps the raw response and every decision')] } },
            { id: 'llm', x: 1000, y: 75, w: 180, h: 110, c: 'svc', center: 1, ic: 'chip', t: 'Ollama', d: ['Qwen3-Coder 30B', L('CPU · puerto 11434', 'CPU · port 11434')], i: { h: 'Ollama · Qwen3-Coder 30B', p: L('Servidor del modelo disponible solo en 127.0.0.1:11434, sin exposición pública. Una carga en frío requiere unos 22,32 GiB libres.', 'Model server reachable only on 127.0.0.1:11434, never exposed publicly. A cold load needs about 22.32 GiB free.'), li: [L('Límite de 300 s por inferencia, sin reintentos', '300 s limit per inference, no retries')] } },
            { id: 'ctl', x: 520, y: 330, w: 180, h: 110, c: 'svc', center: 1, ic: 'flask', t: L('Controlador F4', 'F4 controller'), d: ['FREEZE · ledger', L('evaluación H1/H2', 'H1/H2 evaluation')], i: { h: L('Controlador de la fase 4', 'Phase 4 controller'), p: L('Proceso independiente de la interfaz que ejecuta la evaluación: protocolo, autorizaciones, FREEZE, ledger de llamadas, revisión H2, estadística y evidencias.', 'A process separate from the interface that runs the evaluation: protocol, authorisations, FREEZE, call ledger, H2 review, statistics and evidence.') } },
            { id: 'a', x: 760, y: 330, w: 180, h: 110, c: 'svc', center: 1, ic: 'code', t: L('Ruta A', 'A path'), d: [L('1A recuperación', '1A recovery'), L('1B reglas · sin LLM', '1B rules · no LLM')], i: { h: L('Ruta A · determinista', 'A path · deterministic'), p: L('1A: lexer y gramática acotada que decodifica Base64/UTF-16LE, concatenaciones y algunas variables, con capas, offsets y procedencia. 1B: doce reglas que reconocen subconjuntos de B01–B07.', '1A: a lexer and bounded grammar that decodes Base64/UTF-16LE, concatenation and some variables, with layers, offsets and provenance. 1B: twelve rules that recognise subsets of B01–B07.'), li: [L('Ninguna instrucción se ejecuta', 'No instruction is ever executed')] } },
            { id: 'ev', x: 1000, y: 330, w: 180, h: 110, c: 'svc', center: 1, ic: 'db', t: L('Evidencias', 'Evidence'), d: [L('FREEZE · resultados', 'FREEZE · results'), L('hashes · respaldo', 'hashes · backup')], i: { h: L('Evidencias', 'Evidence'), p: L('Registro congelado de configuración, casos, resultados y hashes, con respaldo de los datos crudos bajo acceso restringido.', 'A frozen record of configuration, cases, results and hashes, with the raw data backed up under restricted access.') } }
          ],
          edges: [
            { a: 'user', b: 'web', p: [[170, 135], [220, 135]] },
            { a: 'web', b: 'api', p: [[400, 130], [520, 130]], l: 'HTTP/JSON', lp: [460, 120] },
            { a: 'api', b: 'bc', p: [[700, 130], [760, 130]] },
            { a: 'bc', b: 'llm', p: [[940, 130], [1000, 130]] },
            { a: 'api', b: 'a', p: [[680, 185], [680, 270], [850, 270], [850, 330]], l: L('modo A', 'mode A'), lp: [765, 260] },
            { a: 'ctl', b: 'a', p: [[700, 385], [760, 385]] },
            { a: 'a', b: 'ev', p: [[940, 385], [1000, 385]] }
          ],
          legend: [['line', L('Llamada o flujo de datos', 'Call or data flow')], ['person', L('Persona', 'Person')], ['focus', L('Orquestación', 'Orchestration')]],
          flows: [
            { n: L('Análisis A', 'Analysis A'), path: ['user', 'web', 'api', 'a'] },
            { n: L('Análisis B/C', 'Analysis B/C'), path: ['user', 'web', 'api', 'bc', 'llm'] },
            { n: L('Evaluación F4', 'F4 evaluation'), path: ['ctl', 'a', 'ev'] }
          ],
          intro: { h: L('Vista de contenedores', 'Container view'), p: L('El navegador habla solo con el backend. Los motores de análisis y Ollama permanecen dentro de la máquina virtual, y el controlador de la evaluación funciona aparte de la interfaz.', 'The browser talks only to the backend. The analysis engines and Ollama stay inside the virtual machine, and the evaluation controller runs separately from the interface.') },
          note: () => L('Vista de contenedores en notación C4 adaptada. Ollama escucha solo en loopback; el acceso remoto usa un túnel SSH.', 'Container view in adapted C4 notation. Ollama listens on loopback only; remote access uses an SSH tunnel.')
        };
        const lane = (y) => y + 36;
        const N = (id, x, w, y, t, d, tint, info, extra) => Object.assign({ id, x, y: lane(y), w, h: 84, center: 1, tint, t, d, i: info }, extra || {});
        const yA = 30, yB = 190, yC = 350;
        const qInfo = { h: 'Qwen3-Coder 30B', p: L('Mismo modelo, digest, parámetros, esquema y política en B y C.', 'Same model, digest, parameters, schema and policy in B and C.') };
        const sInfo = { h: L('Sanitización común', 'Common sanitisation'), p: L('Los comentarios se sustituyen por espacios conservando posiciones, para que las citas sigan apuntando al texto original.', 'Comments are replaced with spaces while keeping positions, so citations still point to the original text.') };
        const vInfo = { h: L('Validar y verificar', 'Validate and verify'), p: L('JSON estricto, citas localizables y verificador de evidencias evidence-check-v2-bounded. Solo se publican etiquetas con soporte estructural.', 'Strict JSON, locatable citations and the evidence-check-v2-bounded verifier. Only labels with structural support are published.') };
        const flowsDiag = {
          id: 'modes', name: L('Flujo A/B/C', 'A/B/C flow'), vb: [0, 0, 1220, 510], minw: 980,
          groups: [[20, yA, 1180, 140, L('A · DETERMINISTA', 'A · DETERMINISTIC'), '', MA], [20, yB, 1180, 140, L('B · LLM DIRECTO', 'B · DIRECT LLM'), '', MB], [20, yC, 1180, 140, 'C · LLM + 1A', '', MC]],
          nodes: [
            N('a0', 40, 170, yA, L('Texto original', 'Original text'), '', MA, { h: L('Texto original', 'Original text'), p: L('El script tal como se cargó. Nunca se ejecuta.', 'The script as loaded. It is never executed.') }),
            N('a1', 270, 170, yA, L('1A · recuperación', '1A · recovery'), [L('Base64, concatenación,', 'Base64, concatenation,'), L('variables', 'variables')], MA, { h: L('1A · recuperación determinista', '1A · deterministic recovery'), p: L('Recupera el contenido ofuscado reconocible y conserva capas, offsets y procedencia.', 'Recovers recognisable obfuscated content, keeping layers, offsets and provenance.') }),
            N('a2', 500, 170, yA, L('1B · reglas', '1B · rules'), L('12 reglas B01–B07', '12 rules B01–B07'), MA, { h: L('1B · reglas', '1B · rules'), p: L('Doce reglas que reconocen subconjuntos de los siete comportamientos.', 'Twelve rules that recognise subsets of the seven behaviours.') }),
            N('a3', 960, 200, yA, L('Resultado A', 'Result A'), L('etiquetas y trazas', 'labels and traces'), MA, { h: L('Resultado A', 'Result A'), p: L('Línea base sin LLM.', 'Baseline with no LLM.') }),
            N('b0', 40, 170, yB, L('Original', 'Original'), '', MB, { h: L('Entrada de B', 'B input'), p: L('Solo el script original.', 'The original script only.') }),
            N('b1', 270, 170, yB, L('Sanitización', 'Sanitisation'), L('común', 'common'), MB, sInfo),
            N('b2', 500, 170, yB, 'Qwen3-Coder 30B', L('una solicitud', 'one request'), MB, qInfo),
            N('b3', 730, 170, yB, L('Validar + verificar', 'Validate + verify'), L('JSON · citas · evidencia', 'JSON · citations · evidence'), MB, vInfo),
            N('b4', 960, 200, yB, L('Resultado B', 'Result B'), L('propuesta y decisión', 'proposal and decision'), MB, { h: L('Resultado B', 'Result B'), p: L('Conserva la predicción original y la decisión del verificador.', 'Keeps the original prediction and the verifier’s decision.') }),
            N('c0', 40, 170, yC, L('Original + 1A', 'Original + 1A'), L('recuperación verificada', 'verified recovery'), MC, { h: L('Entrada de C', 'C input'), p: L('El original más el texto recuperado y verificado por 1A. Nunca recibe etiquetas de 1B, respuestas de B ni referencias de evaluación.', 'The original plus the text recovered and verified by 1A. It never receives 1B labels, B responses or evaluation references.') }),
            N('c1', 270, 170, yC, L('Sanitización', 'Sanitisation'), L('común', 'common'), MC, sInfo),
            N('c2', 500, 170, yC, 'Qwen3-Coder 30B', L('una solicitud', 'one request'), MC, qInfo),
            N('c3', 730, 170, yC, L('Validar + verificar', 'Validate + verify'), L('JSON · citas · evidencia', 'JSON · citations · evidence'), MC, vInfo),
            N('c4', 960, 200, yC, L('Resultado C', 'Result C'), L('propuesta y decisión', 'proposal and decision'), MC, { h: L('Resultado C', 'Result C'), p: L('Misma estructura que B, para que la única diferencia sea la entrada.', 'Same structure as B, so the input is the only difference.') })
          ],
          edges: [
            { a: 'a0', b: 'a1', p: [[210, 108], [270, 108]] }, { a: 'a1', b: 'a2', p: [[440, 108], [500, 108]] }, { a: 'a2', b: 'a3', p: [[670, 108], [960, 108]] },
            { a: 'b0', b: 'b1', p: [[210, 268], [270, 268]] }, { a: 'b1', b: 'b2', p: [[440, 268], [500, 268]] }, { a: 'b2', b: 'b3', p: [[670, 268], [730, 268]] }, { a: 'b3', b: 'b4', p: [[900, 268], [960, 268]] },
            { a: 'c0', b: 'c1', p: [[210, 428], [270, 428]] }, { a: 'c1', b: 'c2', p: [[440, 428], [500, 428]] }, { a: 'c2', b: 'c3', p: [[670, 428], [730, 428]] }, { a: 'c3', b: 'c4', p: [[900, 428], [960, 428]] },
            { a: 'a1', b: 'c0', ev: 1, p: [[300, 150], [300, 170], [240, 170], [240, 368], [180, 368], [180, 386]] }
          ],
          legend: [['', L('A · determinista', 'A · deterministic'), MA], ['', L('B · LLM directo', 'B · direct LLM'), MB], ['', 'C · LLM + 1A', MC], ['ev', L('Recuperación 1A enviada a C', '1A recovery sent to C')]],
          flows: [
            { n: L('Ruta A', 'A path'), path: ['a0', 'a1', 'a2', 'a3'] },
            { n: L('Ruta B', 'B path'), path: ['b0', 'b1', 'b2', 'b3', 'b4'] },
            { n: L('Ruta C', 'C path'), path: ['a1', 'c0', 'c1', 'c2', 'c3', 'c4'] }
          ],
          intro: { h: L('Una sola variable entre B y C', 'A single variable between B and C'), p: L('B y C comparten modelo, política, esquema, sanitización, verificador y parámetros. La única diferencia prevista es que C recibe también el texto recuperado por 1A.', 'B and C share the model, policy, schema, sanitisation, verifier and parameters. The only intended difference is that C also receives the text recovered by 1A.') },
          note: () => L('Si B y C usaran modelos o validaciones distintas, una mejora no podría atribuirse a la recuperación previa.', 'If B and C used different models or validation, an improvement could not be attributed to prior recovery.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Separar la interfaz, el análisis y la evaluación.', 'Keeping the interface, the analysis and the evaluation apart.'), L('Selecciona un componente para ver su responsabilidad o reproduce un flujo.', 'Select a component to see its responsibility, or play a flow.'))}
 ${K.arch([containers, flowsDiag])}`);
      }

      /* ---------------- 05 · Method ---------------- */
      function method() {
        const camps = [
          ['1', '', L('Detenida', 'Stopped'), L('La verificación previa rechazó la configuración de memoria del sistema (vm.overcommit_memory=1) antes de generar. Sin llamadas al modelo.', 'The pre-flight check rejected the system’s memory setting (vm.overcommit_memory=1) before generating. No model calls.')],
          ['2', '', L('Detenida', 'Stopped'), L('En una VM E2, la primera solicitud B agotó los 300 s. El intento quedó registrado, sin reintento.', 'On an E2 VM, the first B request hit the 300 s limit. The attempt was recorded, with no retry.')],
          ['3', 'ok', L('Definitiva', 'Final'), L('En una n2-custom-12 (12 vCPU, 48 GB, Ubuntu 24.04.5, Ollama 0.40.16): 48 registros, 16 de A y 32 del LLM, sin timeouts.', 'On an n2-custom-12 (12 vCPU, 48 GB, Ubuntu 24.04.5, Ollama 0.40.16): 48 records, 16 from A and 32 from the LLM, with no timeouts.')]
        ];
        const path = [
          ['Local', L('Exploración, desarrollo y primeras pruebas con recursos limitados.', 'Exploration, development and first tests on limited resources.')],
          ['AWS EC2', L('Linux, Ollama y controles de recursos; ajustes de memoria, permisos y contexto.', 'Linux, Ollama and resource controls; memory, permission and context fixes.')],
          ['GCP E2', L('Migración a Google Cloud al perder la instancia original. Una inferencia agotó el plazo.', 'Moved to Google Cloud when the original instance became unavailable. One inference timed out.')],
          ['GCP N2', L('12 vCPU y 48 GB de RAM. La evaluación final se completó sin timeouts.', '12 vCPUs and 48 GB of RAM. The final evaluation completed with no timeouts.')]
        ];
        const models = [
          [L('Piloto v1', 'Pilot v1'), 'Qwen2.5-Coder 7B', L('No aprobado: 4 de 7 etiquetas exactas frente a las 5 exigidas.', 'Not approved: 4 of 7 exact labels against the 5 required.')],
          [L('Piloto v2', 'Pilot v2'), 'Qwen3.5 4B', L('Inconcluso: se detuvo por margen de memoria.', 'Inconclusive: stopped on memory margin.')],
          [L('Exploración', 'Exploration'), 'Gemini (API)', L('Pruebas detenidas por errores HTTP; la comparación quedó fuera del alcance.', 'Tests stopped on HTTP errors; the comparison was left out of scope.')],
          [L('Exploración', 'Exploration'), 'Gemma 4', L('No apto con el perfil diagnóstico definido.', 'Not suitable under the defined diagnostic profile.')],
          [L('Exploratorio', 'Exploratory'), 'Qwen2.5-Coder 14B', L('Adoptado de forma provisional para el prototipo.', 'Adopted provisionally for the prototype.')],
          [L('Final', 'Final'), 'Qwen3-Coder 30B', L('Modelo de la evaluación definitiva.', 'Model for the final evaluation.')]
        ];
        return K.section('method', `${K.head('method', L('Metodología experimental', 'Experimental method'), L('Un experimento definido antes de ver los resultados.', 'An experiment defined before seeing the results.'), L('Las hipótesis, los casos, el prompt y los criterios se congelaron antes de la campaña definitiva. Cada llamada al modelo se registró antes de enviarse y no hubo reintentos.', 'The hypotheses, cases, prompt and criteria were frozen before the final campaign. Every model call was logged before it was sent, and there were no retries.'))}
 <div class="ps-hyp">
  <div class="ck-reveal"><b>H1</b><h3>${L('Identificación de comportamientos', 'Behaviour identification')}</h3><p>${L('C obtiene un micro-F1 mayor que B sobre las etiquetas B01–B07 publicadas.', 'C achieves a higher micro-F1 than B on the published B01–B07 labels.')}</p></div>
  <div class="ck-reveal"><b>H2</b><h3>${L('Respaldo de las explicaciones', 'Support behind explanations')}</h3><p>${L('C produce menos afirmaciones no respaldadas que B, medidas por unidad de análisis.', 'C produces fewer unsupported claims than B, measured per analysis unit.')}</p></div>
 </div>
 ${K.metrics([[16, 0, '', L('casos reservados: 14 con referencia determinada y 2 indeterminados', 'held-out cases: 14 with a determined reference and 2 indeterminate'), L('Conjunto de evaluación', 'Evaluation set')], [17, 0, '', L('etiquetas positivas en los casos determinados', 'positive labels in the determined cases'), L('Referencia', 'Reference')], [8, 0, '', L('casos con recuperación 1A relevante y 8 sin ella', 'cases with relevant 1A recovery and 8 without'), L('Balance', 'Balance')], [32, 0, '', L('solicitudes al LLM: 16 de B y 16 de C', 'LLM requests: 16 from B and 16 from C'), L('Campaña definitiva', 'Final campaign')]])}
 <div class="ps-ctl">
  <div class="ck-reveal"><h3>${L('Controles del experimento', 'Experimental controls')}</h3><ul>
   <li>${L('<strong>Una sola variable:</strong> mismo modelo, parámetros, esquema y presupuesto de contexto en B y C.', '<strong>A single variable:</strong> same model, parameters, schema and context budget in B and C.')}</li>
   <li>${L('<strong>Sin fuga de información:</strong> C recibe la recuperación de 1A, nunca las etiquetas de 1B ni las referencias.', '<strong>No leakage:</strong> C receives the 1A recovery, never the 1B labels or the references.')}</li>
   <li>${L('<strong>FREEZE</strong> del protocolo, los casos y los hashes antes de la primera inferencia.', '<strong>FREEZE</strong> of the protocol, cases and hashes before the first inference.')}</li>
   <li>${L('<strong>Ledger</strong> persistido antes de cada llamada; sin reintentos ni reparación del JSON.', '<strong>Ledger</strong> written before every call; no retries and no JSON repair.')}</li>
   <li>${L('<strong>Límite de 300 s</strong> por inferencia: un timeout detiene la campaña en lugar de repetirse.', '<strong>300 s limit</strong> per inference: a timeout stops the campaign instead of being repeated.')}</li>
  </ul></div>
  <div class="ck-reveal"><h3>${L('Campañas de la fase 4', 'Phase 4 campaigns')}</h3><div class="ps-camp">${camps.map(([n, c, s, d]) => `<div class="${c}"><span>${n}</span><h4>${L('Campaña', 'Campaign')} ${n}<em>${s}</em></h4><p>${d}</p></div>`).join('')}</div></div>
 </div>
 <div class="ps-path ck-reveal"><h3>${L('De las pruebas locales a la infraestructura final', 'From local tests to the final infrastructure')}</h3><ol>${path.map(([t, d]) => `<li><b>${t}</b><p>${d}</p></li>`).join('')}</ol></div>
 <div class="ps-models">
  <div class="ck-reveal"><h3>${L('Exploración de modelos', 'Model exploration')}</h3><table><thead><tr><th>${L('Etapa', 'Stage')}</th><th>${L('Modelo', 'Model')}</th><th>${L('Resultado', 'Outcome')}</th></tr></thead><tbody>${models.map(([s, m, r], i) => `<tr${i === models.length - 1 ? ' class="is-final"' : ''}><td>${s}</td><td>${m}</td><td>${r}</td></tr>`).join('')}</tbody></table></div>
  <aside class="ps-crit ck-reveal"><small>${L('Modelo adoptado', 'Adopted model')}</small><h3>Qwen3-Coder 30B</h3><ul><li>${L('Interpretación de código', 'Code understanding')}</li><li>${L('Respuestas estructuradas', 'Structured output')}</li><li>${L('Ejecución local con Ollama', 'Local execution with Ollama')}</li><li>${L('Recursos y latencia aceptables', 'Acceptable resources and latency')}</li></ul><p>${L('Una selección operativa, no una superioridad científica demostrada.', 'An operational choice, not proven scientific superiority.')}</p></aside>
 </div>`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const h2 = [['B', 'var(--mb)', 75, [9, 47, 10, 9], 25.3], ['C', 'var(--mc)', 125, [8, 99, 14, 4], 14.4]];
        const cats = [[L('Sustentada individualmente', 'Individually supported'), 'var(--ok)'], [L('Sustentada por contexto citado', 'Supported by cited context'), 'color-mix(in srgb,var(--ok) 45%,var(--card))'], [L('Insuficiente', 'Insufficient'), 'var(--few)'], [L('Contradictoria', 'Contradictory'), 'var(--err)']];
        return K.section('results', `${K.head('results', L('Resultados experimentales', 'Experimental results'), L('Ninguna hipótesis obtuvo respaldo.', 'Neither hypothesis was supported.'), L('En los 16 casos reservados ningún modo publicó etiquetas correctas. El modelo propuso 19 etiquetas y el verificador las descartó todas, así que el resultado describe el pipeline completo, no solo al modelo.', 'Across the 16 held-out cases no mode published correct labels. The model proposed 19 labels and the verifier discarded all of them, so the result describes the whole pipeline, not the model alone.'))}
 ${K.metrics([[0, 2, '', L('micro-F1 en los modos A, B y C', 'micro-F1 in modes A, B and C'), 'H1', dec(0, 2)], [19, 0, '', L('etiquetas propuestas por el modelo; 0 publicadas', 'labels proposed by the model; 0 published'), L('Verificador', 'Verifier')], [-0.033, 3, '', L('afirmaciones no respaldadas por unidad, C frente a B (p = 0,50)', 'unsupported claims per unit, C versus B (p = 0.50)'), 'H2', dec(-0.033, 3)], [48, 0, '', L('registros de la campaña definitiva, sin timeouts', 'records in the final campaign, with no timeouts'), L('Operación', 'Operation')]])}
 <div class="ps-res ck-grow">
  <div class="ps-funnel ck-reveal"><h3>${L('Etiquetas propuestas y publicadas', 'Proposed and published labels')}</h3>
   <div class="ps-fl" role="img" aria-label="${L('B propuso 13 etiquetas', 'B proposed 13 labels')}"><span>${L('B propuso', 'B proposed')}</span><div class="trk"><div class="fill" style="--v:68.4%;--c:var(--mb)"></div></div><b>13</b></div>
   <div class="ps-fl" role="img" aria-label="${L('C propuso 6 etiquetas', 'C proposed 6 labels')}"><span>${L('C propuso', 'C proposed')}</span><div class="trk"><div class="fill" style="--v:31.6%;--c:var(--mc)"></div></div><b>6</b></div>
   <div class="ps-gate">${K.svgIcon('filter')}<span>${L('Verificador', 'Verifier')} <code>evidence-check-v2-bounded</code></span></div>
   <div class="ps-fl zero" role="img" aria-label="${L('0 etiquetas publicadas', '0 labels published')}"><span>${L('Publicadas', 'Published')}</span><div class="trk"></div><b>0</b></div>
   <p class="ps-cap">${L('El verificador exige que cada cita incluya una operación completa dentro de los patrones que sabe comprobar. No se sabe cuáles de las 19 propuestas eran correctas, y el protocolo no permitía recuperarlas después.', 'The verifier requires each citation to include a complete operation within the patterns it can check. It is unknown which of the 19 proposals were correct, and the protocol did not allow recovering them afterwards.')}</p>
  </div>
  <div class="ck-reveal"><h3 style="font-size:16px;margin:0 0 12px">${L('H1 · 14 casos determinados, 17 etiquetas positivas', 'H1 · 14 determined cases, 17 positive labels')}</h3>
   <table class="ps-tbl"><thead><tr><th>${L('Modo', 'Mode')}</th><th>TP</th><th>FP</th><th>FN</th><th>Micro-F1</th><th>${L('No utilizables', 'Unusable')}</th></tr></thead><tbody>
    ${[['A', 'var(--ma)', 0], ['B', 'var(--mb)', 0], ['C', 'var(--mc)', 4]].map(([m, c, u]) => `<tr><td><span class="m" style="--c:${c}"><i></i>${m}</span></td><td>0</td><td>0</td><td>17</td><td>${dec(0, 2)}</td><td>${u}</td></tr>`).join('')}
   </tbody></table>
   <p class="ps-cap">${L('Diferencia C − B = 0,00 (p unilateral = 1,00). La precisión no se puede calcular sin etiquetas publicadas. Las cuatro respuestas no utilizables de C fueron invalid_response; su causa no quedó confirmada.', 'Difference C − B = 0.00 (one-sided p = 1.00). Precision cannot be computed without published labels. C’s four unusable responses were invalid_response; their cause was not confirmed.')}</p>
  </div>
 </div>
 <div class="ps-h2 ck-grow ck-reveal"><h3>${L('H2 · 200 afirmaciones revisadas', 'H2 · 200 claims reviewed')}</h3>
  <div class="ps-h2-rows">${h2.map(([m, c, tot, parts, frac]) => `<div class="ps-h2-row" role="img" aria-label="${m}: ${parts.map((v, k) => `${cats[k][0]} ${v}`).join(', ')}"><span><b class="m" style="color:${c}">${L('Modo', 'Mode')} ${m}</b><small>${tot} ${L('afirmaciones', 'claims')}</small></span><div class="ps-seg">${parts.map((v, k) => `<i data-grow style="--w:${(v / tot * 100).toFixed(2)}%;--c:${cats[k][1]}" title="${cats[k][0]}: ${v}"></i>`).join('')}</div><b>${pct(frac, 1)}<small>${L('no respaldadas', 'unsupported')}</small></b></div>`).join('')}</div>
  <ul class="ps-key">${cats.map(([n, c]) => `<li><i style="--c:${c}"></i>${n}</li>`).join('')}</ul>
  <p class="ps-cap">${L('Las insuficientes y contradictorias cuentan como no respaldadas: 19 de 75 en B y 18 de 125 en C. La proporción de C es menor, pero también produjo muchas más afirmaciones; el contraste principal, por unidad y en 13 bloques, fue −0,033 (p = 0,50; Holm 1,00). La revisión la hizo una sola persona, sin cegamiento.', 'Insufficient and contradictory claims count as unsupported: 19 of 75 in B and 18 of 125 in C. C’s share is lower, but it also produced many more claims; the main contrast, per unit across 13 blocks, was −0.033 (p = 0.50; Holm 1.00). One person did the review, without blinding.')}</p>
 </div>
 <div class="ps-ops">
  <div class="ck-reveal"><h3>${L('Rendimiento en CPU', 'CPU performance')}</h3>
   ${K.bars('', [[L('Mediana por llamada', 'Median per call'), 41.2, 'var(--dn-fill)', dec(41.2, 1) + ' s'], [L('Máximo por llamada', 'Maximum per call'), 95.3, 'var(--mb)', dec(95.3, 1) + ' s'], [L('Plazo por inferencia', 'Per-inference limit'), 300, 'var(--busy)', '300 s']], 300, L('Mediana 41,2 s, máximo 95,3 s, límite 300 s', 'Median 41.2 s, maximum 95.3 s, limit 300 s'))}
   <p class="ps-cap">${L('Las 32 solicitudes al LLM y los 16 análisis A se completaron en unos 25 minutos, con Qwen3-Coder 30B en CPU.', 'The 32 LLM requests and the 16 A analyses completed in about 25 minutes, with Qwen3-Coder 30B on CPU.')}</p></div>
  <div class="ck-reveal"><h3>${L('Validación del software', 'Software validation')}</h3>
   <div class="ps-tests">
    <div><b>${num(779)}</b><span>Backend · Pytest</span><small>${L('API, recursos, controlador y rutas B/C simuladas.', 'API, resources, controller and simulated B/C paths.')}</small></div>
    <div><b>${num(141)}</b><span>Frontend · Vitest</span><small>${L('Componentes y servicios; compilación correcta.', 'Components and services; build passes.')}</small></div>
    <div><b>${num(11)}</b><span>${L('Integración', 'Integration')}</span><small>${L('HTTP y React con A real y transporte B/C simulado.', 'HTTP and React with real A and simulated B/C transport.')}</small></div>
    <div><b>${num(117)}</b><span>${L('Escenarios en navegador', 'Browser scenarios')}</span><small>${L('Chromium: recorrido general, zoom al 200 % y comparación.', 'Chromium: general walkthrough, 200% zoom and comparison.')}</small></div>
   </div>
   <p class="ps-cap">${L('Las pruebas de B y C usan un proveedor simulado: verifican contratos y funcionamiento, no la calidad del modelo.', 'B and C tests use a simulated provider: they check contracts and behaviour, not model quality.')}</p></div>
 </div>
 <div class="ps-concl">
  <div class="ck-reveal"><h3>${L('Qué mostró la evaluación', 'What the evaluation showed')}</h3><ul>
   <li>${L('No se observó evidencia suficiente de que C mejore sobre B <strong>en este escenario</strong>; no demuestra que la recuperación carezca de utilidad en otros contextos.', 'There was not enough evidence that C improves on B <strong>in this setting</strong>; it does not show that recovery is useless elsewhere.')}</li>
   <li>${L('El verificador, no solo el modelo, decide qué llega a la interfaz: reducir falsos positivos también puede anular la sensibilidad.', 'The verifier, not just the model, decides what reaches the interface: cutting false positives can also cancel out sensitivity.')}</li>
   <li>${L('Encontrar una cita literal no equivale a justificar una afirmación.', 'Finding a literal quote is not the same as justifying a claim.')}</li></ul></div>
  <div class="ck-reveal"><h3>${L('Alcance', 'Scope')}</h3><ul>
   <li>${L('16 casos construidos para el estudio; no representan todos los scripts PowerShell.', '16 cases built for the study; they do not represent every PowerShell script.')}</li>
   <li>${L('Referencias y revisión H2 a cargo de una sola persona.', 'References and H2 review by a single person.')}</li>
   <li>${L('La integración con MITRE ATT&amp;CK y la comparación con Gemini quedaron fuera del MVP.', 'MITRE ATT&amp;CK integration and the Gemini comparison were left out of the MVP.')}</li></ul></div>
  <div class="ck-reveal"><h3>${L('Trabajo futuro', 'Future work')}</h3><ul>
   <li>${L('Evaluar de forma independiente la cobertura del verificador.', 'Evaluate the verifier’s coverage independently.')}</li>
   <li>${L('Investigar las cuatro respuestas inválidas de C.', 'Investigate C’s four invalid responses.')}</li>
   <li>${L('Más diversidad de casos y una segunda persona evaluadora.', 'More diverse cases and a second reviewer.')}</li></ul></div>
 </div>
 <p class="ps-quote ck-reveal">${L('Un sistema de análisis con IA debe evaluarse tanto por lo que propone como por lo que puede verificar.', 'An AI analysis system should be judged by what it can verify as much as by what it proposes.')}</p>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Recuperar sin ejecutar', 'Recovering without executing'), heads,
            p: L('Un LLM puede afirmar que decodificó un contenido sin haberlo hecho, y ejecutar el script para observarlo no era una opción.', 'An LLM can claim to have decoded content without doing so, and running the script to observe it was not an option.'),
            d: L('Un lexer y una gramática acotada recuperan Base64 UTF-16LE de EncodedCommand, concatenaciones y algunas variables, con presupuesto de trabajo y registro de capas, offsets y procedencia.', 'A lexer and a bounded grammar recover UTF-16LE Base64 from EncodedCommand, concatenation and some variables, with a work budget and a record of layers, offsets and provenance.'),
            w: L('Separar lo que recupera el sistema de lo que declara el modelo permite comprobar cada cita.', 'Separating what the system recovers from what the model claims makes every citation checkable.') },
          { who: 'mine', t: L('Memoria en Linux', 'Memory on Linux'), heads,
            p: L('La contabilidad de memoria se comportaba distinto en Windows y en Linux, y la admisión de solicitudes dependía de ella.', 'Memory accounting behaved differently on Windows and Linux, and request admission depended on it.'),
            d: L('Lectura de cgroups y RSS con una política consciente del overcommit de Linux, que rechaza la solicitud de forma segura cuando las medidas están incompletas.', 'Reading cgroups and RSS with a policy aware of Linux overcommit, which safely rejects the request when measurements are incomplete.'),
            w: L('La compatibilidad incluye el comportamiento real del sistema operativo, no solo que pasen las mismas pruebas.', 'Compatibility includes the operating system’s real behaviour, not just passing the same tests.') },
          { who: 'mine', t: L('Almacén de modelos de Ollama', 'Ollama model store'), heads,
            p: L('El usuario SSH no podía leer el almacén de modelos de Ollama, y había que verificar el modelo antes de cada campaña.', 'The SSH user could not read the Ollama model store, and the model had to be verified before each campaign.'),
            d: L('Binding explícito del sistema de archivos y consultas de metadatos de solo lectura. No se ampliaron permisos ni se leyeron los pesos.', 'An explicit filesystem binding and read-only metadata queries. Permissions were not widened and the weights were never read.'),
            w: L('Es posible verificar recursos sin comprometer la separación de privilegios.', 'Resources can be verified without compromising privilege separation.') },
          { who: 'team', t: L('Presupuesto de contexto', 'Context budget'), heads,
            p: L('Se rechazaban solicitudes de tamaño medio porque se comparaban bytes como si fueran tokens.', 'Medium-sized requests were rejected because bytes were compared as if they were tokens.'),
            d: L('Corrección CTX-01: una cota de 0,5 tokens por byte calibrada solo con casos de desarrollo y verificación posterior, sin recortar la entrada.', 'CTX-01 fix: a bound of 0.5 tokens per byte, calibrated only on development cases and verified afterwards, without truncating input.'),
            w: L('Los límites deben usar las unidades del proveedor; una regla conservadora puede bloquear cargas válidas.', 'Limits must use the provider’s units; a conservative rule can block valid workloads.') },
          { who: 'team', t: L('Timeout en la campaña 2', 'Timeout in campaign 2'), heads,
            p: L('La primera inferencia de la campaña 2 agotó los 300 s en una VM E2.', 'The first inference of campaign 2 hit 300 s on an E2 VM.'),
            d: L('Se detuvo la campaña y el intento quedó consumido, sin reintento. Después se usó una VM más rápida y un calentamiento de desarrollo antes del nuevo FREEZE.', 'The campaign stopped and the attempt was consumed, with no retry. A faster VM and a development warm-up were then used before the new FREEZE.'),
            w: L('Un experimento fiable conserva los fallos y cambia el entorno solo con decisiones prospectivas.', 'A reliable experiment keeps its failures and changes the environment only through forward-looking decisions.') },
          { who: 'team', t: L('Migración de AWS a Google Cloud', 'Moving from AWS to Google Cloud'), heads,
            p: L('La instancia de AWS EC2 dejó de estar disponible antes de la campaña definitiva.', 'The AWS EC2 instance became unavailable before the final campaign.'),
            d: L('Migración a Google Cloud Compute Engine, documentando versiones, hardware y hashes antes de congelar el experimento.', 'Migration to Google Cloud Compute Engine, documenting versions, hardware and hashes before freezing the experiment.'),
            w: L('La infraestructura también es una variable experimental que debe declararse.', 'Infrastructure is also an experimental variable that has to be declared.') },
          { who: 'team', t: L('Un verificador demasiado estrecho', 'A verifier that was too narrow'), heads,
            p: L('El verificador descartó todas las etiquetas candidatas en la evaluación definitiva.', 'The verifier discarded every candidate label in the final evaluation.'),
            d: L('Se conservaron los resultados congelados y se reportó la limitación. El filtro no se ajustó después de ver los datos.', 'The frozen results were kept and the limitation was reported. The filter was not adjusted after seeing the data.'),
            w: L('Un filtro que reduce falsos positivos también puede anular la sensibilidad si su cobertura es demasiado estrecha.', 'A filter that reduces false positives can also cancel out sensitivity if its coverage is too narrow.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Dificultades reales y cómo se resolvieron.', 'Real difficulties and how they were solved.'), L('Cada incidente quedó documentado y los cambios se hicieron antes de una nueva campaña congelada.', 'Every incident was documented, and changes were made before a new frozen campaign.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['code', L('Recuperación determinista 1A', 'Deterministic recovery (1A)'), L('Lexer, expresiones, variables, decodificación de EncodedCommand y presupuesto de trabajo, con pruebas de variantes y documentación técnica.', 'Lexer, expressions, variables, EncodedCommand decoding and work budget, with variant tests and technical documentation.'), ['Python', 'Pytest', 'Base64 · UTF-16LE']],
          ['shield', L('Detección de comportamientos 1B', 'Behaviour detection (1B)'), L('Extracción, reglas y motor de detección, con pruebas de reglas, contrato, seguridad e integración.', 'Extraction, rules and detection engine, with rule, contract, security and integration tests.'), [L('12 reglas', '12 rules'), 'B01–B07']],
          ['flask', L('Diseño del piloto y del dataset', 'Pilot and dataset design'), L('Estructura inicial del proyecto, selección del dataset, plan del piloto y primera evaluación del LLM: cliente, prompt, esquema, verificación literal de citas y scripts de evaluación.', 'Initial project structure, dataset selection, pilot plan and first LLM evaluation: client, prompt, schema, literal citation check and evaluation scripts.'), ['Ollama', 'Pydantic', L('Piloto v1 y v2', 'Pilot v1 and v2')]],
          ['filter', L('Capa de control del LLM', 'LLM control layer'), L('Refactorización de la sanitización, la estrategia de análisis y la verificación de evidencias, con pruebas de regresión para Qwen3-Coder.', 'Refactoring of sanitisation, analysis strategy and evidence checking, with regression tests for Qwen3-Coder.'), ['Qwen3-Coder', L('Regresión', 'Regression')]],
          ['cloud', L('Infraestructura Linux de la fase 4', 'Phase 4 Linux infrastructure'), L('Medición de recursos con cgroups y RSS, binding del almacén de modelos de Ollama, integración local final y evidencias publicables de la ejecución.', 'Resource measurement with cgroups and RSS, Ollama model store binding, final local integration and publishable run evidence.'), ['Linux', 'AWS EC2', 'Ollama']],
          ['grid', L('Calidad del frontend', 'Frontend quality'), L('Pruebas del cliente HTTP (errores, regresiones y contrato) y de los componentes de resultados y detalle de verificación.', 'Tests for the HTTP client (errors, regressions and contract) and for the results and verification detail components.'), ['React', 'Vitest', 'Testing Library']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Trabajé en el núcleo determinista, en el diseño inicial del experimento y en la infraestructura y las pruebas que permitieron ejecutarlo.', 'I worked on the deterministic core, the initial experiment design, and the infrastructure and tests that made it possible to run.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('El perfil del verificador, la corrección CTX-01, el protocolo y la ejecución de la campaña definitiva, la evaluación de H1 y H2 y el diseño visual de la interfaz los desarrollaron otros integrantes del equipo. La pregunta de investigación, la arquitectura y las conclusiones se construyeron en conjunto.', 'The verifier profile, the CTX-01 fix, the protocol and run of the final campaign, the H1 and H2 evaluation and the interface’s visual design were built by other team members. The research question, the architecture and the conclusions were developed together.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Informe y presentación.', 'Report and presentation.'), '')}
 ${K.docs(window.PS_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Jacobo Díaz', 'Karol Estupiñán', 'María Isabel García'])}
 ${K.links([['https://github.com/Eliza-05/powershell-insight-ai', L('Repositorio', 'Repository')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });
    }
  };
})();
