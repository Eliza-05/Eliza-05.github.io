/* SecureDeps case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/securedeps/';
  window.CaseSpecs = window.CaseSpecs || {};

  window.CaseSpecs.securedeps = {
    base: BASE,
    cls: 'ck-sd',

    hero: K => `<img src="${BASE}sd-hero.webp" width="1600" height="834" alt="${K.L('Dashboard público de SecureDeps: cinco vulnerabilidades detectadas, cero PR pendientes, cinco validados y MTTR promedio', 'SecureDeps public dashboard: five vulnerabilities detected, zero pending PRs, five validated and the average MTTR')}" fetchpriority="high" decoding="async"><div class="ck-hero-mark"><span class="ck-live" aria-hidden="true"></span><div><div class="ck-logo">${mark()}<span>Secure<b>Deps</b></span></div><small>${K.L('DETECTA · CORRIGE · VALIDA', 'DETECT · FIX · VALIDATE')}</small></div></div>`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Pipeline', 'Pipeline')], ['demo', 'Demo'],
      ['cycle', L('Remediación', 'Remediation')], ['architecture', L('Arquitectura', 'Architecture')],
      ['hardening', L('Controles', 'Controls')], ['results', L('Resultados', 'Results')],
      ['engineering', L('Ingeniería', 'Engineering')], ['contribution', L('Contribución', 'Contribution')],
      ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L } = K;
      return [problem(), walk(), demo(), cycle(), arch(), hardening(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const gap = [
          [L('Herramientas tradicionales', 'Traditional tools'), [L('Detectan la vulnerabilidad', 'Detect the vulnerability'), L('Alertan al equipo', 'Alert the team')], [L('La corrección queda manual', 'The fix stays manual'), L('No miden el tiempo de respuesta', 'Response time is not measured')]],
          ['SecureDeps', [L('Detecta en cada push', 'Detects on every push'), L('Abre el PR con la corrección', 'Opens the PR with the fix'), L('Lo valida con pruebas y un gate', 'Validates it with tests and a gate'), L('Mide el MTTR', 'Measures MTTR')], []]
        ];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Detectar una vulnerabilidad ya no es suficiente: hay que corregirla rápido.', 'Detecting a vulnerability is no longer enough: it has to be fixed fast.')}</h2>
   <p class="ck-lead ck-reveal">${L('El software moderno depende de librerías de terceros, y la mayoría de herramientas de análisis de dependencias se limitan a alertar. Entre el aviso y la versión corregida en producción, la corrección sigue siendo un proceso manual que puede tardar semanas.', 'Modern software depends on third-party libraries, and most dependency analysis tools stop at an alert. Between the advisory and the patched version in production, the fix is still a manual process that can take weeks.')}</p>
   <p class="ck-quote ck-reveal">${L('Que el pipeline no solo detecte: que actúe.', 'A pipeline that does not only detect, but acts.')}</p>
  </div>
  <figure class="sd-gap ck-reveal" aria-label="${L('Comparación entre herramientas tradicionales y SecureDeps', 'Traditional tools compared with SecureDeps')}">
   ${gap.map(([t, yes, no], i) => `<div class="sd-gap-col${i ? ' is-sd' : ''}"><h3>${t}</h3><ul>${yes.map(y => `<li class="sd-y">${y}</li>`).join('')}${no.map(n => `<li class="sd-x">${n}</li>`).join('')}</ul></div>`).join('')}
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto del curso de seguridad de la Escuela Colombiana de Ingeniería (2026), desarrollado por un equipo de <strong>cuatro integrantes</strong> y presentado como artículo de investigación aplicada.', 'A security course project at Escuela Colombiana de Ingeniería (2026), developed by a team of <strong>four</strong> and presented as an applied research paper.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Cerrar la brecha entre detección y remediación de vulnerabilidades en dependencias, sin infraestructura dedicada y con una métrica que mostrara el efecto.', 'Close the gap between detecting and fixing dependency vulnerabilities, without dedicated infrastructure and with a metric that showed the effect.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Construí cinco workflows de GitHub Actions: análisis de dependencias con Trivy, remediación automática con PR, validación con un Security Gate, detección de secretos y análisis estático, más un dashboard público de MTTR.', 'I built five GitHub Actions workflows: dependency scanning with Trivy, automatic remediation through a PR, validation with a Security Gate, secret detection and static analysis, plus a public MTTR dashboard.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('En los ciclos de demostración, el pipeline llevó cuatro CVE reales de la detección a un PR validado con un <strong>MTTR promedio de 2,2 minutos</strong>, y la aplicación de prueba quedó con cuatro correcciones OWASP cubiertas por nueve pruebas.', 'In the demo cycles, the pipeline took four real CVEs from detection to a validated PR with an <strong>average MTTR of 2.2 minutes</strong>, and the test app ended up with four OWASP fixes covered by nine tests.')}</p></div>
 </div>`);
      }

      /* ---------------- 02 · Pipeline walkthrough ---------------- */
      function walk() {
        const SEQ = L('Pipeline secuencial', 'Sequential pipeline'), PAR = L('Pista paralela', 'Parallel track'), OUT = L('Resultado', 'Outcome');
        const steps = [
          { id: 'sca', actor: 'WF1', t: L('Escaneo de dependencias con Trivy', 'Dependency scan with Trivy'),
            d: L('Cada push a main dispara el escaneo. Trivy, instalado con verificación GPG, revisa las dependencias de la aplicación y genera tabla, JSON, SARIF y un SBOM CycloneDX en una sola pasada. Después corren las pruebas de la aplicación.', 'Every push to main triggers the scan. Trivy, installed with GPG verification, checks the app’s dependencies and produces a table, JSON, SARIF and a CycloneDX SBOM in one pass. The application tests run afterwards.'),
            stack: ['sca-scan.yml', 'Trivy', 'pytest'], spots: [[30, 53, 'sca-scan.yml', L('Disparado por el push a main.', 'Triggered by the push to main.')], [27, 69, L('Escaneo de vulnerabilidades', 'Vulnerability scan'), L('Trivy sobre ./app.', 'Trivy over ./app.')], [62, 69, L('Pruebas de la aplicación', 'Application tests'), L('Corren después del escaneo.', 'Run after the scan.')], [73, 39, 'Artifacts', L('Informe JSON y SBOM, 30 días.', 'JSON report and SBOM, 30 days.')]] },
          { id: 'remediacion', actor: 'WF2', t: L('Remediación automática', 'Automatic remediation'),
            d: L('Al terminar el escaneo, el segundo workflow descarga el informe, actualiza el manifiesto con las versiones seguras y registra la hora de detección. El resumen del job lista las cinco correcciones aplicadas.', 'When the scan finishes, the second workflow downloads the report, updates the manifest with the safe versions and records the detection time. The job summary lists the five fixes applied.'),
            stack: ['remediate.py', 'metrics.py'], spots: [[30, 14, L('Job completado', 'Job finished'), L('Encadenado con workflow_run.', 'Chained with workflow_run.')], [33, 43, L('Resumen del job', 'Job summary'), L('Generado por el propio pipeline.', 'Written by the pipeline itself.')], [42, 62, L('Cinco correcciones', 'Five fixes'), L('Cuatro CVE y un ajuste de compatibilidad.', 'Four CVEs and one compatibility bump.')]] },
          { id: 'pr', actor: 'WF2', t: L('PR de corrección hacia develop', 'Fix PR into develop'),
            d: L('El pipeline crea una rama fix/securedeps-auto-remediation con el número de ejecución y abre el PR con la tabla de paquetes, versiones, severidad y CVE. Nadie edita a mano el archivo de dependencias.', 'The pipeline creates a fix/securedeps-auto-remediation branch named after the run and opens the PR with the table of packages, versions, severity and CVE. Nobody edits the dependency file by hand.'),
            stack: ['open_pr.py', 'GitHub CLI'], spots: [[28, 3, L('PR del bot', 'Bot PR'), L('Abierto por github-actions.', 'Opened by github-actions.')], [30, 55, L('Commit de corrección', 'Fix commit'), L('Solo cambia los manifiestos.', 'Only the manifests change.')], [20, 81, L('Sin conflictos', 'No conflicts'), L('Listo para revisión.', 'Ready for review.')]] },
          { id: 'validacion', actor: 'WF3', t: L('Validación y Security Gate', 'Validation and Security Gate'),
            d: L('El PR dispara dos jobs. El primero instala las versiones nuevas, corre las nueve pruebas y vuelve a escanear; el segundo es el Security Gate, que falla si queda una vulnerabilidad CRITICAL con corrección disponible. Al validar, se calcula el MTTR.', 'The PR triggers two jobs. The first installs the new versions, runs the nine tests and scans again; the second is the Security Gate, which fails if a CRITICAL vulnerability with an available fix remains. On validation, the MTTR is calculated.'),
            stack: ['validate-pr.yml', 'Security Gate'], spots: [[12, 19, L('Dependencias validadas', 'Dependencies validated'), L('Instalación, pruebas y nuevo escaneo.', 'Install, tests and re-scan.')], [13, 24, 'Security Gate', L('CRITICAL con corrección: bloquea.', 'CRITICAL with a fix: blocks.')], [30, 39, L('Pruebas', 'Tests'), L('Las nueve pasaron.', 'All nine passed.')], [40, 78, 'MTTR', L('Promedio, mínimo y máximo.', 'Average, minimum and maximum.')]] },
          { id: 'secretos', actor: 'WF4 · WF5', t: L('Secretos y análisis estático en paralelo', 'Secrets and static analysis in parallel'),
            d: L('Mientras corre el pipeline principal, Gitleaks revisa todo el historial de Git y TruffleHog verifica si los secretos encontrados siguen activos. En otro workflow, Bandit y Semgrep analizan el código de la aplicación.', 'While the main pipeline runs, Gitleaks reviews the whole Git history and TruffleHog checks whether any secret found is still active. In another workflow, Bandit and Semgrep analyse the application code.'),
            stack: ['Gitleaks', 'TruffleHog', 'Bandit', 'Semgrep'], spots: [[33, 53, 'secret-detection.yml', L('En cada push y PR.', 'On every push and PR.')], [38, 69, 'Gitleaks', L('Historial completo, salida SARIF.', 'Full history, SARIF output.')], [38, 75, 'TruffleHog', L('Solo secretos verificados.', 'Verified secrets only.')], [54, 39, L('Estado', 'Status'), L('Ambos jobs en verde.', 'Both jobs green.')]] },
          { id: 'merge', actor: OUT, t: L('Revisión y merge', 'Review and merge'),
            d: L('Con las pruebas y el gate en verde, el PR queda listo para integrarse en develop. La rama main conserva las dependencias vulnerables a propósito, para poder repetir la demostración.', 'With the tests and the gate green, the PR is ready to merge into develop. The main branch keeps the vulnerable dependencies on purpose, so the demo can be repeated.'),
            stack: ['develop'], spots: [[84, 22, L('Listo para merge', 'Ready to merge'), L('Checks superados.', 'Checks passed.')], [41, 42, L('Archivos cambiados', 'Files changed'), L('Manifiestos y métricas.', 'Manifests and metrics.')], [36, 82, L('Dependencias actualizadas', 'Updated dependencies'), L('Versión anterior y segura.', 'Previous and safe version.')]] },
          { id: 'dashboard', actor: OUT, t: L('Dashboard público de MTTR', 'Public MTTR dashboard'),
            d: L('El dashboard en GitHub Pages lee el archivo de métricas del repositorio y muestra cada vulnerabilidad con su estado, la hora de detección y el tiempo hasta la validación.', 'The GitHub Pages dashboard reads the repository’s metrics file and shows each vulnerability with its status, detection time and time to validation.'),
            stack: ['GitHub Pages', 'security-metrics.json'], spots: [[22, 24, L('Registro de vulnerabilidades', 'Vulnerability log'), L('Cinco entradas por ciclo.', 'Five entries per cycle.')], [14, 41, L('Paquete y versión', 'Package and version'), L('De la vulnerable a la segura.', 'From vulnerable to safe.')], [63, 53, L('Estado', 'Status'), L('Detectado o validado.', 'Detected or validated.')], [84, 41, 'MTTR', L('Minutos por registro.', 'Minutes per entry.')]] }
        ];
        steps.forEach(s => { if (s.actor === 'WF1' || s.actor === 'WF2' || s.actor === 'WF3') s.actor = s.actor + ' · ' + SEQ; else if (s.actor === 'WF4 · WF5') s.actor = s.actor + ' · ' + PAR; });
        return K.section('walk', `${K.head('walk', L('Recorrido del pipeline', 'Pipeline walkthrough'), L('Del push al PR validado, sin intervención manual.', 'From push to a validated PR, with no manual steps.'), L('Fragmentos de una ejecución real en el repositorio público. Los puntos señalan dónde mirar.', 'Footage of a real run in the public repository. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Escaneo SCA', 'SCA scan')], [18, L('Remediación', 'Remediation')], [45, L('PR de corrección', 'Fix PR')], [69, L('Validación y gate', 'Validation and gate')], [102, L('Secretos', 'Secrets')], [114, 'SAST'], [126, 'Merge'], [156, 'README'], [163, 'Dashboard']];
        return K.section('demo', `${K.head('demo', 'Demo', L('Un ciclo completo en menos de tres minutos.', 'A full cycle in under three minutes.'), L('Grabación del repositorio público: cada workflow, el PR generado, su validación, el merge y el dashboard.', 'Recording of the public repository: each workflow, the generated PR, its validation, the merge and the dashboard.'))}
 ${K.demo({ src: BASE + 'sd-demo.mp4', poster: BASE + 'sd-demo.webp', label: L('Demo completa de SecureDeps', 'SecureDeps full demo'), chapters: ch, note: L('Video sin audio. La rama main mantiene dependencias vulnerables a propósito para la demostración.', 'Video without sound. The main branch keeps vulnerable dependencies on purpose for the demo.') })}`);
      }

      /* ---------------- 04 · Remediation cycle ---------------- */
      function cycle() {
        const S = stages(L), P = pkgs(L);
        return K.section('cycle', `${K.head('cycle', L('Ciclo de remediación', 'Remediation cycle'), L('Seis pasos entre un CVE publicado y una corrección validada.', 'Six steps between a published CVE and a validated fix.'), L('Elige un paso para ver qué hace el pipeline, o un paquete para ver su vulnerabilidad.', 'Pick a step to see what the pipeline does, or a package to see its vulnerability.'))}
 <div class="sd-cycle ck-reveal" data-sd-cycle>
  <ol class="sd-steps" role="list">${S.map((s, i) => `<li><button type="button" data-sd-st="${i}" aria-pressed="${i ? 'false' : 'true'}"><span class="sd-n" aria-hidden="true">${i + 1}</span><b>${s.n}</b><small>${s.wf}</small></button></li>`).join('')}</ol>
  <div class="sd-cycle-body">
   <div class="sd-panel" aria-live="polite" data-sd-panel></div>
   <div class="sd-pkgs"><h3>${L('Dependencias del ciclo de demostración', 'Dependencies in the demo cycle')}</h3>
    <div class="sd-pkg-list">${P.map((p, i) => `<button type="button" data-sd-pk="${i}" aria-pressed="false"><code>${p.n}</code><span class="sd-ver">${p.a} → ${p.b}</span><span class="sd-sev sev-${p.s.toLowerCase()}">${p.s}</span></button>`).join('')}</div>
    <p class="sd-cap">${L('Versiones tomadas del PR generado en la ejecución de la demo. La segunda línea de werkzeug es el ajuste de compatibilidad que exige Flask 2.3.', 'Versions taken from the PR generated in the demo run. The second werkzeug line is the compatibility bump Flask 2.3 requires.')}</p>
   </div>
  </div>
 </div>`);
      }

      /* ---------------- 05 · Architecture ---------------- */
      function arch() {
        const nodes = [
          { id: 'push', x: 30, y: 230, w: 160, h: 100, c: 'person', center: 1, ic: 'git', t: 'Push · PR', d: 'main', i: { h: L('Disparador', 'Trigger'), p: L('Un push o un PR hacia main inicia a la vez el pipeline secuencial y la pista paralela.', 'A push or PR to main starts the sequential pipeline and the parallel track at the same time.') } },
          { id: 'wf1', x: 270, y: 70, w: 200, h: 100, c: 'focus', center: 1, t: 'WF1 · SCA', d: ['Trivy · pytest', 'SARIF · SBOM'], i: { h: 'sca-scan.yml', p: L('Instala Trivy con verificación GPG, escanea ./app y genera tabla, JSON, SARIF y SBOM CycloneDX. Todos los pasos usan exit-code 0 para que la remediación pueda ejecutarse; después corren las pruebas.', 'Installs Trivy with GPG verification, scans ./app and produces a table, JSON, SARIF and a CycloneDX SBOM. Every step uses exit-code 0 so remediation can run; the tests run afterwards.') } },
          { id: 'art', x: 270, y: 196, w: 200, h: 60, c: 'ext', center: 1, t: 'Artifacts', d: L('informe JSON · SBOM · 30 días', 'JSON report · SBOM · 30 days'), i: { h: L('Entrega entre workflows', 'Hand-off between workflows'), p: L('El informe se guarda como artefacto para que WF2 lo descargue sin repetir el escaneo. El SBOM queda descargable desde cada ejecución.', 'The report is stored as an artefact so WF2 can download it without scanning again. The SBOM can be downloaded from every run.') } },
          { id: 'wf2', x: 530, y: 70, w: 200, h: 100, c: 'focus', center: 1, t: L('WF2 · Remediación', 'WF2 · Remediation'), d: ['remediate.py', 'open_pr.py'], i: { h: 'auto-remediate.yml', p: L('Se dispara con workflow_run al terminar WF1. Detecta el ecosistema (Python, Node.js o Java), actualiza el manifiesto con versiones seguras, registra la detección y abre el PR. Todos los comandos usan shell=False.', 'Triggered by workflow_run when WF1 finishes. Detects the ecosystem (Python, Node.js or Java), updates the manifest with safe versions, records the detection and opens the PR. Every command uses shell=False.') } },
          { id: 'pr', x: 530, y: 196, w: 200, h: 60, c: 'client', center: 1, t: L('PR de corrección', 'Fix PR'), d: 'fix/securedeps-auto-remediation', i: { h: L('Rama temporal', 'Temporary branch'), p: L('Una rama por ejecución, con el PR dirigido a develop y la tabla de cambios.', 'One branch per run, with the PR targeting develop and the table of changes.') } },
          { id: 'wf3', x: 790, y: 70, w: 190, h: 100, c: 'focus', center: 1, t: L('WF3 · Validación', 'WF3 · Validation'), d: [L('9 pruebas', '9 tests'), 'Security Gate'], i: { h: 'validate-pr.yml', p: L('Job 1: instala las versiones nuevas, corre las pruebas, vuelve a escanear y calcula el MTTR. Job 2: el Security Gate ejecuta Trivy con --severity CRITICAL --ignore-unfixed --exit-code 1.', 'Job 1: installs the new versions, runs the tests, scans again and calculates MTTR. Job 2: the Security Gate runs Trivy with --severity CRITICAL --ignore-unfixed --exit-code 1.') } },
          { id: 'dev', x: 790, y: 196, w: 190, h: 60, c: 'client', center: 1, t: 'develop', d: L('código corregido', 'fixed code'), i: { h: L('Estrategia de ramas', 'Branch strategy'), p: L('main mantiene las dependencias vulnerables para repetir la demostración; develop recibe solo los PR ya validados.', 'main keeps the vulnerable dependencies so the demo can be repeated; develop only receives PRs that are already validated.') } },
          { id: 'wf4', x: 270, y: 360, w: 200, h: 76, c: 'svc', center: 1, t: L('WF4 · Secretos', 'WF4 · Secrets'), d: 'Gitleaks · TruffleHog', i: { h: 'secret-detection.yml', p: L('Gitleaks recorre todo el historial (fetch-depth 0) y publica SARIF. TruffleHog analiza el rango del push o del PR con --only-verified y bloquea si un secreto está activo.', 'Gitleaks walks the full history (fetch-depth 0) and publishes SARIF. TruffleHog checks the push or PR range with --only-verified and blocks if a secret is live.') } },
          { id: 'wf5', x: 270, y: 456, w: 200, h: 76, c: 'svc', center: 1, t: 'WF5 · SAST', d: 'Bandit · Semgrep', i: { h: 'sast-scan.yml', p: L('Bandit y Semgrep (reglas p/python, p/security-audit y p/flask) analizan el código de la aplicación y publican SARIF. Por ahora son observacionales: no bloquean.', 'Bandit and Semgrep (p/python, p/security-audit and p/flask rules) analyse the application code and publish SARIF. For now they are observational: they do not block.') } },
          { id: 'metrics', x: 1040, y: 70, w: 170, h: 100, c: 'ext', center: 1, ic: 'clock', t: 'metrics.json', d: L('detección · validación', 'detection · validation'), i: { h: 'security-metrics.json', p: L('Cada registro guarda paquete, CVE, severidad, versiones, rama, detected_at y pr_validated_at; el MTTR es la diferencia entre ambos.', 'Each record stores package, CVE, severity, versions, branch, detected_at and pr_validated_at; MTTR is the difference between the two.') } },
          { id: 'dash', x: 1040, y: 210, w: 170, h: 100, c: 'client', center: 1, ic: 'chart', t: 'Dashboard', d: 'GitHub Pages', i: { h: L('Métricas públicas', 'Public metrics'), p: L('Página estática que lee el archivo de métricas con cache-busting y muestra totales, PR pendientes y validados, y MTTR por vulnerabilidad.', 'A static page that reads the metrics file with cache-busting and shows totals, pending and validated PRs, and MTTR per vulnerability.') } },
          { id: 'sec', x: 1040, y: 350, w: 170, h: 182, c: 'extsys', center: 1, ic: 'shield', t: 'Security tab', d: ['SARIF', 'Trivy · Gitleaks', 'Bandit · Semgrep'], i: { h: L('Una sola vista de hallazgos', 'One view of all findings'), p: L('Los informes SARIF de WF1, WF4 y WF5 se suben con su propia categoría y quedan en las alertas de code scanning del repositorio.', 'SARIF reports from WF1, WF4 and WF5 are uploaded with their own category and appear as code scanning alerts in the repository.') } }
        ];
        const edges = [
          { a: 'push', b: 'wf1', p: [[190, 265], [230, 265], [230, 120], [270, 120]] },
          { a: 'push', b: 'wf4', p: [[190, 295], [230, 295], [230, 398], [270, 398]] },
          { a: 'push', b: 'wf5', p: [[190, 295], [230, 295], [230, 494], [270, 494]] },
          { a: 'wf1', b: 'art', p: [[370, 170], [370, 196]] },
          { a: 'wf1', b: 'wf2', p: [[470, 120], [530, 120]] },
          { a: 'wf2', b: 'pr', p: [[630, 170], [630, 196]] },
          { a: 'pr', b: 'wf3', p: [[730, 226], [760, 226], [760, 120], [790, 120]] },
          { a: 'wf3', b: 'dev', p: [[885, 170], [885, 196]] },
          { a: 'wf2', b: 'metrics', p: [[630, 70], [630, 40], [1125, 40], [1125, 70]] },
          { a: 'wf3', b: 'metrics', p: [[980, 120], [1040, 120]] },
          { a: 'metrics', b: 'dash', p: [[1125, 170], [1125, 210]] },
          { a: 'wf1', b: 'sec', p: [[470, 155], [495, 155], [495, 296], [1005, 296], [1005, 372], [1040, 372]] },
          { a: 'wf4', b: 'sec', p: [[470, 398], [1040, 398]] },
          { a: 'wf5', b: 'sec', p: [[470, 494], [1040, 494]] }
        ];
        const pipe = {
          id: 'pipeline', name: L('Pipeline', 'Pipeline'), vb: [0, 0, 1240, 580], minw: 1000,
          groups: [[240, 20, 770, 256, L('Pipeline secuencial', 'Sequential pipeline')], [240, 320, 250, 236, L('Pista paralela', 'Parallel track')]],
          nodes, edges,
          legend: [['line', L('Disparo o datos', 'Trigger or data')], ['focus', L('Ciclo de remediación', 'Remediation cycle')]],
          flows: [
            { n: L('De CVE a PR validado', 'From CVE to validated PR'), path: ['push', 'wf1', 'wf2', 'pr', 'wf3', 'dev'] },
            { n: L('Medición del MTTR', 'Measuring MTTR'), path: ['wf2', 'metrics', 'dash'] },
            { n: L('Hallazgos en Security', 'Findings in Security'), path: ['push', 'wf4', 'sec'] }
          ],
          intro: { h: L('Cinco workflows, dos pistas', 'Five workflows, two tracks'), p: L('Tres workflows encadenados detectan, corrigen y validan; dos más corren en paralelo para secretos y código propio. Todo vive en GitHub, sin servidores adicionales.', 'Three chained workflows detect, fix and validate; two more run in parallel for secrets and the team’s own code. Everything lives on GitHub, with no extra servers.') },
          note: () => L('Reconstruido a partir del diagrama de arquitectura del repositorio.', 'Rebuilt from the repository’s architecture diagram.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Seguridad como parte del flujo de trabajo.', 'Security as part of the workflow.'), L('Selecciona un workflow para ver qué hace o reproduce un flujo.', 'Select a workflow to see what it does, or play a flow.'))}
 ${K.arch([pipe])}`);
      }

      /* ---------------- 06 · Controls ---------------- */
      function hardening() {
        const F = fixes(L), T = threats(L);
        const ST = { ok: L('Mitigada', 'Mitigated'), part: L('Parcial', 'Partial'), open: L('Sin mitigar', 'Unmitigated') };
        return K.section('hardening', `${K.head('hardening', L('Controles de seguridad', 'Security controls'), L('El mismo rigor para el código propio y para el pipeline.', 'The same rigour for our own code and for the pipeline.'), L('La aplicación de demostración tenía vulnerabilidades reales a propósito. Compara el antes y el después de cada corrección.', 'The demo app had real vulnerabilities on purpose. Compare the before and after of each fix.'))}
 <div class="sd-fix ck-reveal" data-sd-fix>
  <div class="sd-tabs" role="tablist" aria-label="${L('Correcciones OWASP', 'OWASP fixes')}">${F.map((f, i) => `<button type="button" role="tab" id="sd-tab-${i}" aria-controls="sd-fixpanel" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? -1 : 0}" data-sd-tab="${i}"><span>${f.cat}</span>${f.t}</button>`).join('')}</div>
  <div class="sd-fixpanel" id="sd-fixpanel" role="tabpanel" aria-labelledby="sd-tab-0" data-sd-fixpanel></div>
 </div>
 <div class="sd-threats ck-reveal" data-sd-threats>
  <div class="sd-th-head"><h3>${L('Modelo de amenazas del propio pipeline', 'Threat model for the pipeline itself')}</h3>
   <div class="sd-th-filter" role="group" aria-label="${L('Filtrar por estado', 'Filter by status')}"><button type="button" class="ck-chip" data-sd-tf="all" aria-pressed="true">${L('Todas', 'All')}</button>${Object.keys(ST).map(k => `<button type="button" class="ck-chip" data-sd-tf="${k}" aria-pressed="false">${ST[k]}</button>`).join('')}</div></div>
  <ul class="sd-th-list">${T.map(t => `<li data-st="${t.s}"><span class="sd-th-id">${t.id}</span><div><h4>${t.t}</h4><p>${t.r}</p><p class="sd-th-ctl"><b>${L('Control', 'Control')}:</b> ${t.c}</p></div><span class="sd-th-st st-${t.s}">${ST[t.s]}</span></li>`).join('')}</ul>
  <p class="sd-cap">${L('Fronteras de confianza: el runner efímero de GitHub Actions, la plataforma GitHub y los sistemas externos (repositorio de Trivy, PyPI, bases de CVE y el navegador que abre el dashboard).', 'Trust boundaries: the ephemeral GitHub Actions runner, the GitHub platform and external systems (the Trivy repository, PyPI, CVE databases and the browser that opens the dashboard).')}</p>
 </div>`);
      }

      /* ---------------- 07 · Results ---------------- */
      function results() {
        const tbl = [[L('CVE detectados en el escaneo inicial', 'CVEs found in the initial scan'), L('más de 25 entradas de Trivy', '25+ Trivy entries')], [L('Paquetes con corrección', 'Packages with a fix'), '4'], [L('Registros remediados por ciclo', 'Records fixed per cycle'), L('5 (4 CVE + 1 compatibilidad)', '5 (4 CVEs + 1 compatibility)')], [L('PR validados · pendientes', 'PRs validated · pending'), '5 · 0'], [L('Security Gate', 'Security Gate'), L('100 % de bloqueos correctos', '100% correct blocks')], [L('Pruebas', 'Tests'), L('9 superadas con las versiones nuevas', '9 passing on the new versions')]];
        const lim = [
          L('La remediación supone que existe una versión que corrige el CVE; si hace falta cambiar código, el sistema no actúa.', 'Remediation assumes a version that fixes the CVE exists; if code changes are needed, the system cannot act.'),
          L('El Security Gate solo bloquea CRITICAL: los HIGH de Flask y cryptography pasan sin bloqueo.', 'The Security Gate only blocks CRITICAL: the HIGH findings in Flask and cryptography pass unblocked.'),
          L('El análisis estático es observacional y la versión de Trivy no está fijada en apt.', 'Static analysis is observational and the Trivy version is not pinned in apt.'),
          L('Las ejecuciones concurrentes pueden dejar conflictos en el archivo de métricas, que además no está firmado.', 'Concurrent runs can leave conflicts in the metrics file, which is also unsigned.')
        ];
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('De semanas a minutos, en un entorno de demostración.', 'From weeks to minutes, in a demo environment.'), L('Cifras de los ciclos de demostración en el repositorio público, registradas por el propio pipeline.', 'Figures from the demo cycles in the public repository, recorded by the pipeline itself.'))}
 ${K.metrics([[2.2, 1, '', L('minutos de MTTR promedio entre la detección y el PR validado', 'minutes of average MTTR between detection and the validated PR'), 'MTTR'], [4, 0, '', L('CVE reales corregidos por ciclo, uno MEDIUM y tres HIGH', 'real CVEs fixed per cycle, one MEDIUM and three HIGH'), 'SCA'], [9, 0, '', L('pruebas automatizadas, antes eran dos, incluidas siete de seguridad', 'automated tests, up from two, including seven security tests'), L('Pruebas', 'Tests')], [5, 0, '', L('workflows activos: SCA, remediación, validación, secretos y SAST', 'active workflows: SCA, remediation, validation, secrets and SAST'), 'CI/CD']])}
 <div class="sd-res">
  <div class="sd-tbl ck-reveal"><h3>${L('Ciclo de demostración', 'Demo cycle')}</h3><dl>${tbl.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
   <p class="sd-cap">${L('Como referencia, NIST SP 800-40 reporta más de 30 días para parchear vulnerabilidades de severidad alta sin automatización. Es una cifra de la literatura, no una medición de este proyecto.', 'For reference, NIST SP 800-40 reports more than 30 days to patch high-severity vulnerabilities without automation. That figure comes from the literature, not from this project.')}</p></div>
  <div class="sd-lim ck-reveal"><h3>${L('Limitaciones documentadas', 'Documented limitations')}</h3><ul>${lim.map(x => `<li>${x}</li>`).join('')}</ul></div>
 </div>`);
      }

      /* ---------------- 08 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Reportar sin bloquear, bloquear donde importa', 'Report without blocking, block where it matters'), heads,
            p: L('Si el escaneo fallaba al encontrar vulnerabilidades, el workflow se detenía y la remediación nunca llegaba a ejecutarse.', 'If the scan failed when it found vulnerabilities, the workflow stopped and remediation never ran.'),
            d: L('El escaneo usa exit-code 0 y deja el informe como artefacto; el bloqueo se movió al Security Gate del PR, que solo falla con CRITICAL que ya tienen corrección.', 'The scan uses exit-code 0 and leaves the report as an artefact; blocking moved to the PR’s Security Gate, which only fails on CRITICAL findings that already have a fix.'),
            w: L('Dónde se bloquea define si un control ayuda o estorba.', 'Where you block decides whether a control helps or gets in the way.') },
          { who: 'mine', t: L('Encadenar workflows sin escanear dos veces', 'Chaining workflows without scanning twice'), heads,
            p: L('La remediación necesitaba los resultados del escaneo, y repetirlo duplicaba tiempo y podía dar resultados distintos.', 'Remediation needed the scan results, and repeating the scan doubled the time and could give different results.'),
            d: L('WF2 se dispara con workflow_run y descarga el informe JSON que WF1 publicó como artefacto, con retención de 30 días.', 'WF2 is triggered by workflow_run and downloads the JSON report WF1 published as an artefact, kept for 30 days.'),
            w: L('Un artefacto compartido es un contrato entre etapas del pipeline.', 'A shared artefact is a contract between pipeline stages.') },
          { who: 'mine', t: L('Una corrección que rompe otra dependencia', 'A fix that breaks another dependency'), heads,
            p: L('Subir Flask a la versión segura exigía una versión de werkzeug distinta de la que corregía su propio CVE.', 'Moving Flask to the safe version required a different werkzeug version than the one that fixed its own CVE.'),
            d: L('remediate.py aplica una regla de compatibilidad que fuerza werkzeug 2.3.3 cuando Flask llega a 2.3, y la registra como una entrada aparte en las métricas.', 'remediate.py applies a compatibility rule that forces werkzeug 2.3.3 when Flask reaches 2.3, and records it as a separate entry in the metrics.'),
            w: L('Remediar automáticamente también es gestionar el grafo de dependencias.', 'Automatic remediation also means managing the dependency graph.') },
          { who: 'shared', t: L('Dos detectores de secretos, dos preguntas', 'Two secret scanners, two questions'), heads,
            p: L('Los escáneres por patrones generan muchas alertas, y un secreto en el historial sigue expuesto aunque se borre de la rama.', 'Pattern-based scanners raise many alerts, and a secret in the history stays exposed even after it is removed from the branch.'),
            d: L('Gitleaks revisa todo el historial con patrones; TruffleHog verifica si el secreto sigue activo y solo él bloquea el pipeline.', 'Gitleaks reviews the whole history with patterns; TruffleHog checks whether the secret is still live, and only it blocks the pipeline.'),
            w: L('Cobertura amplia y verificación estricta se complementan.', 'Broad coverage and strict verification complement each other.') },
          { who: 'shared', t: L('Análisis estático observacional al inicio', 'Observational static analysis at first'), heads,
            p: L('Activar el bloqueo de SAST sin conocer su tasa de falsos positivos podía frenar cada cambio.', 'Turning on SAST blocking without knowing its false-positive rate could stall every change.'),
            d: L('Bandit y Semgrep publican sus hallazgos en la pestaña Security sin detener el pipeline, para calibrar los umbrales antes de exigirlos.', 'Bandit and Semgrep publish their findings to the Security tab without stopping the pipeline, so thresholds can be calibrated before they are enforced.'),
            w: L('Un control nuevo se gana la confianza antes de volverse obligatorio.', 'A new control earns trust before it becomes mandatory.') },
          { who: 'mine', t: L('Proteger el pipeline que protege', 'Protecting the pipeline that protects'), heads,
            p: L('El propio pipeline instala herramientas, ejecuta comandos con nombres de paquetes y tiene permisos de escritura sobre el repositorio.', 'The pipeline itself installs tools, runs commands with package names and has write access to the repository.'),
            d: L('Trivy se instala con verificación de la llave GPG, las acciones van fijadas a versiones exactas y los scripts usan subprocess con shell=False para evitar inyección.', 'Trivy is installed with GPG key verification, actions are pinned to exact versions and scripts use subprocess with shell=False to prevent injection.'),
            w: L('La cadena de suministro también incluye las herramientas de seguridad.', 'The supply chain includes the security tools too.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Automatizar sin perder el control.', 'Automating without losing control.'), L('Decisiones tomadas al construir el pipeline y al definir la propuesta con el equipo.', 'Decisions made while building the pipeline and while shaping the proposal with the team.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 09 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['layers', L('Pipeline CI/CD', 'CI/CD pipeline'), L('Los cinco workflows de GitHub Actions: escaneo SCA, remediación, validación con Security Gate, detección de secretos y SAST, con su encadenamiento y artefactos.', 'The five GitHub Actions workflows: SCA scan, remediation, validation with the Security Gate, secret detection and SAST, with their chaining and artefacts.'), ['GitHub Actions', 'Trivy']],
          ['bolt', L('Remediación automática', 'Automatic remediation'), L('Scripts que leen el informe de Trivy, detectan el ecosistema, actualizan manifiestos de Python, Node.js y Java y abren el PR de corrección.', 'Scripts that read the Trivy report, detect the ecosystem, update Python, Node.js and Java manifests and open the fix PR.'), ['Python', 'GitHub CLI']],
          ['clock', L('Métricas y dashboard', 'Metrics and dashboard'), L('Registro de detección y validación, cálculo del MTTR y el dashboard público en GitHub Pages.', 'Detection and validation records, MTTR calculation and the public dashboard on GitHub Pages.'), ['JSON', 'HTML · JS']],
          ['shield', L('Correcciones OWASP', 'OWASP fixes'), L('Validación contra SSRF, carga segura de YAML, modo debug desactivado y cabeceras HTTP, con la suite de pruebas ampliada de dos a nueve.', 'SSRF validation, safe YAML loading, debug mode off and HTTP headers, with the test suite expanded from two to nine.'), ['Flask', 'pytest']],
          ['lock', L('Endurecimiento del pipeline', 'Pipeline hardening'), L('Instalación de Trivy con GPG, acciones fijadas a versiones exactas y ejecución de comandos sin shell.', 'GPG-verified Trivy installation, actions pinned to exact versions and command execution without a shell.'), ['Supply chain']],
          ['doc', L('Documentación técnica', 'Technical documentation'), L('README, análisis de seguridad de red y arquitectura, y los diagramas del pipeline y del modelo de amenazas.', 'README, the network security and architecture analysis, and the pipeline and threat model diagrams.'), ['SVG', 'Markdown']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Me encargué de la implementación del repositorio: el pipeline, los scripts, el dashboard y las correcciones de la aplicación.', 'I was responsible for implementing the repository: the pipeline, the scripts, the dashboard and the app fixes.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('La investigación, el marco teórico, el artículo y la presentación los construimos entre los cuatro integrantes, junto con Juan Andrés Suárez, María Paula Rodríguez y Sebastián Ortega, que también participaron en la definición de los controles y en la exposición final.', 'The research, background, paper and presentation were built by the four of us, together with Juan Andrés Suárez, María Paula Rodríguez and Sebastián Ortega, who also took part in defining the controls and in the final presentation.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Documentación del proyecto.', 'Project documentation.'), '')}
 ${K.docs(window.SD_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Juan Andrés Suárez', 'María Paula Rodríguez', 'Sebastián Ortega'])}
 ${K.links([['https://github.com/Eliza-05/SecureDeps', L('Repositorio en GitHub', 'GitHub repository')], ['https://eliza-05.github.io/SecureDeps/dashboard/', L('Dashboard público', 'Public dashboard')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L } = K;
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });

      /* Remediation cycle */
      const cyc = root.querySelector('[data-sd-cycle]');
      if (cyc) {
        const S = stages(L), P = pkgs(L), panel = cyc.querySelector('[data-sd-panel]');
        const st = [...cyc.querySelectorAll('[data-sd-st]')], pk = [...cyc.querySelectorAll('[data-sd-pk]')];
        const showStage = i => {
          const s = S[i];
          st.forEach((b, k) => { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); b.parentNode.classList.toggle('is-done', k < i); });
          pk.forEach(b => b.setAttribute('aria-pressed', 'false'));
          panel.className = 'sd-panel';
          panel.innerHTML = `<span class="sd-kick">${L('Paso', 'Step')} ${i + 1} / ${S.length} · ${s.wf}</span><h3>${s.n}</h3><p>${s.d}</p><dl><div><dt>${L('Genera', 'Produces')}</dt><dd>${s.out.map(o => `<code>${o}</code>`).join(' ')}</dd></div></dl>`;
        };
        const showPkg = j => {
          const p = P[j];
          st.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.parentNode.classList.remove('is-done'); });
          pk.forEach((b, k) => b.setAttribute('aria-pressed', k === j ? 'true' : 'false'));
          panel.className = 'sd-panel is-pkg';
          panel.innerHTML = `<span class="sd-kick">${p.cve}</span><h3><code>${p.n}</code> ${p.a} → ${p.b}</h3><p>${p.d}</p><dl><div><dt>${L('Severidad', 'Severity')}</dt><dd><span class="sd-sev sev-${p.s.toLowerCase()}">${p.s}</span></dd></div></dl>`;
        };
        st.forEach((b, i) => K.on(b, 'click', () => showStage(i)));
        pk.forEach((b, j) => K.on(b, 'click', () => showPkg(j)));
        showStage(0);
      }

      /* OWASP before / after */
      const fx = root.querySelector('[data-sd-fix]');
      if (fx) {
        const F = fixes(L), tabs = [...fx.querySelectorAll('[data-sd-tab]')], panel = fx.querySelector('[data-sd-fixpanel]');
        const esc = K.esc;
        const show = (i, focus) => {
          const f = F[i];
          tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
          if (focus) tabs[i].focus();
          panel.setAttribute('aria-labelledby', 'sd-tab-' + i);
          panel.innerHTML = `<p class="sd-fix-risk">${f.risk}</p><div class="sd-code"><figure class="is-before"><figcaption>${L('Antes', 'Before')}</figcaption><pre><code>${esc(f.before)}</code></pre></figure><figure class="is-after"><figcaption>${L('Después', 'After')}</figcaption><pre><code>${esc(f.after)}</code></pre></figure></div><p class="sd-cap">${f.test}</p>`;
        };
        tabs.forEach((t, i) => {
          K.on(t, 'click', () => show(i));
          K.on(t, 'keydown', e => { const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (n) { e.preventDefault(); show((i + n + tabs.length) % tabs.length, true); } });
        });
        show(0);
      }

      /* Threat filter */
      const th = root.querySelector('[data-sd-threats]');
      if (th) {
        const btns = [...th.querySelectorAll('[data-sd-tf]')], items = [...th.querySelectorAll('.sd-th-list li')];
        btns.forEach(b => K.on(b, 'click', () => {
          const f = b.dataset.sdTf;
          btns.forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
          items.forEach(li => { li.hidden = f !== 'all' && li.dataset.st !== f; });
        }));
      }
    }
  };

  function stages(L) {
    return [
      { n: L('Detectar', 'Detect'), wf: 'WF1', out: ['trivy-report.json', 'trivy-results.sarif', 'sbom-cyclonedx.json'], d: L('Trivy escanea las dependencias de ./app contra bases como NVD, OSV y GitHub Advisory. El escaneo no falla aunque encuentre CVE: su trabajo es dejar evidencia para los pasos siguientes.', 'Trivy scans ./app’s dependencies against databases such as NVD, OSV and GitHub Advisory. The scan does not fail when it finds CVEs: its job is to leave evidence for the next steps.') },
      { n: L('Corregir', 'Fix'), wf: 'WF2', out: ['requirements.txt', 'package.json', 'pom.xml'], d: L('remediate.py lee el informe, detecta el ecosistema (Python, luego Node.js, luego Java) y sube cada paquete afectado a la versión que corrige el CVE, con los ajustes de compatibilidad necesarios.', 'remediate.py reads the report, detects the ecosystem (Python, then Node.js, then Java) and moves each affected package to the version that fixes the CVE, with any compatibility adjustments needed.') },
      { n: L('Proponer', 'Propose'), wf: 'WF2', out: ['fix/securedeps-auto-remediation-{run_id}', 'PR → develop'], d: L('open_pr.py crea una rama por ejecución y abre el PR con la tabla de cambios. metrics.py guarda la hora de detección de cada registro.', 'open_pr.py creates one branch per run and opens the PR with the table of changes. metrics.py stores the detection time for each record.') },
      { n: L('Validar', 'Validate'), wf: 'WF3', out: ['pytest · 9', 'pr_validated_at'], d: L('El PR instala las versiones nuevas, ejecuta las nueve pruebas y vuelve a escanear. Si todo pasa, se registra la hora de validación.', 'The PR installs the new versions, runs the nine tests and scans again. If everything passes, the validation time is recorded.') },
      { n: L('Bloquear', 'Gate'), wf: 'WF3', out: ['--severity CRITICAL', '--ignore-unfixed', '--exit-code 1'], d: L('El Security Gate falla si queda alguna vulnerabilidad CRITICAL con corrección disponible. Ignorar las que no tienen corrección evita bloqueos que nadie podría resolver.', 'The Security Gate fails if any CRITICAL vulnerability with an available fix remains. Ignoring those with no fix avoids blocks nobody could resolve.') },
      { n: L('Medir', 'Measure'), wf: 'Dashboard', out: ['security-metrics.json', 'MTTR'], d: L('El MTTR de cada registro es la diferencia entre detección y validación. El dashboard lo publica junto con el total de vulnerabilidades y el estado de los PR.', 'Each record’s MTTR is the difference between detection and validation. The dashboard publishes it alongside the vulnerability total and the PR status.') }
    ];
  }

  function pkgs(L) {
    return [
      { n: 'requests', a: '2.25.0', b: '2.31.0', s: 'MEDIUM', cve: 'CVE-2023-32681', d: L('Filtra los encabezados de autenticación a otro dominio durante una redirección HTTP entre orígenes.', 'Leaks authentication headers to another domain during a cross-origin HTTP redirect.') },
      { n: 'flask', a: '2.0.0', b: '2.3.2', s: 'HIGH', cve: 'CVE-2023-30861', d: L('Puede exponer la cookie de sesión de un usuario a otro cuando un proxy cachea respuestas sin la cabecera Vary adecuada.', 'Can expose one user’s session cookie to another when a proxy caches responses without the proper Vary header.') },
      { n: 'werkzeug', a: '2.0.3', b: '2.2.3', s: 'HIGH', cve: 'CVE-2023-25577', d: L('Denegación de servicio por consumo de memoria al procesar formularios multipart con muchas partes.', 'Denial of service through memory use when parsing multipart forms with many parts.') },
      { n: 'cryptography', a: '3.4.8', b: '39.0.1', s: 'HIGH', cve: 'CVE-2023-0286', d: L('Confusión de tipos en OpenSSL al procesar nombres X.400 dentro de certificados X.509, que puede leer memoria o provocar un fallo.', 'Type confusion in OpenSSL when processing X.400 names inside X.509 certificates, which can read memory or cause a crash.') },
      { n: 'werkzeug', a: '2.2.3', b: '2.3.3', s: 'COMPAT', cve: 'FLASK_WERKZEUG_COMPAT', d: L('No es un CVE: Flask 2.3 requiere werkzeug 2.3 o superior, así que el script ajusta la versión para que la aplicación siga arrancando.', 'Not a CVE: Flask 2.3 requires werkzeug 2.3 or later, so the script adjusts the version to keep the app starting.') }
    ];
  }

  function fixes(L) {
    return [
      { cat: 'A01', t: 'SSRF', risk: L('El endpoint /fetch hacía una solicitud a cualquier URL recibida, incluidas direcciones internas y metadatos de la nube.', 'The /fetch endpoint requested any URL it received, including internal addresses and cloud metadata.'),
        before: `url = request.args.get('url', ...)\nresponse = requests.get(url)\nreturn jsonify(response.json())`,
        after: `safe, reason = _is_safe_url(url)\nif not safe:\n    return jsonify({"error": "URL blocked",\n                    "reason": reason}), 400\nresponse = requests.get(url, timeout=10)`,
        test: L('_is_safe_url bloquea esquemas distintos de http y https, y ocho rangos: loopback, redes privadas, link-local e IPv6 locales. Cuatro pruebas cubren localhost, metadatos, rangos privados y esquemas no HTTP.', '_is_safe_url blocks schemes other than http and https, and eight ranges: loopback, private networks, link-local and local IPv6. Four tests cover localhost, metadata, private ranges and non-HTTP schemes.') },
      { cat: 'A05', t: L('Inyección YAML', 'YAML injection'), risk: L('yaml.load() sin un cargador seguro permite construir objetos de Python y ejecutar código en el servidor.', 'yaml.load() without a safe loader lets an attacker build Python objects and run code on the server.'),
        before: `data = request.args.get('data', 'key: value')\nparsed = yaml.load(data)\nreturn jsonify(parsed)`,
        after: `try:\n    parsed = yaml.safe_load(data)\n    return jsonify(parsed)\nexcept yaml.YAMLError as e:\n    return jsonify({"error": "Invalid YAML",\n                    "reason": str(e)}), 400`,
        test: L('Dos pruebas: una entrada válida se procesa y un payload peligroso se rechaza.', 'Two tests: a valid input is parsed and a dangerous payload is rejected.') },
      { cat: 'A02', t: L('Modo debug', 'Debug mode'), risk: L('Con debug activo, Werkzeug expone una consola interactiva protegida por un PIN predecible y trazas completas.', 'With debug on, Werkzeug exposes an interactive console guarded by a predictable PIN, plus full stack traces.'),
        before: `if __name__ == '__main__':\n    app.run(debug=True)`,
        after: `if __name__ == '__main__':\n    app.run(debug=False)`,
        test: L('Se verifica al arrancar la aplicación.', 'Checked when the app starts.') },
      { cat: 'A02', t: L('Cabeceras HTTP', 'HTTP headers'), risk: L('Las respuestas salían sin cabeceras de seguridad, lo que dejaba abierta la puerta a clickjacking y a la interpretación de tipos de contenido.', 'Responses went out without security headers, leaving the door open to clickjacking and content-type sniffing.'),
        before: `# Sin cabeceras de seguridad\nreturn jsonify({...})`,
        after: `@app.after_request\ndef add_security_headers(response):\n    response.headers['X-Content-Type-Options'] = 'nosniff'\n    response.headers['X-Frame-Options'] = 'DENY'\n    response.headers['X-XSS-Protection'] = '1; mode=block'\n    response.headers['Content-Security-Policy'] = "default-src 'self'"\n    return response`,
        test: L('Una prueba comprueba que las cuatro cabeceras estén presentes.', 'One test checks that all four headers are present.') }
    ];
  }

  function threats(L) {
    return [
      { id: 'T1', s: 'ok', t: L('Manipulación de artefactos', 'Artefact tampering'), r: L('El informe que pasa de WF1 a WF2 podría alterarse.', 'The report passed from WF1 to WF2 could be altered.'), c: L('Artefactos de la plataforma con retención de 30 días, descargados por el mismo repositorio.', 'Platform artefacts with 30-day retention, downloaded by the same repository.') },
      { id: 'T2', s: 'part', t: L('Permisos amplios del token', 'Over-permissioned token'), r: L('contents: write y pull-requests: write; además el gate deja pasar vulnerabilidades HIGH.', 'contents: write and pull-requests: write; the gate also lets HIGH vulnerabilities through.'), c: L('Permisos por job; queda pendiente reducirlos y ampliar el gate a HIGH.', 'Per-job permissions; narrowing them further and extending the gate to HIGH remain open.') },
      { id: 'T3', s: 'ok', t: L('Secretos en el código', 'Hardcoded secrets'), r: L('Claves o contraseñas en commits del historial.', 'Keys or passwords in commits in the history.'), c: L('Gitleaks sobre el historial completo y TruffleHog con verificación activa.', 'Gitleaks over the full history and TruffleHog with active verification.') },
      { id: 'T4', s: 'ok', t: L('Cadena de suministro', 'Supply chain'), r: L('Una acción de terceros maliciosa o modificada.', 'A malicious or modified third-party action.'), c: L('Todas las acciones fijadas a versiones exactas y Trivy instalado con verificación GPG.', 'Every action pinned to an exact version and Trivy installed with GPG verification.') },
      { id: 'T5', s: 'ok', t: L('Inyección de comandos', 'Command injection'), r: L('Nombres de paquetes que terminan en una línea de comandos.', 'Package names that end up in a shell command.'), c: L('subprocess con listas de argumentos y shell=False.', 'subprocess with argument lists and shell=False.') },
      { id: 'T6', s: 'open', t: L('Integridad de las métricas', 'Metrics integrity'), r: L('El archivo de métricas es público y no está firmado; si se altera, el dashboard muestra datos falsos.', 'The metrics file is public and unsigned; if altered, the dashboard shows false data.'), c: L('Pendiente: checksum o firma digital del archivo.', 'Open: a checksum or digital signature for the file.') }
    ];
  }

  function mark() {
    return `<svg class="sd-mark" viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="sdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B4EFF"/><stop offset="1" stop-color="#3B6EFF"/></linearGradient></defs><rect width="36" height="36" rx="10" fill="url(#sdg)"/><path d="M18 8l8 3v6c0 5-3.4 8.6-8 10.5C13.4 25.6 10 22 10 17v-6z" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/><path d="M14.5 17.5l2.5 2.5 4.5-5" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
})();
