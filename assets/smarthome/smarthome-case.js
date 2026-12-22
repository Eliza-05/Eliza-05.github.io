/* SmartHome Valuator case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/smarthome/';
  window.CaseSpecs = window.CaseSpecs || {};

  /* Reference monthly costs per stratum, as defined in the dashboard (Bogotá). */
  const COST = { 1: [35000, 60000, 0], 2: [50000, 90000, 50000], 3: [80000, 130000, 150000], 4: [120000, 180000, 400000], 5: [180000, 280000, 800000], 6: [250000, 400000, 1500000] };
  /* Average sale-model prediction per stratum, from the evaluation results document. */
  const PRICE = { 1: 103e6, 2: 145e6, 3: 249e6, 4: 461e6, 5: 1070e6, 6: 1790e6 };
  /* Progressive stress test against the B2B API on Azure (documented run). */
  const WAVES = [
    { n: 50, ok: 50, rate: 100, tp: 5.9, avg: 8015, p95: 8426, k: 'ok' },
    { n: 100, ok: 100, rate: 100, tp: 4.9, avg: 18858, p95: 19673, k: 'ok' },
    { n: 200, ok: 198, rate: 99, tp: 7.2, avg: 18724, p95: 21172, k: 'ok' },
    { n: 400, ok: 400, rate: 100, tp: 6.0, avg: 58978, p95: 62808, k: 'ok' },
    { n: 800, ok: 727, rate: 90.9, tp: 5.9, avg: 62581, p95: 93115, k: 'bad' }
  ];

  window.CaseSpecs.smarthome = {
    base: BASE,
    cls: 'ck-sh',

    hero: K => `<img src="${BASE}sh-hero.webp" width="1280" height="720" alt="${K.L('Tablero de SmartHome Valuator: precio estimado de un apartamento en estrato 4 y desglose del costo total anual de habitarlo', 'SmartHome Valuator dashboard: estimated price of an apartment in stratum 4 and the breakdown of its total annual cost of occupancy')}" fetchpriority="high" decoding="async">`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Recorrido', 'Walkthrough')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['tco', 'TCO'],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L } = K;
      return [problem(), walk(), demo(), arch(), tco(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('El precio de una vivienda no dice cuánto cuesta vivir en ella.', 'The price of a home does not say what it costs to live in it.')}</h2>
   <p class="ck-lead ck-reveal">${L('Bancos, aseguradoras y portales inmobiliarios valoran inmuebles a escala con modelos centrados en el precio de mercado. Los servicios por estrato, la administración y la seguridad del entorno quedan por fuera, y cada organización mantiene su propio modelo aislado.', 'Banks, insurers and property portals value homes at scale with models centred on market price. Utilities by stratum, building fees and neighbourhood safety are left out, and each organisation keeps its own isolated model.')}</p>
   <p class="ck-quote ck-reveal">${L('Una plataforma compartida que entrega, en una sola respuesta, el precio y el costo anual de habitar, sin mezclar los datos de sus clientes.', 'One shared platform that returns, in a single response, the price and the annual cost of living there, without mixing its clients’ data.')}</p>
  </div>
  <figure class="sh-out ck-reveal" aria-label="${L('Las dos salidas de cada valoración', 'The two outputs of every valuation')}">
   <figcaption>${L('Una solicitud, dos salidas', 'One request, two outputs')}</figcaption>
   <div class="sh-out-a"><small>${L('Salida 1', 'Output 1')}</small><b>${L('Precio de mercado', 'Market price')}</b><span>XGBoost · ${L('venta o arriendo', 'sale or rent')}</span></div>
   <div class="sh-out-b"><small>${L('Salida 2', 'Output 2')}</small><b>${L('Costo total anual (TCO)', 'Total annual cost (TCO)')}</b><code>(${L('servicios', 'utilities')} + admin) × 12 + ${L('precio', 'price')} × (10 − ${L('seguridad', 'safety')}) / 100</code></div>
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto desarrollado en la Escuela Colombiana de Ingeniería (2026), desarrollado por un equipo de <strong>tres integrantes</strong>, que acompañó un artículo sobre PropTech y aprendizaje automático en el mercado residencial colombiano.', 'A project developed at Escuela Colombiana de Ingeniería (2026), developed by a team of <strong>three</strong>, alongside a paper on PropTech and machine learning in the Colombian housing market.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Construir un prototipo multi-tenant que valore inmuebles de Bogotá para dos clientes simulados, un banco y un portal inmobiliario, y demostrar en la nube el aislamiento de datos y el comportamiento bajo carga concurrente.', 'Build a multi-tenant prototype that values Bogotá homes for two simulated clients, a bank and a property portal, and show on the cloud both data isolation and behaviour under concurrent load.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Implementé el pipeline de datos, los modelos de venta y arriendo, la API B2B con validación de tenant y cálculo del TCO, el aislamiento por esquema en PostgreSQL, el tablero institucional, el despliegue en Azure y las pruebas de concurrencia y estrés.', 'I implemented the data pipeline, the sale and rent models, the B2B API with tenant validation and the TCO calculation, schema isolation in PostgreSQL, the institutional dashboard, the Azure deployment and the concurrency and stress tests.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('El modelo de venta explica el <strong>96 % de la varianza</strong> del precio en el conjunto de prueba. En Azure, 700 solicitudes concurrentes de los dos tenants terminaron sin errores y cada registro quedó solo en el esquema de su cliente; la prueba de estrés ubicó la saturación entre 400 y 800 solicitudes simultáneas.', 'The sale model explains <strong>96% of price variance</strong> on the test set. On Azure, 700 concurrent requests from both tenants finished without errors and every record landed only in its client’s schema; the stress test placed saturation between 400 and 800 simultaneous requests.')}</p></div>
 </div>`);
      }

      /* ---------------- 02 · Walkthrough ---------------- */
      function walk() {
        const steps = [
          { id: 'aislamiento', actor: 'PostgreSQL · psql', t: L('Cada cliente tiene su propio esquema', 'Each client has its own schema'),
            d: L('La base en Azure tiene un esquema compartido con las propiedades procesadas y un esquema por tenant con sus solicitudes. Después de la prueba, el banco tiene 200 registros y el portal 500, cada uno en su esquema.', 'The Azure database has a shared schema with the processed properties and one schema per tenant with its requests. After the test, the bank has 200 records and the portal 500, each in its own schema.'),
            stack: ['schema-per-tenant', 'PostgreSQL Flexible'], spots: [[11, 10, 'schema_tenant_a', L('200 solicitudes del banco.', '200 requests from the bank.')], [12, 28, 'schema_tenant_b', L('500 solicitudes del portal.', '500 requests from the portal.')], [36, 41, L('Últimos registros', 'Latest records'), L('Precio estimado y TCO guardados.', 'Estimated price and TCO stored.')], [36, 83, L('Sin cruces', 'No crossover'), L('Cada consulta ve solo su esquema.', 'Each query sees only its schema.')]] },
          { id: 'tenants', actor: L('Python · clientes simulados', 'Python · simulated clients'), t: L('Dos clientes envían solicitudes a la vez', 'Two clients send requests at the same time'),
            d: L('Dos scripts toman muestras del dataset y las envían en paralelo a la API, cada uno con su X-Tenant-ID: 200 solicitudes del banco y 500 del portal. Al terminar, cada uno resume éxitos, precio promedio y latencias.', 'Two scripts sample the dataset and send it in parallel to the API, each with its own X-Tenant-ID: 200 requests from the bank and 500 from the portal. When done, each summarises successes, average price and latencies.'),
            stack: ['X-Tenant-ID', 'asyncio'], spots: [[36, 6, 'tenant_a.py', L('Banco Nacional.', 'Banco Nacional.')], [86, 6, 'tenant_b.py', L('Portal Inmobiliario.', 'Portal Inmobiliario.')], [14, 22, L('Resumen del banco', 'Bank summary'), L('Exitosas y fallidas.', 'Successes and failures.')], [62, 22, L('Resumen del portal', 'Portal summary'), L('Exitosas y fallidas.', 'Successes and failures.')]] },
          { id: 'stress', actor: L('Prueba de estrés', 'Stress test'), t: L('Oleadas crecientes hasta encontrar el límite', 'Growing waves until the limit shows'),
            d: L('El script lanza oleadas de 50, 100, 200, 400 y 800 solicitudes simultáneas repartidas entre los dos tenants y registra, para cada una, la tasa de éxito, el throughput y la latencia.', 'The script fires waves of 50, 100, 200, 400 and 800 simultaneous requests split between both tenants and records, for each one, the success rate, the throughput and the latency.'),
            stack: ['stress_test.py'], spots: [[12, 8, L('Oleada', 'Wave'), L('Tamaño y estado de la oleada.', 'Wave size and status.')], [18, 18, L('Exitosas', 'Successful'), L('Respuestas correctas sobre el total.', 'Correct responses over the total.')], [16, 28, 'Throughput', L('Solicitudes atendidas por segundo.', 'Requests served per second.')], [20, 92, L('Siguiente oleada', 'Next wave'), L('El doble de solicitudes.', 'Twice the requests.')]] },
          { id: 'valoracion', actor: L('Tablero · Streamlit', 'Dashboard · Streamlit'), t: L('Un analista describe el inmueble', 'An analyst describes the property'),
            d: L('El tablero institucional deja elegir el cliente activo y el estrato, que fija los costos de referencia de servicios y administración. El formulario reúne operación y ubicación, características físicas y entorno.', 'The institutional dashboard lets you pick the active client and the stratum, which sets the reference utility and building-fee costs. The form gathers operation and location, physical features and surroundings.'),
            stack: ['Streamlit', 'X-Tenant-ID'], spots: [[12, 37, L('Cliente activo', 'Active client'), L('Define el tenant de la solicitud.', 'Sets the request’s tenant.')], [12, 59, L('Estrato', 'Stratum'), L('Fija los costos de referencia.', 'Sets the reference costs.')], [10, 73, L('Costos estimados', 'Estimated costs'), L('Solo afectan el TCO.', 'Only affect the TCO.')], [38, 47, L('Operación y ubicación', 'Operation and location'), L('Venta o arriendo, tipo y localidad.', 'Sale or rent, type and district.')], [84, 70, L('Entorno', 'Surroundings'), L('Índice de seguridad y hurto.', 'Safety index and burglary rate.')]] },
          { id: 'tco', actor: L('Tablero · Plotly', 'Dashboard · Plotly'), t: L('Precio y costo total en una sola respuesta', 'Price and total cost in a single response'),
            d: L('La API responde con el precio que estima XGBoost y el TCO anual desglosado. El tablero muestra el TCO mensual, la relación entre costo anual y valor del inmueble, y el peso de cada componente.', 'The API returns the price XGBoost estimates and the broken-down annual TCO. The dashboard shows the monthly TCO, the ratio between annual cost and property value, and the weight of each component.'),
            stack: ['FastAPI', 'Plotly'], spots: [[40, 17, L('Precio estimado', 'Estimated price'), L('Predicción del modelo de venta.', 'Sale-model prediction.')], [38, 40, L('TCO anual', 'Annual TCO'), L('Costo total de habitar.', 'Total cost of occupancy.')], [85, 40, 'TCO / precio', L('Costo anual sobre el valor.', 'Annual cost over value.')], [47, 63, L('Riesgo', 'Risk'), L('Componente por seguridad del entorno.', 'Component from neighbourhood safety.')], [83, 83, L('Total', 'Total'), L('Suma de los tres componentes.', 'Sum of the three components.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido', 'Walkthrough'), L('De la base aislada a la valoración en el tablero.', 'From the isolated database to the valuation on the dashboard.'), L('Fragmentos de la plataforma desplegada en Azure: la base de datos, los clientes simulados, la prueba de estrés y el tablero institucional. Los puntos señalan dónde mirar.', 'Footage of the platform deployed on Azure: the database, the simulated clients, the stress test and the institutional dashboard. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Aislamiento por esquema', 'Schema isolation')], [10.5, L('Dos tenants concurrentes', 'Two concurrent tenants')], [24.7, L('Prueba de estrés', 'Stress test')], [41.5, L('Tablero institucional', 'Institutional dashboard')], [52.5, L('Precio y TCO', 'Price and TCO')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('La plataforma en Azure, de la base de datos al tablero.', 'The platform on Azure, from the database to the dashboard.'), L('Grabación de la demo del proyecto, recortada a la ventana de cada herramienta.', 'Recording of the project demo, cropped to each tool’s window.'))}
 ${K.demo({ src: BASE + 'sh-demo.mp4', poster: BASE + 'sh-demo.webp', label: L('Demo completa de SmartHome Valuator', 'SmartHome Valuator full demo'), chapters: ch, note: L('Video sin audio. Se ocultaron las rutas locales de la terminal y el cuadro de traducción del navegador.', 'Video without sound. Local terminal paths and the browser’s translation prompt were hidden.') })}`);
      }

      /* ---------------- 04 · Architecture ---------------- */
      function arch() {
        const nodes = [
          { id: 'tenantA', x: 40, y: 50, w: 160, h: 90, c: 'client', center: 1, ic: 'store', t: 'Tenant A', d: 'Banco Nacional', i: { h: L('Cliente bancario', 'Bank client'), p: L('Simula un banco que valora garantías hipotecarias: envía solicitudes concurrentes con el header X-Tenant-ID: tenant_a.', 'Simulates a bank valuing mortgage collateral: it sends concurrent requests with the header X-Tenant-ID: tenant_a.') } },
          { id: 'tenantB', x: 40, y: 180, w: 160, h: 90, c: 'client', center: 1, ic: 'users', t: 'Tenant B', d: 'Portal Inmobiliario', i: { h: L('Portal inmobiliario', 'Property portal'), p: L('Simula un portal con consultas masivas: más solicitudes y más variadas, identificadas como tenant_b.', 'Simulates a portal with bulk queries: more and more varied requests, identified as tenant_b.') } },
          { id: 'user', x: 40, y: 340, w: 160, h: 90, c: 'person', center: 1, ic: 'user', t: L('Analista', 'Analyst'), d: L('navegador', 'browser'), i: { h: L('Usuario institucional', 'Institutional user'), p: L('Usa el tablero para valorar un inmueble en nombre de uno de los dos clientes.', 'Uses the dashboard to value a property on behalf of either client.') } },
          { id: 'api', x: 270, y: 50, w: 190, h: 220, c: 'focus', center: 1, ic: 'link', t: 'API B2B', d: ['FastAPI', 'X-Tenant-ID', 'TCO'], i: { h: L('Punto de entrada multi-tenant', 'Multi-tenant entry point'), p: L('Expone POST /valorar con Swagger. Rechaza con 401 cualquier tenant desconocido, enruta la solicitud con los parámetros del cliente y devuelve el precio con el TCO desglosado.', 'Exposes POST /valorar with Swagger. Rejects any unknown tenant with 401, routes the request with the client’s parameters and returns the price with the broken-down TCO.') } },
          { id: 'dash', x: 270, y: 340, w: 190, h: 90, c: 'svc', center: 1, ic: 'chart', t: L('Tablero', 'Dashboard'), d: 'Streamlit · Plotly', i: { h: L('Tablero institucional', 'Institutional dashboard'), p: L('Formulario de valoración con selector de cliente y estrato, tarjetas de precio y TCO y gráfico del desglose. Se despliega en su propio App Service.', 'A valuation form with client and stratum selectors, price and TCO cards and a breakdown chart. Deployed on its own App Service.') } },
          { id: 'ml', x: 540, y: 50, w: 200, h: 120, c: 'svc', center: 1, ic: 'chip', t: 'ML Service', d: ['XGBoost', L('venta · arriendo', 'sale · rent')], i: { h: L('Inferencia', 'Inference'), p: L('Carga los modelos de venta y arriendo con sus codificadores, predice el precio y calcula el TCO a partir del estrato, la administración y el índice de seguridad.', 'Loads the sale and rent models with their encoders, predicts the price and computes the TCO from the stratum, building fees and the safety index.') } },
          { id: 'models', x: 540, y: 200, w: 200, h: 70, c: 'ext', center: 1, t: L('Artefactos', 'Artifacts'), d: L('modelos y encoders .pkl', '.pkl models and encoders'), i: { h: L('Modelos entrenados', 'Trained models'), p: L('Dos modelos XGBoost y sus codificadores de categorías, generados por el script de reentrenamiento con 14 variables.', 'Two XGBoost models and their category encoders, produced by the retraining script with 14 features.') } },
          { id: 'etl', x: 540, y: 340, w: 200, h: 90, c: 'svc', center: 1, ic: 'filter', t: 'ETL Service', d: L('limpieza · carga', 'clean · load'), i: { h: L('Pipeline de datos', 'Data pipeline'), p: L('Trabajo de una sola ejecución: limpia el CSV, normaliza tipos y carga las propiedades al esquema compartido.', 'A one-shot job: cleans the CSV, normalises types and loads the properties into the shared schema.') } },
          { id: 'schemaA', x: 810, y: 50, w: 190, h: 80, c: 'ext', center: 1, t: 'schema_tenant_a', d: L('solicitudes del banco', 'bank requests'), i: { h: L('Esquema del banco', 'Bank schema'), p: L('Solicitudes, resultados e historial del Tenant A. Ninguna consulta del Tenant B llega aquí.', 'Tenant A’s requests, results and history. No Tenant B query reaches it.') } },
          { id: 'schemaB', x: 810, y: 170, w: 190, h: 80, c: 'ext', center: 1, t: 'schema_tenant_b', d: L('solicitudes del portal', 'portal requests'), i: { h: L('Esquema del portal', 'Portal schema'), p: L('Solicitudes, resultados e historial del Tenant B, separados del banco en la misma base.', 'Tenant B’s requests, results and history, separated from the bank in the same database.') } },
          { id: 'shared', x: 810, y: 340, w: 190, h: 90, c: 'ext', center: 1, ic: 'db', t: 'shared_data', d: L('propiedades', 'properties'), i: { h: L('Datos compartidos', 'Shared data'), p: L('Propiedades procesadas por el ETL, de solo lectura para los tenants.', 'Properties processed by the ETL, read-only for the tenants.') } },
          { id: 'dataset', x: 810, y: 480, w: 190, h: 80, c: 'extsys', center: 1, t: L('Dataset de Bogotá', 'Bogotá dataset'), d: L('CSV · 1.200 inmuebles', 'CSV · 1,200 homes'), i: { h: L('Fuente', 'Source'), p: L('1.200 inmuebles de Bogotá, 728 en venta y 472 en arriendo, con variables físicas, de ubicación, de seguridad y de costos.', '1,200 homes in Bogotá, 728 for sale and 472 for rent, with physical, location, safety and cost variables.') } }
        ];
        const edges = [
          { a: 'tenantA', b: 'api', p: [[200, 95], [270, 95]] },
          { a: 'tenantB', b: 'api', p: [[200, 225], [270, 225]] },
          { a: 'user', b: 'dash', p: [[200, 385], [270, 385]] },
          { a: 'dash', b: 'api', p: [[365, 340], [365, 270]] },
          { a: 'api', b: 'ml', p: [[460, 110], [540, 110]] },
          { a: 'models', b: 'ml', p: [[640, 200], [640, 170]] },
          { a: 'ml', b: 'schemaA', p: [[740, 90], [810, 90]] },
          { a: 'ml', b: 'schemaB', p: [[740, 140], [775, 140], [775, 210], [810, 210]] },
          { a: 'etl', b: 'shared', p: [[740, 385], [810, 385]] },
          { a: 'dataset', b: 'etl', p: [[810, 520], [640, 520], [640, 430]] }
        ];
        const sys = {
          id: 'system', name: L('Sistema', 'System'), vb: [0, 0, 1040, 580], minw: 900,
          groups: [[20, 8, 200, 440, L('Clientes', 'Clients')], [250, 8, 230, 440, 'Azure App Service'], [520, 8, 240, 440, 'Azure Container Apps'], [790, 8, 230, 440, 'PostgreSQL Flexible Server']],
          nodes, edges,
          legend: [['line', L('Solicitud o carga de datos', 'Request or data load')], ['focus', L('Entrada multi-tenant', 'Multi-tenant entry')]],
          flows: [
            { n: L('Solicitud del banco', 'Bank request'), path: ['tenantA', 'api', 'ml', 'models', 'ml', 'schemaA', 'ml', 'api', 'tenantA'] },
            { n: L('Valoración desde el tablero', 'Valuation from the dashboard'), path: ['user', 'dash', 'api', 'ml', 'api', 'dash', 'user'] },
            { n: L('Carga de datos', 'Data load'), path: ['dataset', 'etl', 'shared'] }
          ],
          intro: { h: L('Servicios separados, una base con esquemas por cliente', 'Separate services, one database with a schema per client'), p: L('La API y el tablero corren en Azure App Service; los servicios de inferencia y ETL, en Azure Container Apps; los datos, en PostgreSQL Flexible Server. En local, los mismos servicios se levantan con Docker Compose.', 'The API and the dashboard run on Azure App Service; the inference and ETL services on Azure Container Apps; the data on PostgreSQL Flexible Server. Locally, the same services start with Docker Compose.') },
          note: () => L('Reconstruido a partir de los diagramas del repositorio y del flujo de solicitud de la presentación.', 'Rebuilt from the repository diagrams and the request flow in the presentation.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Un núcleo de modelos compartido, datos separados por cliente.', 'A shared model core, data separated by client.'), L('Selecciona un componente para ver qué hace o reproduce un flujo.', 'Select a component to see what it does, or play a flow.'))}
 ${K.arch([sys])}`);
      }

      /* ---------------- 05 · TCO explorer ---------------- */
      function tco() {
        return K.section('tco', `${K.head('tco', L('Costo total de habitar', 'Total cost of occupancy'), L('Lo que el precio no muestra.', 'What the price does not show.'), L('Elige un estrato y ajusta el índice de seguridad para ver cómo se compone el TCO anual con la fórmula de la plataforma.', 'Pick a stratum and adjust the safety index to see how the annual TCO is built with the platform’s formula.'))}
 <div class="sh-tco ck-reveal" data-sh-tco>
  <div class="sh-tco-ctl">
   <div class="sh-tco-row"><span id="sh-est-l">${L('Estrato', 'Stratum')}</span><div class="sh-est" role="group" aria-labelledby="sh-est-l">${[1, 2, 3, 4, 5, 6].map(e => `<button type="button" class="ck-chip" data-sh-est="${e}" aria-pressed="${e === 4 ? 'true' : 'false'}">${e}</button>`).join('')}</div></div>
   <label class="sh-tco-row" for="sh-seg"><span>${L('Índice de seguridad', 'Safety index')} <b data-sh-segv>6,0</b> / 10</span><input id="sh-seg" type="range" min="0" max="10" step="0.5" value="6" data-sh-seg></label>
   <dl class="sh-tco-in" data-sh-in></dl>
  </div>
  <div class="sh-tco-out" aria-live="polite" data-sh-out></div>
 </div>
 <p class="sh-cap ck-reveal">${L('Simulación con la fórmula y los costos de referencia por estrato que usa el tablero. El precio de partida es la predicción promedio del modelo de venta para cada estrato; no es una tasación de un inmueble concreto.', 'Simulation with the formula and the reference costs per stratum the dashboard uses. The starting price is the sale model’s average prediction for each stratum; it is not the valuation of a specific home.')}</p>`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const lim = [
          L('El dataset tiene 1.200 inmuebles de una sola ciudad; el estrato y el área concentran la mayor parte de la importancia del modelo.', 'The dataset has 1,200 homes from a single city; stratum and area carry most of the model’s importance.'),
          L('El TCO es una fórmula simplificada: costos de referencia por estrato y un riesgo de desvalorización lineal con el índice de seguridad.', 'The TCO is a simplified formula: reference costs per stratum and a devaluation risk that is linear in the safety index.'),
          L('Con una sola instancia B1, una ráfaga simultánea hace esperar en cola a la mayoría de las solicitudes: la latencia promedio pasa de 8 s a más de 60 s.', 'With a single B1 instance, a simultaneous burst makes most requests wait in a queue: average latency goes from 8 s to over 60 s.'),
          L('El prototipo deja por fuera la administración de tenants, el CI/CD, el reentrenamiento automático y la integración en vivo con fuentes externas.', 'The prototype leaves out tenant administration, CI/CD, automatic retraining and live integration with external sources.')
        ];
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('Precisión del modelo y comportamiento en la nube.', 'Model accuracy and behaviour on the cloud.'), L('Los modelos se evaluaron con una partición 70/15/15; la plataforma, con dos tenants concurrentes y una prueba de estrés contra la API desplegada en Azure.', 'The models were evaluated with a 70/15/15 split; the platform with two concurrent tenants and a stress test against the API deployed on Azure.'))}
 ${K.metrics([[0.96, 2, '', L('R² del modelo de venta en el conjunto de prueba', 'R² of the sale model on the test set'), 'XGBoost'], [0.848, 3, '', L('R² del modelo de arriendo en el conjunto de prueba', 'R² of the rent model on the test set'), 'XGBoost'], [700, 0, '', L('solicitudes concurrentes de dos tenants, sin errores ni registros cruzados', 'concurrent requests from two tenants, with no errors or crossed records'), 'Azure'], [6, 0, ' req/s', L('throughput estable de una instancia B1 en todas las oleadas', 'stable throughput of one B1 instance across every wave'), L('Estrés', 'Stress')]])}
 <div class="sh-load ck-reveal" data-sh-load>
  <div class="sh-load-head"><h3>${L('Prueba de estrés progresiva', 'Progressive stress test')}</h3>
   <div class="sh-load-pick" role="group" aria-label="${L('Oleada', 'Wave')}">${WAVES.map((w, i) => `<button type="button" class="ck-chip" data-sh-w="${i}" aria-pressed="${i === 4 ? 'true' : 'false'}">${w.n}</button>`).join('')}</div></div>
  <div class="sh-load-body">
   <div class="sh-bars" aria-hidden="true">${WAVES.map((w, i) => `<div class="sh-bar${w.k === 'bad' ? ' is-bad' : ''}" data-sh-bar="${i}"><span style="height:${(w.avg / 65000 * 100).toFixed(1)}%"></span><b>${w.n}</b></div>`).join('')}</div>
   <dl class="sh-load-panel" aria-live="polite" data-sh-panel></dl>
  </div>
  <p class="sh-cap">${L('Altura de cada barra: latencia promedio de la oleada. Los fallos de la oleada de 800 fueron esperas en cola de más de 30 s, no errores del modelo. Las cifras varían entre corridas: en la grabada para la demo, la oleada de 800 terminó con 99,5 % de éxito.', 'Bar height: the wave’s average latency. The failures in the 800 wave were queue waits over 30 s, not model errors. Figures vary between runs: in the one recorded for the demo, the 800 wave finished with 99.5% success.')}</p>
 </div>
 <div class="sh-res">
  <div class="sh-att ck-reveal"><h3>${L('Concurrencia de los dos tenants en Azure', 'Concurrency of both tenants on Azure')}</h3>
   <table><thead><tr><th scope="col">Tenant</th><th scope="col">${L('Solicitudes', 'Requests')}</th><th scope="col">Throughput</th><th scope="col">${L('Esquema', 'Schema')}</th></tr></thead>
   <tbody><tr><th scope="row">A · Banco Nacional</th><td>200 / 200</td><td>6,5 req/s</td><td><code>schema_tenant_a</code> · 200</td></tr><tr><th scope="row">B · Portal Inmobiliario</th><td>500 / 500</td><td>5,0 req/s</td><td><code>schema_tenant_b</code> · 500</td></tr></tbody></table>
   <p class="sh-cap">${L('Todas las solicitudes se lanzaron a la vez, sin rampa: por eso la latencia promedio fue de 28 s en el banco y 78 s en el portal. El siguiente paso documentado es habilitar el autoescalado horizontal del App Service.', 'Every request was fired at once, with no ramp-up: that is why average latency was 28 s for the bank and 78 s for the portal. The documented next step is enabling horizontal autoscaling on the App Service.')}</p></div>
  <div class="sh-lim ck-reveal"><h3>${L('Limitaciones', 'Limitations')}</h3><ul>${lim.map(x => `<li>${x}</li>`).join('')}</ul></div>
 </div>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Sacar del modelo los costos de servicios', 'Keep utility costs out of the model'), heads,
            p: L('El dataset trae acueducto, energía y administración por inmueble. Esos costos dependen del estrato, así que el modelo podía aprender el estrato dos veces y presentar como señal propia lo que solo era un reflejo.', 'The dataset carries water, power and building fees per home. Those costs depend on the stratum, so the model could learn the stratum twice and present a mere reflection as its own signal.'),
            d: L('El reentrenamiento usa 14 variables físicas, de ubicación y de seguridad. Los costos solo entran en el cálculo del TCO, que es donde tienen sentido.', 'The retraining uses 14 physical, location and safety features. Costs only go into the TCO calculation, which is where they belong.'),
            w: L('Cada variable debe estar en el lugar donde explica algo.', 'Every variable belongs where it explains something.') },
          { who: 'mine', t: L('Un modelo para venta y otro para arriendo', 'One model for sale and another for rent'), heads,
            p: L('Los precios de venta están en cientos de millones de pesos y los de arriendo en cientos de miles. Un solo modelo tendría que aprender dos escalas y dos mercados.', 'Sale prices run in hundreds of millions of pesos and rents in hundreds of thousands. A single model would have to learn two scales and two markets.'),
            d: L('Dos modelos XGBoost con sus propios codificadores, cada uno con su partición 70/15/15. La API elige el modelo según el tipo de operación de la solicitud.', 'Two XGBoost models with their own encoders, each with its own 70/15/15 split. The API picks the model from the request’s operation type.'),
            w: L('Separar problemas distintos simplifica ambos.', 'Splitting distinct problems simplifies both.') },
          { who: 'mine', t: L('Encontrar el límite antes de escalar', 'Find the limit before scaling'), heads,
            p: L('Las primeras pruebas mostraban latencias altas sin explicar por qué: podía ser el modelo, la base de datos o la infraestructura.', 'The first tests showed high latencies without explaining why: it could be the model, the database or the infrastructure.'),
            d: L('Una prueba con oleadas crecientes mostró un throughput casi constante de unas 6 solicitudes por segundo y fallos solo por tiempo de espera en cola. El cuello de botella es la instancia única, no el modelo.', 'A test with growing waves showed an almost constant throughput of about 6 requests per second and failures only from queue timeouts. The bottleneck is the single instance, not the model.'),
            w: L('Medir por escalones dice qué escalar.', 'Measuring in steps tells you what to scale.') },
          { who: 'shared', t: L('Un esquema por cliente', 'One schema per client'), heads,
            p: L('Los bancos y los portales manejan información confidencial, pero mantener una base de datos por cliente multiplica el costo y la operación.', 'Banks and portals handle confidential information, but keeping one database per client multiplies cost and operations.'),
            d: L('Se evaluaron esquema compartido, esquema por tenant y base por tenant. El esquema por tenant aísla los datos dentro de un mismo PostgreSQL y permite aplicar respaldo y seguridad por esquema.', 'Shared schema, schema per tenant and database per tenant were evaluated. Schema per tenant isolates the data within one PostgreSQL and allows backup and security per schema.'),
            w: L('El aislamiento tiene niveles; se elige el que pide el dato.', 'Isolation comes in levels; choose the one the data calls for.') },
          { who: 'shared', t: L('El tenant en un header validado', 'The tenant in a validated header'), heads,
            p: L('La plataforma necesita saber de qué cliente es cada solicitud para aplicar su configuración y escribir en su esquema.', 'The platform has to know which client each request belongs to, to apply its configuration and write to its schema.'),
            d: L('Cada solicitud lleva X-Tenant-ID y la API rechaza con 401 cualquier valor que no esté registrado. El artículo propone tokens JWT por tenant para la versión de producción.', 'Every request carries X-Tenant-ID and the API rejects any unregistered value with 401. The paper proposes per-tenant JWT tokens for the production version.'),
            w: L('Un identificador explícito hace auditable cada solicitud.', 'An explicit identifier makes every request auditable.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Un modelo honesto sobre una plataforma compartida.', 'An honest model on a shared platform.'), L('Decisiones tomadas en los modelos y las pruebas, y en la arquitectura acordada con el equipo.', 'Decisions made in the models and tests, and in the architecture agreed with the team.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['chip', L('Modelos de valoración', 'Valuation models'), L('Exploración del dataset, preparación de variables, entrenamiento y evaluación de los modelos XGBoost de venta y arriendo, y el script de reentrenamiento con 14 variables.', 'Dataset exploration, feature preparation, training and evaluation of the XGBoost sale and rent models, and the 14-feature retraining script.'), ['XGBoost', 'scikit-learn', 'pandas']],
          ['link', L('API B2B multi-tenant', 'Multi-tenant B2B API'), L('Endpoint /valorar con validación de X-Tenant-ID, cálculo del TCO desglosado y Swagger, más el gateway interno que enruta al servicio de inferencia y guarda cada resultado en el esquema de su cliente.', 'The /valorar endpoint with X-Tenant-ID validation, the broken-down TCO and Swagger, plus the internal gateway that routes to the inference service and stores each result in its client’s schema.'), ['FastAPI', 'Pydantic']],
          ['db', L('Datos y aislamiento', 'Data and isolation'), L('Servicio ETL que limpia y carga el dataset, y el modelo de datos con un esquema compartido y un esquema de solicitudes por tenant.', 'The ETL service that cleans and loads the dataset, and the data model with a shared schema and a requests schema per tenant.'), ['PostgreSQL', 'ETL']],
          ['chart', L('Tablero institucional', 'Institutional dashboard'), L('Interfaz de valoración con selector de cliente y estrato, tarjetas de precio y TCO y gráfico de desglose, con la paleta azul y dorada de la plataforma.', 'The valuation interface with client and stratum selectors, price and TCO cards and a breakdown chart, in the platform’s blue and gold palette.'), ['Streamlit', 'Plotly']],
          ['cloud', L('Despliegue', 'Deployment'), L('Contenedores con Docker Compose para el entorno local y despliegue en Azure App Service, Container Apps y PostgreSQL Flexible Server.', 'Containers with Docker Compose for the local environment and deployment to Azure App Service, Container Apps and PostgreSQL Flexible Server.'), ['Docker', 'Azure']],
          ['bolt', L('Concurrencia y estrés', 'Concurrency and stress'), L('Clientes simulados para los dos tenants, la prueba de estrés por oleadas y el reporte de latencia y volumen por tenant.', 'Simulated clients for both tenants, the wave-based stress test and the latency and volume report per tenant.'), ['Python', L('Pruebas de carga', 'Load testing')]]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('La implementación del prototipo quedó a mi cargo, de los datos al despliegue.', 'I was in charge of implementing the prototype, from the data to the deployment.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('El planteamiento del problema, el estado del arte, la arquitectura de referencia, las decisiones de diseño, el artículo y la presentación los construimos entre los tres integrantes.', 'The problem statement, the state of the art, the reference architecture, the design decisions, the paper and the presentation were built by the three of us together.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Documentación del proyecto.', 'Project documentation.'), '')}
 ${K.docs(window.SH_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Juan Sebastián Ortega', 'Jeimy Alejandra Yaya'])}
 ${K.links([['https://github.com/Eliza-05/smarthome-valuator-PTIA', L('Repositorio en GitHub', 'GitHub repository')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L } = K;
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });
      const cop = v => '$ ' + K.num(Math.round(v), 0);
      const mill = v => K.num(v / 1e6, v >= 1e9 ? 0 : 1) + ' M';

      /* TCO explorer */
      const t = root.querySelector('[data-sh-tco]');
      if (t) {
        const ests = [...t.querySelectorAll('[data-sh-est]')], seg = t.querySelector('[data-sh-seg]'), segv = t.querySelector('[data-sh-segv]'), inp = t.querySelector('[data-sh-in]'), out = t.querySelector('[data-sh-out]');
        let est = 4;
        const draw = () => {
          const s = +seg.value, [ac, en, ad] = COST[est], p = PRICE[est];
          const serv = (ac + en) * 12, adm = ad * 12, risk = p * (10 - s) / 100, tot = serv + adm + risk, mx = Math.max(serv, adm, risk) || 1;
          segv.textContent = K.num(s, 1);
          ests.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.shEst === est)));
          inp.innerHTML = `<div><dt>${L('Precio de referencia', 'Reference price')}</dt><dd>${mill(p)} COP</dd></div><div><dt>${L('Acueducto + energía / mes', 'Water + power / month')}</dt><dd>${cop(ac + en)}</dd></div><div><dt>${L('Administración / mes', 'Building fees / month')}</dt><dd>${cop(ad)}</dd></div>`;
          const row = (n, v, c) => `<div class="sh-row"><span>${n}</span><div class="sh-trk"><i class="${c}" style="width:${(v / mx * 100).toFixed(1)}%"></i></div><b>${cop(v)}</b></div>`;
          out.innerHTML = `<small>${L('TCO anual proyectado', 'Projected annual TCO')}</small><strong>${cop(tot)} <em>COP</em></strong><p>${L('Equivale a', 'Equals')} <b>${cop(tot / 12)}</b> ${L('al mes y al', 'per month and')} <b>${K.pct(tot / p * 100, 1)}</b> ${L('del precio.', 'of the price.')}</p>${row(L('Servicios', 'Utilities'), serv, 'c1')}${row(L('Administración', 'Building fees'), adm, 'c2')}${row(L('Riesgo de desvalorización', 'Devaluation risk'), risk, 'c3')}`;
        };
        ests.forEach(b => K.on(b, 'click', () => { est = +b.dataset.shEst; draw(); }));
        K.on(seg, 'input', draw);
        draw();
      }

      /* Stress explorer */
      const ld = root.querySelector('[data-sh-load]');
      if (ld) {
        const btns = [...ld.querySelectorAll('[data-sh-w]')], bars = [...ld.querySelectorAll('[data-sh-bar]')], panel = ld.querySelector('[data-sh-panel]');
        const show = i => {
          const w = WAVES[i];
          btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
          bars.forEach((b, k) => b.classList.toggle('is-on', k === i));
          panel.innerHTML = `<div><dt>${L('Exitosas', 'Successful')}</dt><dd>${w.ok} / ${w.n}</dd></div><div><dt>${L('Tasa de éxito', 'Success rate')}</dt><dd>${K.pct(w.rate, w.rate % 1 ? 1 : 0)}</dd></div><div><dt>Throughput</dt><dd>${K.num(w.tp, 1)} req/s</dd></div><div><dt>${L('Latencia promedio', 'Average latency')}</dt><dd>${K.num(w.avg / 1000, 1)} s</dd></div><div><dt>${L('Latencia p95', 'p95 latency')}</dt><dd>${K.num(w.p95 / 1000, 1)} s</dd></div><div class="sh-diag sh-diag-${w.k}"><dt>${L('Estado', 'Status')}</dt><dd>${w.k === 'bad' ? L('Degradado: la cola supera el tiempo de espera', 'Degraded: the queue exceeds the timeout') : L('Estable', 'Stable')}</dd></div>`;
        };
        btns.forEach((b, i) => K.on(b, 'click', () => show(i)));
        show(4);
      }
    }
  };
})();
