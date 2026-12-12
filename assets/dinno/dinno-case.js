/* DiNNo case study — scrollytelling, full demo, interactive architecture,
   technical challenges and verified results. Loaded on demand by index.html.
   Every claim here is backed by the DiNNo-team repositories (develop, 23 Nov 2026)
   or by the team's documents; projections are labelled as such. */
(function () {
  'use strict';
  const BASE = 'assets/dinno/';
  const GH = 'https://github.com/DiNNo-team/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function mount(view, p) {
    const es = !!window.AURORA_ES, L = (a, b) => es ? a : b;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const R = () => reduce.matches;
    const cleanups = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); cleanups.push(() => el.removeEventListener(ev, fn, o)); };
    const pr = (repo, n) => `<a href="${GH}${repo}/pull/${n}" target="_blank" rel="noopener noreferrer">${repo === 'backend' ? 'API' : repo === 'frontend' ? 'Web' : 'App'} #${n}</a>`;
    const code = s => `<code>${esc(s)}</code>`;
    const num = n => n.toLocaleString(es ? 'es-CO' : 'en-US');

    /* ---------------- hero ---------------- */
    const hero = view.querySelector('.cs-vis');
    if (hero) {
      hero.className = 'cs-vis dx-hero';
      hero.innerHTML = `<img src="${BASE}clips/05-realtime.webp" width="1280" height="720" alt="${L('Panel web del restaurante y app del comensal de DiNNo mostrando una reserva en tiempo real', 'DiNNo restaurant dashboard and diner app showing a reservation in real time')}" fetchpriority="high" decoding="async"><div class="dx-hero-mark"><span class="dx-live" aria-hidden="true"></span><div><div class="dx-logo">Di<b>NNo</b></div><small>${L('DILE NO A LA ESPERA', 'SAY NO TO WAITING')}</small></div></div>`;
    }

    /* ---------------- chapter nav ---------------- */
    const chapters = [
      ['problem', L('Reto', 'Challenge')], ['walk', L('Recorrido', 'Walkthrough')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['engineering', L('Retos técnicos', 'Engineering')],
      ['contribution', L('Mi aporte', 'My role')], ['outcome', L('Resultados', 'Results')]
    ];
    const toc = view.querySelector('.case-toc');
    if (toc) {
      toc.classList.add('dx-toc');
      toc.querySelector('.case-nav-tabs').innerHTML = chapters.map(([id, t], i) => `<button type="button" data-dx-chapter="${id}" aria-current="${i === 0}">${t}</button>`).join('');
    }
    view.querySelectorAll('.case-chapter').forEach(s => s.remove());


    /* ======================================================= */
    /* 01 · PROBLEM                                             */
    /* ======================================================= */
    function problemHTML() {
      const tries = [
        [L('Restaurante cerca de la oficina', 'Restaurant near the office'), L('Lleno', 'Full')],
        [L('El de la esquina', 'The one on the corner'), L('Lleno', 'Full')],
        [L('Uno a dos cuadras', 'One two blocks away'), L('20 min de espera', '20 min wait')]
      ];
      return `<section class="dx-chapter" id="case-problem" aria-labelledby="dx-h-problem">
 <div class="dx-kicker dx-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="dx-problem">
  <div>
   <h2 id="dx-h-problem" class="dx-reveal">${L('Encontrar restaurante es fácil. Encontrar mesa ahora, no.', 'Finding a restaurant is easy. Finding a table now is not.')}</h2>
   <p class="dx-lead dx-reveal">${L('A la hora del almuerzo en Bogotá, el comensal va de puerta en puerta preguntando si hay mesa, y el restaurante con mesas libres no tiene cómo decirlo. Las plataformas de reservas resuelven el «más tarde»; DiNNo resuelve el «ahora».', 'At lunchtime in Bogotá, diners go door to door asking for a table, and restaurants with free tables have no way to say so. Booking platforms solve “later”; DiNNo solves “now”.')}</p>
   <p class="dx-quote dx-reveal">${L('DiNNo muestra dónde <em>sí</em> hay mesa en este momento y la retiene hasta 15 minutos mientras el comensal llega.', 'DiNNo shows where there <em>is</em> a table right now and holds it for up to 15 minutes while the diner gets there.')}</p>
  </div>
  <div class="dx-clock dx-glass dx-reveal" aria-label="${L('Escenario ilustrativo', 'Illustrative scenario')}">
   <div class="dx-clock-time">12:35<small>p. m.</small></div>
   <div class="dx-tries">${tries.map(([w, r]) => `<div class="dx-try"><b>${w}</b><span>${r}</span></div>`).join('')}
    <div class="dx-try is-ok"><b>DiNNo · ${L('Mesa 09, 4 personas', 'Table 09, party of 4')}</b><span>${L('Retenida 15:00', 'Held 15:00')}</span></div></div>
   <p>${L('Escenario del pitch del equipo: menos de 60 minutos para almorzar. Ilustrativo, no es una medición.', 'Scenario from the team pitch: under 60 minutes for lunch. Illustrative, not a measurement.')}</p>
  </div>
 </div>
 <div class="dx-star dx-reveal">
  <div><b>${L('SITUACIÓN', 'SITUATION')}</b><p>${L('Equipo de <strong>cinco estudiantes</strong>, 2026. Producto completo: app móvil, web para restaurantes y administración, API y nube.', 'A team of <strong>five students</strong>, 2026. A complete product: mobile app, web for restaurants and admins, API and cloud.')}</p></div>
  <div><b>${L('TAREA', 'TASK')}</b><p>${L('Mi rol: <strong>arquitectura y backend</strong>. Que una mesa física nunca se entregue dos veces, con disponibilidad en tiempo real y cobro solo por llegada.', 'My role: <strong>architecture and backend</strong>. A physical table must never be given out twice, with real-time availability and charging only on arrival.')}</p></div>
  <div><b>${L('ACCIÓN', 'ACTION')}</b><p>${L('Monolito modular en <strong>NestJS</strong>, transacciones PostgreSQL con <strong>SKIP LOCKED</strong>, eventos tras el commit hacia Socket.IO y despliegue en Azure con CI/CD.', 'A <strong>NestJS</strong> modular monolith, PostgreSQL transactions with <strong>SKIP LOCKED</strong>, after-commit events to Socket.IO, and Azure deployment with CI/CD.')}</p></div>
  <div><b>${L('RESULTADO', 'RESULT')}</b><p>${L('Producto funcionando de punta a punta y <strong>3.554 pruebas automatizadas</strong> documentadas. El piloto en Calle 72 es una meta, no un resultado.', 'An end-to-end working product and <strong>3,554 automated tests</strong> on record. The Calle 72 pilot is a goal, not a result.')}</p></div>
 </div>
 <div class="dx-actors">
  ${[[L('Comensal', 'Diner'), L('App móvil', 'Mobile app'), L('Ve en el mapa restaurantes abiertos con mesa para su grupo, reserva en un toque y presenta un QR al llegar.', 'Sees open restaurants with a table for the party on a map, books in one tap and shows a QR on arrival.')],
         [L('Restaurante', 'Restaurant'), L('Plataforma web', 'Web platform'), L('Gestiona mesas, zonas y plano, recibe reservas en vivo, valida el código y entiende su demanda.', 'Manages tables, zones and floor plan, receives live bookings, validates codes and understands demand.')],
         [L('Administrador DiNNo', 'DiNNo admin'), L('Plataforma web', 'Web platform'), L('Aprueba, rechaza, suspende y reactiva restaurantes, sigue la plataforma y registra el cobro mensual.', 'Approves, rejects, suspends and reactivates restaurants, follows the platform and records monthly billing.')]]
        .map(([t, k, d]) => `<div class="dx-actor dx-reveal"><span class="dx-chip is-dn"><i></i>${k}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
 </div>
 <div class="dx-constraints dx-reveal">
  ${[L('Bogotá · UTC−5', 'Bogotá · UTC−5'), L('Una réplica en el piloto', 'One replica in the pilot'), L('Sin pasarela de pagos: cobro mensual manual', 'No payment gateway: manual monthly billing'), L('Identidad delegada a Firebase', 'Identity delegated to Firebase'), L('47 requisitos funcionales · 21 no funcionales · 23 casos de uso', '47 functional · 21 non-functional requirements · 23 use cases')].map(t => `<span class="dx-chip">${t}</span>`).join('')}
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 02 · WALKTHROUGH (scrollytelling with real clips)        */
    /* ======================================================= */
    const M = L('Comensal · móvil', 'Diner · mobile'), W = L('Restaurante · web', 'Restaurant · web'), A = L('Administración · web', 'Admin · web'), WM = L('Web + móvil', 'Web + mobile');
    const STEPS = [
      { id: '01-search', actor: M, t: L('Mesas libres, ahora mismo.', 'Free tables, right now.'),
        d: L('La app ubica al comensal y muestra los restaurantes abiertos con su estado en vivo: disponible, pocas mesas o sin mesas.', 'The app locates the diner and shows open restaurants with their live state: available, few tables or none.'),
        u: [code('GET /v1/search/restaurants'), L('Regla pura de disponibilidad: hora de Bogotá, horario del día y umbral del 30 % para «pocas mesas».', 'A pure availability rule: Bogotá time, today’s schedule and a 30% threshold for “few tables”.'), L('Solo restaurantes aprobados y abiertos, ordenados por distancia.', 'Only approved, open restaurants, sorted by distance.')],
        own: [['backend', 36], ['backend', 37]],
        spots: [[68, 35, L('Pines con estado', 'Pins with state'), L('Color, forma y palabra: el estado nunca depende solo del color.', 'Colour, shape and word: state never relies on colour alone.')], [70, 85, L('Tarjeta del restaurante', 'Restaurant card'), L('Distancia y mesas libres calculadas en el backend.', 'Distance and free tables computed on the backend.')]] },
      { id: '02-filters', actor: M, t: L('Filtros que cuentan personas.', 'Filters that count people.'),
        d: L('El comensal indica cuántas personas son y la categoría; solo aparecen restaurantes con una mesa activa donde quepa el grupo.', 'The diner sets party size and category; only restaurants with an active table that fits the party appear.'),
        u: [code('partySize · category · radiusKm'), L('Parámetros validados con DTO en el borde de la API.', 'Parameters validated with DTOs at the API edge.'), L('Capacidad por mesa entre 1 y 20, garantizada con CHECK en PostgreSQL.', 'Table capacity between 1 and 20, enforced by a PostgreSQL CHECK.')],
        own: [['backend', 37]],
        spots: [[70, 50, L('Categorías', 'Categories'), L('Filtro por tipo de cocina.', 'Filter by cuisine.')], [66, 66, L('Tamaño del grupo', 'Party size'), L('Define qué mesas son candidatas.', 'Decides which tables are candidates.')]] },
      { id: '03-detail', actor: M, t: L('Todo lo que decide la visita.', 'Everything that decides the visit.'),
        d: L('Estado en vivo, horario del día y mesas por capacidad antes de reservar.', 'Live state, today’s hours and tables by capacity before booking.'),
        u: [code('GET /v1/restaurants/:id/public'), L('Vista pública sin datos internos; solo restaurantes aprobados.', 'A public view without internal data; approved restaurants only.'), L('Horario semanal en restaurant_schedules (días 1–7, 24 h o franja).', 'Weekly hours in restaurant_schedules (days 1–7, 24 h or a time range).')],
        own: [['backend', 37]],
        spots: [[64, 33, L('Estado actual', 'Current state'), L('Calculado con la misma regla de la búsqueda.', 'Computed with the same rule as search.')], [70, 60, L('Horario', 'Hours'), L('En hora de Bogotá, sin depender del reloj del teléfono.', 'In Bogotá time, independent of the phone clock.')], [75, 92, L('Reservar', 'Book'), L('Dispara la transacción de asignación de mesa.', 'Triggers the table-assignment transaction.')]] },
      { id: '04-reserve', actor: M, t: L('Reservada en un toque.', 'Booked in one tap.'),
        d: L('El backend asigna la mesa más pequeña donde cabe el grupo, la retiene hasta 15 minutos y genera un código. Si dos personas piden la última mesa a la vez, solo una la obtiene.', 'The backend assigns the smallest table that fits, holds it for up to 15 minutes and issues a code. If two people ask for the last table at once, only one gets it.'),
        u: [code('POST /v1/reservations'), L('Transacción con SELECT … FOR UPDATE SKIP LOCKED y revalidación bajo bloqueo.', 'A transaction with SELECT … FOR UPDATE SKIP LOCKED and re-validation under the lock.'), L('Índices únicos parciales: una reserva activa por mesa, por comensal y por código.', 'Partial unique indexes: one active reservation per table, per diner and per code.'), L('expires_at en PostgreSQL es la fuente de verdad del temporizador.', 'expires_at in PostgreSQL is the timer’s source of truth.')],
        own: [['backend', 49], ['backend', 50]],
        spots: [[70, 38, L('Cuenta regresiva', 'Countdown'), L('Sincronizada con la hora del servidor y un reloj monotónico.', 'Synced to server time with a monotonic clock.')], [70, 57, L('Código de 6 caracteres', '6-character code'), L('Alfabeto de 31 símbolos sin 0, O, 1, I ni L.', 'A 31-symbol alphabet without 0, O, 1, I or L.')]] },
      { id: '05-realtime', actor: WM, dual: [L('Móvil: crea la reserva', 'Mobile: creates the booking'), 'COMMIT → Socket.IO', L('Web: contador y aviso', 'Web: counter and toast')], t: L('La reserva llega al instante.', 'The booking arrives instantly.'),
        d: L('Sin recargar, el panel del restaurante suma la reserva, muestra un aviso y la mesa pasa a «Reservada», mientras el teléfono sigue la cuenta regresiva.', 'Without reloading, the dashboard counts the booking, shows a toast and the table turns “Reserved”, while the phone keeps counting down.'),
        u: [L('Eventos publicados solo después del COMMIT: ', 'Events published only after COMMIT: ') + code('reservation.created') + ' · ' + code('availability.changed'), L('Salas asignadas por el servidor: ', 'Server-assigned rooms: ') + code('restaurant:{id}') + ' · ' + code('diner:{id}') + ' · ' + code('diners'), L('Si el socket se cae, los clientes vuelven a consultar periódicamente.', 'If the socket drops, clients fall back to periodic polling.')],
        own: [['backend', 40], ['backend', 49]],
        spots: [[20, 38, L('Contadores', 'Counters'), L('Se actualizan con el evento, sin recargar.', 'Updated from the event, no reload.')], [42, 25, L('Aviso', 'Toast'), 'reservation.created'], [87, 36, L('Móvil', 'Mobile'), L('La misma reserva, vista por el comensal.', 'The same booking, as the diner sees it.')]] },
      { id: '06-qr', actor: M, t: L('El comensal muestra su QR.', 'The diner shows a QR.'),
        d: L('Al llegar, la app presenta el código QR y el código alfanumérico de su reserva activa.', 'On arrival, the app shows the QR and the alphanumeric code of the active booking.'),
        u: [code('GET /v1/reservations/active'), L('El QR contiene el mismo código de 6 caracteres: se puede escanear o digitar.', 'The QR holds the same 6-character code: scan it or type it.')],
        own: [['backend', 49]], ownNote: L('Interfaz móvil: equipo', 'Mobile UI: team'),
        spots: [[70, 50, 'QR', L('Lo lee la cámara del panel web (jsQR) o un lector.', 'Read by the web dashboard camera (jsQR) or a scanner.')]] },
      { id: '07-checkin', actor: WM, dual: [L('Web: valida el código', 'Web: validates the code'), 'COMMIT → Socket.IO', L('Móvil: «Completada»', 'Mobile: “Completed”')], t: L('Check-in en un segundo.', 'Check-in in a second.'),
        d: L('El restaurante valida el código. La reserva pasa a completada, la mesa a ocupada y se registra el cobro de ese check-in.', 'The restaurant validates the code. The booking becomes completed, the table occupied, and that check-in’s fee is recorded.'),
        u: [code('POST /v1/restaurants/me/check-ins'), L('Idempotente: el índice único por reserva impide cobrar dos veces.', 'Idempotent: a unique index per booking prevents double charging.'), L('Tarifa guardada en el registro: personas × COP 1.500 (fee_cop).', 'Fee stored on the record: party size × COP 1,500 (fee_cop).')],
        own: [['backend', 49], ['backend', 83]],
        spots: [[37, 40, L('Validar código', 'Validate code'), L('Lector, cámara o teclado.', 'Scanner, camera or keyboard.')], [87, 22, L('Estado en el móvil', 'Status on mobile'), 'reservation.checked_in']] },
      { id: '08-floor', actor: W, t: L('Cada mesa, sincronizada.', 'Every table, in sync.'),
        d: L('Plano por zonas con el estado de cada mesa. Los cambios manuales y los de las reservas quedan en la bitácora.', 'A floor plan by zone with each table’s state. Manual changes and booking-driven ones are logged.'),
        u: [code('PATCH /v1/tables/:id/status') + ' · ' + code('PUT /v1/tables/plan'), L('Bitácora table_logs con estado anterior, nuevo y origen del cambio.', 'table_logs records previous state, new state and the source of the change.'), L('Estados: disponible, reservada y ocupada; las mesas inactivas no se ofrecen.', 'States: available, reserved and occupied; inactive tables are never offered.')],
        own: [['backend', 9], ['backend', 10]], ownNote: L('Editor del plano: equipo', 'Plan editor: team'),
        spots: [[40, 75, L('Plano', 'Floor plan'), L('Posición, forma y zona de cada mesa.', 'Position, shape and zone of each table.')]] },
      { id: '09-summary', actor: W, t: L('Entiende tu demanda.', 'Understand your demand.'),
        d: L('Ingresos por check-in del mes, calendario diario, mapa de calor por día y hora y comparación con el periodo anterior.', 'Check-in revenue for the month, a daily calendar, a day-by-hour heatmap and a comparison with the previous period.'),
        u: [code('GET /v1/restaurants/me/summary'), L('Agregados por fecha y por día/hora en hora de Bogotá.', 'Aggregates by date and by day/hour in Bogotá time.'), L('Estado de cuenta mensual del restaurante.', 'The restaurant’s monthly statement.')],
        own: [['backend', 61], ['backend', 76], ['frontend', 101]],
        spots: [[30, 60, L('Mapa de calor', 'Heatmap'), L('Check-ins por día de la semana y hora.', 'Check-ins by weekday and hour.')]] },
      { id: '10-ai', actor: W, t: L('Recomendaciones con IA.', 'AI recommendations.'),
        d: L('Un informe semanal compara los últimos 7 días con los 7 anteriores. El modelo no escribe cifras: usa marcadores que el backend reemplaza por datos calculados.', 'A weekly report compares the last 7 days with the previous 7. The model never writes numbers: it uses placeholders the backend fills with computed data.'),
        u: [code('GET /v1/restaurants/me/insights'), L('Claude (API de Anthropic) con salida validada; si falla, plantillas.', 'Claude (Anthropic API) with validated output; templates as fallback.'), L('Solo agregados, sin datos personales; caché de 1 hora.', 'Aggregates only, no personal data; 1-hour cache.')],
        team: L('Módulo de IA: Santiago Carmona', 'AI module: Santiago Carmona'), spots: [] },
      { id: '11-admin', actor: A, t: L('Ganamos cuando el comensal llega.', 'We earn when the diner arrives.'),
        d: L('El panel de DiNNo aprueba o rechaza restaurantes, suspende y reactiva, sigue la plataforma y marca el cobro mensual como pagado.', 'The DiNNo panel approves or rejects restaurants, suspends and reactivates, follows the platform and marks monthly billing as paid.'),
        u: [code('GET /v1/admin/overview') + ' · ' + code('/admin/platform/metrics'), code('POST /v1/admin/billing/:restaurantId/:month/mark-paid'), L('Cierre mensual en billing_periods: uno por restaurante y mes.', 'Monthly close in billing_periods: one per restaurant and month.')],
        own: [['backend', 61], ['backend', 70], ['backend', 71], ['frontend', 91], ['frontend', 98]], spots: [] }
    ];

    function walkHTML() {
      return `<section class="dx-chapter" id="case-walk" aria-labelledby="dx-h-walk">
 <div class="dx-kicker dx-reveal">02 · ${L('Recorrido del producto', 'Product walkthrough')}</div>
 <h2 id="dx-h-walk" class="dx-reveal">${L('De la búsqueda al check-in.', 'From search to check-in.')}</h2>
 <p class="dx-lead dx-reveal">${L('Desplázate: cada paso reproduce un fragmento real de la demo y muestra qué parte del sistema lo resuelve. Los puntos naranjas explican detalles de la pantalla. Los datos son de demostración.', 'Scroll: each step plays a real fragment of the demo and shows which part of the system handles it. The orange dots explain on-screen details. The data is demo data.')}</p>
 <div class="dx-scrolly dx-wide">
  <div class="dx-stage-wrap">
   <figure class="dx-stage dx-glass" aria-label="${L('Reproductor del recorrido', 'Walkthrough player')}">
    <div class="dx-frame"><div class="dx-canvas"><video muted playsinline loop preload="none" aria-describedby="dx-stage-title"></video><div class="dx-spots"></div></div><div class="dx-tip" role="status" aria-live="polite"></div>
     <button type="button" class="dx-playbtn" hidden aria-label="${L('Reproducir fragmento', 'Play clip')}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg></button></div>
    <figcaption class="dx-stage-bar">
     <div class="dx-progress" role="tablist" aria-label="${L('Pasos', 'Steps')}">${STEPS.map((s, i) => `<button type="button" role="tab" data-go="${i}" aria-label="${L('Paso', 'Step')} ${i + 1}: ${esc(s.t)}"><span></span></button>`).join('')}</div>
     <span class="dx-count" aria-live="polite">01 / ${STEPS.length}</span>
     <span class="dx-stage-title" id="dx-stage-title"></span>
     <div class="dx-ctrl">
      <button type="button" class="dx-icon" data-walk="pause" aria-label="${L('Pausar', 'Pause')}">❚❚</button>
      <button type="button" class="dx-icon" data-walk="prev" aria-label="${L('Paso anterior', 'Previous step')}">‹</button>
      <button type="button" class="dx-icon" data-walk="next" aria-label="${L('Paso siguiente', 'Next step')}">›</button>
     </div>
    </figcaption>
   </figure>
  </div>
  <ol class="dx-steps">${STEPS.map((s, i) => `<li class="dx-step" data-step="${i}"><div class="dx-step-in">
   <div class="dx-step-meta"><span class="dx-step-n">${String(i + 1).padStart(2, '0')}</span><span class="dx-chip is-pt"><i></i>${s.actor}</span></div>
   <h3>${s.t}</h3><p>${s.d}</p>
   ${s.dual ? `<div class="dx-sync" aria-label="${L('Comparación sincronizada', 'Synchronised comparison')}"><span>${s.dual[0]}</span><i>→</i><span class="mono">${s.dual[1]}</span><i>→</i><span>${s.dual[2]}</span></div>` : ''}
   <div class="dx-under"><small>${L('BAJO EL CAPÓ', 'UNDER THE HOOD')}</small><ul>${s.u.map(x => `<li><span>${x}</span></li>`).join('')}</ul></div>
   <div class="dx-own">${s.own ? `<span class="dx-chip is-dn"><i></i>${L('Mi código', 'My code')}</span>${s.own.map(([r, n]) => pr(r, n)).join(' ')}${s.ownNote ? ` · ${s.ownNote}` : ''}` : `<span class="dx-chip"><i></i>${L('Equipo', 'Team')}</span>${s.team}`}</div>
  </div></li>`).join('')}</ol>
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 03 · FULL DEMO                                           */
    /* ======================================================= */
    const CHAPTERS = [[0, L('Apertura', 'Opening')], [5.6, L('Búsqueda', 'Search')], [15, L('Filtros', 'Filters')], [21.8, L('Detalle', 'Details')], [28.8, L('Reserva', 'Booking')], [36.8, L('Tiempo real', 'Real time')], [45.8, 'QR'], [50.8, 'Check-in'], [58.8, L('Plano de mesas', 'Floor plan')], [64.8, L('Resumen', 'Summary')], [71.8, L('Informe con IA', 'AI report')], [78.8, L('Administración', 'Admin')], [84, L('Cierre', 'Closing')]];
    const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    function demoHTML() {
      return `<section class="dx-chapter" id="case-demo" aria-labelledby="dx-h-demo">
 <div class="dx-kicker dx-reveal">03 · Demo</div>
 <h2 id="dx-h-demo" class="dx-reveal">${L('Noventa segundos de producto.', 'Ninety seconds of product.')}</h2>
 <p class="dx-lead dx-reveal">${L('El video completo de la demo, sin cortes. Salta a cualquier capítulo; el video no se descarga hasta que lo reproduces.', 'The complete demo video, uncut. Jump to any chapter; the video does not download until you play it.')}</p>
 <div class="dx-demo dx-glass dx-wide dx-reveal">
  <div class="dx-demo-player"><video controls playsinline preload="none" poster="${BASE}dinno-demo-poster.webp" aria-label="${L('Video demo de DiNNo, 90 segundos, sin audio', 'DiNNo demo video, 90 seconds, no audio')}"><source src="${BASE}dinno-demo.mp4" type="video/mp4"></video></div>
  <div class="dx-demo-ch" role="list"><small>${L('CAPÍTULOS', 'CHAPTERS')}</small>${CHAPTERS.map(([t, n], i) => `<button type="button" role="listitem" data-t="${t}" aria-current="${i === 0}"><span>${mmss(t)}</span>${n}</button>`).join('')}</div>
 </div>
 <p class="dx-demo-note dx-wide">${L('Video sin audio con datos de demostración (restaurantes, reservas y montos). 1280 × 720, 4,5 MB.', 'Silent video with demo data (restaurants, bookings and amounts). 1280 × 720, 4.5 MB.')}</p>
</section>`;
    }

    /* ======================================================= */
    /* 04 · ARCHITECTURE                                        */
    /* ======================================================= */
    const DIAGRAMS = buildDiagrams();
    function archHTML() {
      return `<section class="dx-chapter" id="case-architecture" aria-labelledby="dx-h-arch">
 <div class="dx-kicker dx-reveal">04 · ${L('Arquitectura', 'Architecture')}</div>
 <h2 id="dx-h-arch" class="dx-reveal">${L('Siete vistas de un mismo sistema.', 'Seven views of one system.')}</h2>
 <p class="dx-lead dx-reveal">${L('Diagramas reconstruidos a partir del código. Selecciona un elemento para resaltar sus conexiones, reproduce un recorrido o acerca la vista.', 'Diagrams rebuilt from the code. Select an element to highlight its connections, play a request path or zoom in.')}</p>
 <div class="dx-arch dx-glass dx-wide dx-reveal">
  <div class="dx-arch-head"><div class="dx-tabs" role="tablist" aria-label="${L('Vistas de arquitectura', 'Architecture views')}">${DIAGRAMS.map((d, i) => `<button type="button" role="tab" id="dx-tab-${d.id}" aria-controls="dx-arch-svg" aria-selected="${i === 0}" data-diagram="${i}">${d.name}</button>`).join('')}</div>
   <div class="dx-arch-tools"></div></div>
  <div class="dx-arch-body">
   <div class="dx-svgbox" id="dx-arch-svg" role="tabpanel"><div class="dx-svgmount"></div><div class="dx-svgfoot" data-hint="${L('Desliza para explorar →', 'Swipe to explore →')}"><div class="dx-legend"></div>
    <div class="dx-zoom"><button type="button" data-zoom="in" aria-label="${L('Acercar', 'Zoom in')}">+</button><button type="button" data-zoom="out" aria-label="${L('Alejar', 'Zoom out')}">−</button><button type="button" data-zoom="reset" aria-label="${L('Restablecer vista', 'Reset view')}">⟲</button></div></div></div>
   <aside class="dx-panel" aria-live="polite"></aside>
  </div>
  <p class="dx-scope"></p>
 </div>
</section>`;
    }

    function buildDiagrams() {
      const info = (h, p, li) => ({ h, p, li: li || [] });
      // ---- C4 context ----
      const ctx = {
        id: 'ctx', name: L('Contexto (C4)', 'Context (C4)'), vb: [0, 0, 1000, 600],
        intro: info(L('Contexto y contenedores', 'Context and containers'), L('Tres tipos de usuario, dos clientes, una API y cinco servicios externos. Selecciona cualquier caja.', 'Three user types, two clients, one API and five external services. Select any box.')),
        groups: [[205, 30, 260, 545, L('CLIENTES', 'CLIENTS')], [490, 150, 265, 425, L('BACKEND · AZURE', 'BACKEND · AZURE'), 'end']],
        nodes: [
          { id: 'diner', x: 15, y: 75, w: 160, h: 64, c: 'person', k: L('PERSONA', 'PERSON'), t: L('Comensal', 'Diner'), s: 'Android · iOS', i: info(L('Comensal', 'Diner'), L('Busca, reserva, cancela y presenta su código. Una sola reserva activa a la vez.', 'Searches, books, cancels and shows the code. One active booking at a time.')) },
          { id: 'rest', x: 15, y: 300, w: 160, h: 64, c: 'person', k: L('PERSONA', 'PERSON'), t: L('Restaurante', 'Restaurant'), s: L('dueño o personal', 'owner or staff'), i: info(L('Restaurante', 'Restaurant'), L('Opera mesas, plano y zonas, hace check-in y consulta resumen e informe con IA. Su acceso depende del estado de aprobación.', 'Runs tables, plan and zones, checks guests in and reads the summary and AI report. Access depends on approval status.')) },
          { id: 'admin', x: 15, y: 470, w: 160, h: 64, c: 'person', k: L('PERSONA', 'PERSON'), t: L('Admin DiNNo', 'DiNNo admin'), s: L('equipo DiNNo', 'DiNNo team'), i: info(L('Administrador', 'Administrator'), L('Aprueba, rechaza, suspende y reactiva restaurantes; marca cobros mensuales y ve métricas.', 'Approves, rejects, suspends and reactivates restaurants; marks monthly billing and sees metrics.')) },
          { id: 'app', x: 230, y: 70, w: 210, h: 76, k: L('CONTENEDOR', 'CONTAINER'), t: L('App móvil', 'Mobile app'), s: 'Expo SDK 57 · React Native', i: info(L('App móvil', 'Mobile app'), L('Expo Router, NativeWind, TanStack Query y zustand. Mapa con react-native-maps y notificaciones con expo-notifications.', 'Expo Router, NativeWind, TanStack Query and zustand. Maps with react-native-maps and notifications with expo-notifications.'), [L('Cuenta regresiva sincronizada con la hora del servidor', 'Countdown synced to server time'), L('163 pruebas con Jest', '163 tests with Jest')]) },
          { id: 'auth', x: 230, y: 268, w: 210, h: 70, c: 'ext', k: 'SaaS', t: 'Firebase Auth', s: L('identidad · verificación de correo', 'identity · email verification'), i: info('Firebase Authentication', L('Registro, inicio de sesión y verificación de correo. DiNNo nunca recibe contraseñas: la API valida el token de identidad.', 'Sign-up, sign-in and email verification. DiNNo never receives passwords: the API validates the ID token.')) },
          { id: 'web', x: 230, y: 455, w: 210, h: 76, k: L('CONTENEDOR', 'CONTAINER'), t: L('Plataforma web', 'Web platform'), s: 'React 19 · Vite 8', i: info(L('Plataforma web', 'Web platform'), L('Una sola aplicación con vistas por rol: restaurante (incluido registro y solicitud) y administración.', 'One app with role-based views: restaurant (including sign-up and request) and administration.'), [L('TanStack Query, Radix, Tailwind 4, jsQR', 'TanStack Query, Radix, Tailwind 4, jsQR'), L('823 pruebas con Vitest', '823 tests with Vitest')]) },
          { id: 'api', x: 515, y: 185, w: 215, h: 96, c: 'core', k: 'API', t: 'NestJS 12 · Node 24', s: L('monolito modular · REST + Socket.IO', 'modular monolith · REST + Socket.IO'), i: info('API NestJS', L('Seis módulos de dominio, prefijo /v1, Helmet, rate limiting y un gateway Socket.IO. Programador de vencimientos integrado.', 'Six domain modules, /v1 prefix, Helmet, rate limiting and a Socket.IO gateway. Built-in expiry scheduler.'), [L('TypeORM 1.1 con migraciones escritas a mano', 'TypeORM 1.1 with hand-written migrations'), L('2.568 pruebas (unitarias, e2e y con PostgreSQL real)', '2,568 tests (unit, e2e and real PostgreSQL)')]) },
          { id: 'pg', x: 515, y: 455, w: 102, h: 76, c: 'data', k: 'DATA', t: 'PostgreSQL', s: '17', i: info('PostgreSQL 17', L('Fuente de verdad: reservas, mesas, check-ins y cobros. Transacciones, bloqueos de fila, CHECK e índices únicos parciales.', 'Source of truth: bookings, tables, check-ins and billing. Transactions, row locks, CHECKs and partial unique indexes.')) },
          { id: 'redis', x: 628, y: 455, w: 102, h: 76, c: 'data', k: 'CACHE', t: 'Redis', s: 'ioredis', i: info('Redis', L('Rate limiting con script Lua, caché del informe de IA y, si se activa, adapter de Socket.IO entre réplicas.', 'Lua-script rate limiting, AI report cache and, when enabled, the Socket.IO adapter between replicas.')) },
          { id: 'maps', x: 790, y: 60, w: 195, h: 62, c: 'ext', k: 'SaaS', t: 'Google Maps SDK', s: L('mapa en la app', 'map in the app'), i: info('Google Maps', L('Mapa de restaurantes cercanos en la app móvil.', 'Map of nearby restaurants in the mobile app.')) },
          { id: 'fcm', x: 790, y: 175, w: 195, h: 62, c: 'ext', k: 'SaaS', t: 'Firebase Cloud Messaging', s: L('push Android', 'Android push'), i: info('FCM', L('Notificaciones de la reserva. En iOS solo existe el recordatorio local de vencimiento.', 'Booking notifications. On iOS there is only the local expiry reminder.')) },
          { id: 'geo', x: 790, y: 290, w: 195, h: 62, c: 'ext', k: 'SaaS', t: 'Google Geocoding', s: L('dirección → coordenadas', 'address → coordinates'), i: info('Geocoding', L('Convierte la dirección del restaurante en coordenadas, limitadas a Bogotá.', 'Turns the restaurant address into coordinates, limited to Bogotá.')) },
          { id: 'llm', x: 790, y: 405, w: 195, h: 62, c: 'ext', k: 'SaaS', t: 'Claude API', s: L('informe semanal', 'weekly report'), i: info(L('Claude (Anthropic)', 'Claude (Anthropic)'), L('Redacta el informe semanal con marcadores; nunca recibe datos personales.', 'Writes the weekly report with placeholders; never receives personal data.')) }
        ],
        edges: [['diner', 'app', L('reserva', 'books')], ['rest', 'web', L('opera', 'operates')], ['admin', 'web', L('administra', 'manages')],
          ['app', 'auth', L('inicia sesión', 'signs in')], ['web', 'auth', L('inicia sesión', 'signs in')], ['api', 'auth', 'verifyIdToken'],
          ['app', 'api', 'REST · Socket.IO'], ['web', 'api', 'REST · Socket.IO'], ['api', 'pg', 'TypeORM', { dx: -22 }], ['api', 'redis', L('caché', 'cache'), { dx: 16 }],
          ['app', 'maps', L('mapa', 'map')], ['api', 'fcm', 'push'], ['api', 'geo', L('geocodifica', 'geocodes')], ['api', 'llm', L('agregados', 'aggregates')], ['fcm', 'app', L('notifica', 'notifies'), { ev: 1, bend: 34 }]],
        flows: [{ n: L('Reservar', 'Book'), path: ['diner', 'app', 'api', 'pg', 'api', 'web', 'rest'] }, { n: L('Iniciar sesión', 'Sign in'), path: ['rest', 'web', 'auth', 'web', 'api', 'auth'] }]
      };
      // ---- Azure: deployed vs reference ----
      const az = {
        id: 'azure', name: 'Azure', vb: [0, 0, 1000, 600], modes: [['dep', L('Desplegado (piloto)', 'Deployed (pilot)')], ['ref', L('Referencia (escala)', 'Reference (scale)')]],
        intro: info(L('Infraestructura en Azure', 'Azure infrastructure'), L('Cambia entre lo que está desplegado hoy y la arquitectura de referencia para escalar. La referencia no está desplegada.', 'Switch between what is deployed today and the reference architecture for scaling. The reference is not deployed.')),
        groups: [[215, 20, 770, 560, 'AZURE · rg-dinno']],
        nodes: [
          { id: 'gh', x: 15, y: 60, w: 175, h: 72, c: 'ext', k: 'CI/CD', t: 'GitHub Actions', s: L('OIDC, sin secretos', 'OIDC, no secrets'), i: info('GitHub Actions', L('Inicia sesión en Azure con credenciales federadas (OIDC): GitHub guarda solo identificadores.', 'Signs in to Azure with federated credentials (OIDC): GitHub keeps only identifiers.')) },
          { id: 'users', x: 15, y: 300, w: 175, h: 72, c: 'person', k: L('CLIENTES', 'CLIENTS'), t: L('App y navegador', 'App and browser'), s: 'HTTPS · WSS', i: info(L('Clientes', 'Clients'), L('La app móvil y el navegador consumen la API por HTTPS y WebSocket seguro.', 'The mobile app and browser call the API over HTTPS and secure WebSocket.')) },
          { id: 'acr', x: 245, y: 50, w: 200, h: 72, k: 'REGISTRY', t: 'Container Registry', s: L('acrdinno4821 · tag = SHA', 'acrdinno4821 · tag = SHA'), i: info('Azure Container Registry', L('Cada push a develop publica una imagen etiquetada con el SHA corto del commit.', 'Each push to develop publishes an image tagged with the commit’s short SHA.')) },
          { id: 'swa', x: 245, y: 375, w: 200, h: 72, k: 'WEB', t: 'Static Web Apps', s: L('swa-dinno · React', 'swa-dinno · React'), i: info('Static Web Apps', L('Aloja la plataforma web; se despliega desde main con OIDC.', 'Hosts the web platform; deployed from main with OIDC.')) },
          { id: 'kv', x: 245, y: 490, w: 200, h: 72, k: L('SECRETOS', 'SECRETS'), t: 'Key Vault', s: L('kv-dinno-4821 · identidad administrada', 'kv-dinno-4821 · managed identity'), i: info('Key Vault', L('El contenedor lee sus secretos con identidad administrada: no hay claves en el repositorio.', 'The container reads secrets with a managed identity: no keys in the repository.')) },
          { id: 'ca', x: 495, y: 200, w: 225, h: 130, c: 'core', k: 'COMPUTE', t: 'Container Apps', s: { dep: L('ca-dinno-backend · 1 réplica', 'ca-dinno-backend · 1 replica'), ref: L('N réplicas · autoescalado', 'N replicas · autoscaling') }, s2: { dep: L('0,5 vCPU · 1 GiB · westus2', '0.5 vCPU · 1 GiB · westus2'), ref: L('Socket.IO con adapter de Redis', 'Socket.IO with Redis adapter') }, stack: 'ref',
            i: { dep: info(L('Container Apps · desplegado', 'Container Apps · deployed'), L('Una réplica de 0,5 vCPU y 1 GiB. Con una sola réplica, cada cliente recibe los eventos del único proceso.', 'One 0.5 vCPU / 1 GiB replica. With a single replica, every client gets events from the only process.'), [L('Restricción documentada en los requisitos: una réplica por el manejo de conexiones en tiempo real', 'Documented constraint: one replica because of real-time connection handling')]), ref: info(L('Container Apps · referencia', 'Container Apps · reference'), L('Varias réplicas con autoescalado. El adapter de Redis reparte los eventos de Socket.IO a todas.', 'Several autoscaled replicas. The Redis adapter fans Socket.IO events out to all of them.'), [L('El adapter ya existe en el código (REALTIME_REDIS_ADAPTER_ENABLED)', 'The adapter already exists in the code (REALTIME_REDIS_ADAPTER_ENABLED)')]) } },
          { id: 'pg', x: 770, y: 90, w: 200, h: 80, c: 'data', k: 'DATA', t: 'PostgreSQL Flexible', s: { dep: 'B1ms · PG 17 · 32 GB', ref: L('Primario · alta disponibilidad', 'Primary · high availability') }, i: { dep: info('PostgreSQL Flexible Server', L('Burstable B1ms, PostgreSQL 17, 32 GB, en westcentralus. Sin réplica en espera.', 'Burstable B1ms, PostgreSQL 17, 32 GB, in westcentralus. No standby.')), ref: info(L('PostgreSQL con HA', 'PostgreSQL with HA'), L('Primario con réplica en espera para conmutación por error.', 'A primary with a standby for failover.')) } },
          { id: 'pgsb', x: 770, y: 195, w: 200, h: 58, c: 'data ghost', only: 'ref', k: 'HA', t: L('Réplica en espera', 'Standby'), s: L('conmutación por error', 'failover'), i: info(L('Réplica en espera', 'Standby'), L('Solo en la arquitectura de referencia.', 'Reference architecture only.')) },
          { id: 'redis', x: 770, y: 320, w: 200, h: 80, c: 'data', k: 'CACHE', t: 'Azure Managed Redis', s: { dep: L('Balanced B0 · límites y caché', 'Balanced B0 · limits and cache'), ref: L('Pub/Sub entre réplicas', 'Pub/Sub between replicas') }, i: { dep: info('Azure Managed Redis', L('Rate limiting y caché. Si no responde en 250 ms, la API usa un límite en memoria.', 'Rate limiting and cache. If it does not answer in 250 ms, the API falls back to an in-memory limit.')), ref: info(L('Redis como bus', 'Redis as a bus'), L('Además de límites y caché, distribuye los eventos de Socket.IO entre réplicas.', 'Besides limits and cache, it distributes Socket.IO events across replicas.')) } },
          { id: 'logs', x: 495, y: 470, w: 225, h: 72, k: L('OBSERVABILIDAD', 'OBSERVABILITY'), t: 'Log Analytics', s: L('log-dinno · registros', 'log-dinno · logs'), i: info('Log Analytics', L('Recibe los registros del contenedor.', 'Receives the container logs.')) }
        ],
        edges: [['gh', 'acr', 'docker push'], ['gh', 'ca', 'containerapp update', { bend: 30 }], ['gh', 'swa', L('deploy web', 'web deploy')], ['acr', 'ca', L('imagen :sha', 'image :sha')], ['users', 'swa', 'HTTPS'], ['users', 'ca', 'REST · WSS'],
          ['ca', 'pg', 'TLS'], ['ca', 'redis', 'TLS'], ['ca', 'kv', L('secretos', 'secrets')], ['ca', 'logs', 'logs'], ['pg', 'pgsb', L('replicación', 'replication'), { only: 'ref', ev: 1 }]],
        flows: [{ n: L('Despliegue', 'Deploy'), path: ['gh', 'acr', 'ca', 'gh'] }, { n: L('Petición', 'Request'), path: ['users', 'ca', 'redis', 'ca', 'pg', 'ca', 'users'] }]
      };
      // ---- backend modules ----
      const mod = (id, x, y, t, s, subs, inf, c) => ({ id, x, y, w: 300, h: 132, c: 'core' + (c ? ' ' + c : ''), k: 'MODULE', t, s, sub: subs, i: inf });
      const be = {
        id: 'backend', name: L('Backend modular', 'Modular backend'), vb: [0, 0, 1000, 600], expand: true,
        intro: info(L('Seis módulos, una dirección', 'Six modules, one direction'), L('Las flechas sólidas son dependencias, siempre hacia abajo y sin ciclos; todos los módulos usan las guardas de identity-access. Las discontinuas son eventos publicados después del commit. «Expandir» muestra los submódulos.', 'Solid arrows are dependencies, always downwards with no cycles; every module uses identity-access guards. Dashed ones are events published after commit. “Expand” shows submodules.')),
        nodes: [
          mod('insights', 15, 25, 'insights', L('informe semanal con IA', 'weekly AI report'), ['metrics · period · cache', 'narrative (Claude) · reliability'], info('insights', L('Lee métricas de reservas y check-ins, compara 7 días contra los 7 anteriores y valida la redacción del modelo. Lo construyó Santiago Carmona.', 'Reads booking and check-in metrics, compares 7 days with the previous 7 and validates the model’s text. Built by Santiago Carmona.'))),
          mod('resv', 350, 25, 'reservations-checkin', L('reservas, check-in, cobro', 'bookings, check-in, billing'), ['reservations · expiry scheduler', 'check-ins · billing · reports · platform'], info('reservations-checkin', L('El corazón transaccional: asignación con SKIP LOCKED, cancelación condicional, vencimiento, check-in idempotente, cobros y reportes.', 'The transactional heart: SKIP LOCKED assignment, conditional cancel, expiry, idempotent check-in, billing and reports.'), [L('Implementado por mí en API #49 (171 archivos) y ampliado en #61, #70, #71, #76 y #83', 'Implemented by me in API #49 (171 files) and extended in #61, #70, #71, #76 and #83')])),
          mod('notif', 685, 25, 'notifications', L('dispositivos y push', 'devices and push'), ['devices · push (FCM)', 'reservations (listeners)'], info('notifications', L('Registra tokens de dispositivo y escucha eventos de reserva para enviar push. Hecho por el equipo.', 'Registers device tokens and listens to booking events to send push. Built by the team.'))),
          mod('search', 15, 235, 'search-availability', L('búsqueda y tiempo real', 'search and real time'), ['search · availability · location', 'public-restaurant · realtime gateway'], info('search-availability', L('Regla de disponibilidad, búsqueda geográfica, vista pública y el gateway Socket.IO.', 'Availability rule, geo search, public view and the Socket.IO gateway.'), [L('API #36, #37 y #40', 'API #36, #37 and #40')])),
          mod('ops', 350, 235, 'restaurant-operations', L('restaurantes, mesas, plano', 'restaurants, tables, plan'), ['restaurants · tables · table-areas', 'table-logs · review · geocoding'], info('restaurant-operations', L('Ciclo de vida del restaurante, mesas, zonas, plano, bitácora, aprobación y geocodificación.', 'Restaurant lifecycle, tables, zones, plan, log, approval and geocoding.'), [L('Mesas: API #9 y #10 · Aprobación: #61, #70', 'Tables: API #9 and #10 · Approval: #61, #70')])),
          { id: 'bus', x: 685, y: 245, w: 300, h: 112, c: 'ghost', k: 'EVENTS', t: 'AfterCommitEvents', s: L('EventEmitter2 · tras el COMMIT', 'EventEmitter2 · after COMMIT'), sub: ['reservation.created · cancelled', 'expired · checked_in'], i: info(L('Eventos después del commit', 'After-commit events'), L('Los eventos se acumulan durante la transacción y se emiten solo si confirma. Un ROLLBACK no anuncia nada.', 'Events are buffered during the transaction and emitted only if it commits. A ROLLBACK announces nothing.')) },
          mod('id', 350, 445, 'identity-access', L('usuarios, roles, aprobación', 'users, roles, approval'), ['auth (Firebase) · current-user · roles', 'approval · users · diners'], info('identity-access', L('Base de todos: verificación del token de Firebase, usuario actual y guardas de rol y estado.', 'The base for everyone: Firebase token verification, current user, role and status guards.'), [L('Firebase verifyIdToken: Jacobo Díaz', 'Firebase verifyIdToken: Jacobo Díaz'), L('Comensales: API #35', 'Diners: API #35')]))
        ],
        edges: [['insights', 'resv', ''], ['resv', 'search', L('reglas de disponibilidad', 'availability rules')], ['resv', 'ops', L('mesas', 'tables')], ['search', 'ops', ''], ['ops', 'id', L('guardas', 'guards')],
          ['resv', 'bus', 'reservation.*', { ev: 1 }], ['ops', 'bus', '', { ev: 1 }], ['bus', 'notif', 'push', { ev: 1 }], ['bus', 'search', L('gateway → salas', 'gateway → rooms'), { ev: 1, bend: -200, dx: 175, dy: -6 }]],
        flows: [{ n: L('Reserva → eventos', 'Booking → events'), path: ['resv', 'ops', 'bus', 'search'] }, { n: L('Reserva → push', 'Booking → push'), path: ['resv', 'bus', 'notif'] }]
      };
      // ---- clients ----
      const layer = (id, x, y, w, t, s, inf, c) => ({ id, x, y, w, h: 60, c, t, s, i: inf });
      const cl = {
        id: 'clients', name: L('Clientes', 'Clients'), vb: [0, 0, 1000, 500],
        intro: info(L('Dos clientes, el mismo patrón', 'Two clients, one pattern'), L('Estado del servidor en TanStack Query, alimentado por REST y corregido por eventos Socket.IO; la consulta periódica queda como respaldo.', 'Server state in TanStack Query, fed by REST and corrected by Socket.IO events; periodic polling remains as a fallback.')),
        groups: [[20, 20, 440, 370, 'WEB · REACT 19 + VITE 8'], [540, 20, 440, 370, L('MÓVIL · EXPO 57 + RN 0.86', 'MOBILE · EXPO 57 + RN 0.86')]],
        nodes: [
          layer('w-ui', 45, 55, 390, L('Vistas por rol', 'Role-based views'), L('restaurante · registro · administración', 'restaurant · sign-up · admin'), info(L('Vistas por rol', 'Role-based views'), L('La sesión decide qué ve cada cuenta: restaurante aprobado, pendiente, suspendido o administrador.', 'The session decides what each account sees: approved, pending or suspended restaurant, or admin.'), [L('Sesión por rol y panel de administración: Web #91, #98', 'Role session and admin panel: Web #91, #98')])),
          layer('w-feat', 45, 140, 390, 'features/* · hooks', L('reservas, mesas, resumen, cobro', 'bookings, tables, summary, billing'), info('Features', L('Cada funcionalidad agrupa su API, hooks, componentes y pruebas.', 'Each feature groups its API, hooks, components and tests.'))),
          layer('w-q', 45, 225, 245, 'TanStack Query 5', L('caché del estado del servidor', 'server-state cache'), info('TanStack Query', L('Los eventos actualizan la caché de reservas y piden refrescar mesas con un pequeño retardo para agrupar cambios.', 'Events update the bookings cache and refetch tables after a short debounce to batch changes.'))),
          layer('w-http', 45, 310, 185, 'HTTP + token', 'Firebase ID token', info(L('Cliente HTTP', 'HTTP client'), L('Adjunta el token de Firebase a cada petición.', 'Attaches the Firebase token to each request.')), 'data'),
          layer('w-sock', 250, 310, 185, 'socket.io-client', 'restaurant:{id}', info('Socket.IO', L('Se une a la sala que el servidor le asigna; nunca elige la sala.', 'Joins the room the server assigns; never chooses it.')), 'data'),
          layer('w-host', 305, 225, 130, 'Build', 'Vite · SWA', info('Static Web Apps', L('Build estático servido por Azure Static Web Apps; GitHub Actions valida la URL de la API, construye y despliega.', 'A static build served by Azure Static Web Apps; GitHub Actions checks the API URL, builds and deploys.')), 'ext'),
          layer('m-ui', 565, 55, 390, 'Expo Router', L('mapa, detalle, reserva, perfil', 'map, detail, booking, profile'), info('Expo Router', L('Navegación por archivos; NativeWind para estilos.', 'File-based navigation; NativeWind for styles.'))),
          layer('m-feat', 565, 140, 390, 'features/* · hooks', L('búsqueda, reserva, notificaciones', 'search, booking, notifications'), info('Features', L('La reserva activa muestra QR, código y cuenta regresiva.', 'The active booking shows QR, code and countdown.'))),
          layer('m-q', 565, 225, 245, 'TanStack Query · zustand', L('estado del servidor y local', 'server and local state'), info(L('Estado', 'State'), L('Servidor en TanStack Query; preferencias y sesión en zustand.', 'Server state in TanStack Query; preferences and session in zustand.'))),
          layer('m-http', 565, 310, 185, 'HTTP + token', 'Firebase ID token', info(L('Cliente HTTP', 'HTTP client'), L('Mismo contrato /v1 que la web.', 'Same /v1 contract as the web.')), 'data'),
          layer('m-sock', 770, 310, 185, 'socket.io-client', 'diner:{id} · diners', info('Socket.IO', L('Recibe cambios de disponibilidad y de su propia reserva.', 'Receives availability changes and updates on its own booking.')), 'data'),
          layer('m-push', 825, 225, 130, L('Nativo', 'Native'), L('push · mapas', 'push · maps'), info(L('Capacidades nativas', 'Native capabilities'), L('Push en Android; en iOS, recordatorio local de vencimiento.', 'Push on Android; on iOS, a local expiry reminder.')), 'ext'),
          { id: 'api', x: 350, y: 420, w: 300, h: 64, c: 'core', k: 'API', t: 'NestJS · /v1', s: 'REST · Socket.IO', i: info('API', L('Un único contrato para ambos clientes. Documenté los contratos de cada sprint en los tres repositorios.', 'One contract for both clients. I documented each sprint’s contracts in all three repositories.')) }
        ],
        edges: [['w-ui', 'w-feat', ''], ['w-feat', 'w-q', ''], ['w-q', 'w-http', ''], ['w-sock', 'w-q', L('caché', 'cache'), { ev: 1 }], ['m-ui', 'm-feat', ''], ['m-feat', 'm-q', ''], ['m-q', 'm-http', ''], ['m-sock', 'm-q', L('caché', 'cache'), { ev: 1 }],
          ['w-http', 'api', 'REST'], ['m-http', 'api', 'REST'], ['api', 'w-sock', L('eventos', 'events'), { ev: 1 }], ['api', 'm-sock', L('eventos', 'events'), { ev: 1 }]],
        flows: [{ n: L('Evento → pantalla', 'Event → screen'), path: ['api', 'w-sock', 'w-q', 'w-feat', 'w-ui'] }]
      };
      // ---- ERD ----
      const T = (id, x, y, rows, inf) => ({ id, x, y, w: 235, h: 34 + rows.length * 17, c: 'data tbl', t: id, rows, i: inf });
      const erd = {
        id: 'erd', name: L('Modelo de datos', 'Data model'), vb: [0, 0, 1000, 700],
        intro: info(L('Diez tablas, reglas en la base', 'Ten tables, rules in the database'), L('Selecciona una tabla para ver sus relaciones y restricciones. Las reglas críticas viven en PostgreSQL, no solo en el código.', 'Select a table to see its relations and constraints. Critical rules live in PostgreSQL, not only in code.')),
        nodes: [
          T('users', 20, 20, [['pk', 'id'], ['', 'email · UQ'], ['', 'firebase_uid · UQ'], ['', 'role · CHECK'], ['fk', 'restaurant_id']], info('users', L('Un rol por cuenta. Correo normalizado por CHECK.', 'One role per account. Email normalised by CHECK.'), ['UQ_users_email', 'UQ_users_firebase_uid', 'CHK_users_role', 'CHK_users_email_normalized'])),
          T('push_devices', 20, 240, [['pk', 'id'], ['fk', 'user_id'], ['', 'token · UQ'], ['', 'platform · CHECK']], info('push_devices', L('Tokens de notificación por dispositivo.', 'Notification tokens per device.'), ['UQ_push_devices_token', "CHK_push_devices_platform (android, ios)"])),
          T('table_logs', 20, 430, [['pk', 'id'], ['fk', 'table_id'], ['fk', 'user_id'], ['', 'previous → new_status'], ['', 'source · changed_at']], info('table_logs', L('Bitácora de cada cambio de estado de mesa y su origen.', 'Log of every table state change and its source.'), ['IDX_table_logs_table_id_changed_at'])),
          T('reservations', 383, 20, [['pk', 'id'], ['', 'code · status · party_size'], ['fk', 'diner_id'], ['fk', 'restaurant_id'], ['fk', 'table_id'], ['', 'expires_at'], ['', 'cancelled/expired/checked_in_at']], info('reservations', L('Estados: active → cancelled | expired | completed, nunca al revés.', 'States: active → cancelled | expired | completed, never backwards.'), ['UQ_reservations_active_table (WHERE active)', 'UQ_reservations_active_diner (WHERE active)', 'UQ_reservations_active_code (WHERE active)', 'IDX_reservations_restaurant_status_expires_at', 'CHK_reservations_status'])),
          T('restaurants', 383, 275, [['pk', 'id'], ['', 'name · category · is_open'], ['', 'latitude · longitude · CHECK'], ['', 'approval_status · CHECK'], ['', 'suspension_* · CHECK']], info('restaurants', L('Solo «approved» es visible para los comensales. Suspender exige motivo, fecha y responsable.', 'Only “approved” is visible to diners. Suspending requires reason, date and actor.'), ['CHK_restaurants_approval_status', 'CHK_restaurants_latitude / longitude', L('suspended ⇒ reason, suspended_at, suspended_by', 'suspended ⇒ reason, suspended_at, suspended_by')])),
          T('tables', 383, 500, [['pk', 'id'], ['fk', 'restaurant_id'], ['fk', 'area_id'], ['', 'identifier · capacity 1–20'], ['', 'status · is_active'], ['', 'plan_x · plan_y · plan_shape']], info('tables', L('Estado y posición en el plano, todo validado por CHECK.', 'State and plan position, all validated by CHECK.'), ['UQ_tables_restaurant_id_identifier', 'CHK_tables_capacity (1–20)', 'CHK_tables_status', 'CHK_tables_plan_x / plan_y / plan_shape'])),
          T('check_ins', 745, 20, [['pk', 'id'], ['fk', 'reservation_id · UQ'], ['fk', 'restaurant_id'], ['', 'checked_in_at'], ['', 'fee_cop ≥ 0']], info('check_ins', L('Un check-in por reserva: el cobro no se puede duplicar. La tarifa queda congelada en el registro.', 'One check-in per booking: charges cannot be duplicated. The fee is frozen on the record.'), ['UQ_check_ins_reservation_id', 'CHK_check_ins_fee_cop'])),
          T('billing_periods', 745, 200, [['pk', 'id'], ['fk', 'restaurant_id'], ['', 'period_month · status'], ['', 'amount_cop_snapshot'], ['', 'marked_paid_at · by']], info('billing_periods', L('Cierre mensual con monto y check-ins congelados; pago marcado a mano.', 'Monthly close with frozen amount and check-ins; payment marked by hand.'), ['UQ_billing_periods_restaurant_id_period_month', "CHK_billing_periods_status (pending, paid)"])),
          T('restaurant_schedules', 745, 390, [['pk', 'id'], ['fk', 'restaurant_id'], ['', 'day_of_week 1–7'], ['', 'is_open_24h · opens/closes_at']], info('restaurant_schedules', L('Horario por día de la semana.', 'Hours per weekday.'), ['UQ_restaurant_schedules_restaurant_id_day_of_week', 'CHK_restaurant_schedules_day_of_week'])),
          T('table_areas', 745, 560, [['pk', 'id'], ['fk', 'restaurant_id'], ['', L('name · UQ por restaurante', 'name · UQ per restaurant')]], info('table_areas', L('Zonas del restaurante (terraza, piso 1…). Si se borra, la mesa queda sin zona (SET NULL).', 'Restaurant zones (terrace, floor 1…). If deleted, tables keep no zone (SET NULL).'), ['UQ_table_areas_restaurant_id_name']))
        ],
        edges: [['push_devices', 'users', 'N:1'], ['users', 'restaurants', 'N:0..1'], ['reservations', 'users', 'N:1'], ['reservations', 'restaurants', 'N:1', { bend: 55 }], ['reservations', 'tables', 'N:1', { bend: -330, dx: 40 }], ['check_ins', 'reservations', '0..1:1'], ['check_ins', 'restaurants', 'N:1'],
          ['billing_periods', 'restaurants', 'N:1'], ['restaurant_schedules', 'restaurants', '≤7:1'], ['table_areas', 'restaurants', 'N:1'], ['tables', 'restaurants', 'N:1'], ['tables', 'table_areas', 'N:0..1'], ['table_logs', 'tables', 'N:1'], ['table_logs', 'users', 'N:0..1', { bend: 266 }]],
        flows: [{ n: L('Ciclo de una reserva', 'A booking’s lifecycle'), path: ['users', 'reservations', 'tables', 'table_logs', 'tables', 'reservations', 'check_ins', 'restaurants', 'billing_periods'] }]
      };
      // ---- real-time sequence ----
      const rt = {
        id: 'rt', name: L('Tiempo real', 'Real time'), vb: [0, 0, 1000, 600], seq: true,
        lanes: [['app', L('App comensal', 'Diner app')], ['api', 'API'], ['pg', 'PostgreSQL'], ['bus', L('Eventos', 'Events')], ['gw', 'Gateway'], ['web', L('Web restaurante', 'Restaurant web')]],
        modes: [['book', L('Reservar', 'Book')], ['checkin', 'Check-in'], ['expire', L('Vencimiento', 'Expiry')]],
        intro: info(L('Flujo REST + WebSocket', 'REST + WebSocket flow'), L('Elige un escenario y reprodúcelo. Ningún evento sale antes del COMMIT; cada cliente solo recibe lo de sus salas.', 'Pick a scenario and play it. No event leaves before COMMIT; each client only receives its own rooms.')),
        seqs: {
          book: [['app', 'api', 'POST /v1/reservations', L('Firebase ID token + partySize + restaurantId. Rate limit por usuario.', 'Firebase ID token + partySize + restaurantId. Per-user rate limit.')],
            ['api', 'pg', 'BEGIN · FOR UPDATE SKIP LOCKED', L('Ordena candidatas y bloquea una mesa a la vez sin esperar.', 'Ranks candidates and locks one table at a time without waiting.')],
            ['api', 'pg', L('INSERT reserva · mesa → reservada', 'INSERT booking · table → reserved'), L('También escribe la bitácora de la mesa. Índices únicos parciales como red de seguridad.', 'Also writes the table log. Partial unique indexes as a safety net.')],
            ['pg', 'api', 'COMMIT', L('Solo ahora los eventos acumulados pueden salir.', 'Only now can buffered events go out.')],
            ['api', 'app', '201 · code · expires_at', L('El cliente calcula la cuenta regresiva con la hora del servidor.', 'The client computes the countdown with server time.')],
            ['api', 'bus', 'reservation.created', L('AfterCommitEvents emite tras confirmar.', 'AfterCommitEvents emits after commit.'), 1],
            ['bus', 'gw', 'availability.changed', L('El gateway traduce eventos de dominio a mensajes por sala.', 'The gateway turns domain events into room messages.'), 1],
            ['gw', 'web', 'restaurant:{id}', L('El panel suma la reserva y muestra el aviso.', 'The dashboard counts the booking and shows a toast.'), 1],
            ['gw', 'app', 'diners', L('Los mapas de otros comensales ven menos mesas libres.', 'Other diners’ maps see fewer free tables.'), 1]],
          checkin: [['web', 'api', 'POST /v1/restaurants/me/check-ins', L('Código por lector, cámara (jsQR) o teclado.', 'Code via scanner, camera (jsQR) or keyboard.')],
            ['api', 'pg', L('reserva → completada · mesa → ocupada', 'booking → completed · table → occupied'), L('Bloqueos en orden fijo: reserva y luego mesa.', 'Locks in fixed order: booking, then table.')],
            ['api', 'pg', 'INSERT check_in · fee_cop', L('UQ_check_ins_reservation_id hace idempotente el check-in.', 'UQ_check_ins_reservation_id makes check-in idempotent.')],
            ['pg', 'api', 'COMMIT', ''],
            ['api', 'web', '201', L('La reserva sale de la lista activa.', 'The booking leaves the active list.')],
            ['api', 'bus', 'reservation.checked_in', '', 1],
            ['bus', 'gw', L('a la sala del comensal', 'to the diner room'), '', 1],
            ['gw', 'app', 'diner:{id}', L('El teléfono muestra «Completada».', 'The phone shows “Completed”.'), 1]],
          expire: [['api', 'api', L('cada 15 s', 'every 15 s'), L('ReservationExpiryScheduler; también barre al arrancar y al leer.', 'ReservationExpiryScheduler; it also sweeps on startup and on read.')],
            ['api', 'pg', 'expires_at ≤ now() · SKIP LOCKED · LIMIT 100', L('Lotes de 100. Otra réplica tomaría filas distintas.', 'Batches of 100. Another replica would take different rows.')],
            ['api', 'pg', L('reserva → vencida · mesa → disponible', 'booking → expired · table → available'), ''],
            ['pg', 'api', 'COMMIT', ''],
            ['api', 'bus', 'reservation.expired', '', 1],
            ['bus', 'gw', 'availability.changed', '', 1],
            ['gw', 'web', 'restaurant:{id}', L('La mesa vuelve a «Disponible».', 'The table is “Available” again.'), 1],
            ['gw', 'app', 'diner:{id} · diners', L('El comensal ve el vencimiento; los demás, una mesa libre.', 'The diner sees the expiry; others see a free table.'), 1]]
        }
      };
      // ---- CI/CD ----
      const st = (id, x, y, k, t, s, inf, c) => ({ id, x, y, w: 112, h: 78, c, k, t, s, i: inf });
      const ci = {
        id: 'cicd', name: 'CI/CD', vb: [0, 0, 1000, 600],
        intro: info(L('Del pull request a producción', 'From pull request to production'), L('Backend y web tienen pipelines propios con OIDC. El repositorio móvil no tiene workflow: sus pruebas corren localmente.', 'Backend and web have their own OIDC pipelines. The mobile repository has no workflow: its tests run locally.')),
        groups: [[10, 20, 980, 250, 'BACKEND · ci-cd.yml'], [10, 300, 980, 160, 'WEB · web-ci-cd.yml'], [10, 490, 980, 90, L('MÓVIL', 'MOBILE')]],
        nodes: [
          st('b-pr', 25, 55, 'PR', 'develop', L('pull request', 'pull request'), info(L('PR a develop', 'PR to develop'), L('Todo cambio entra por pull request.', 'Every change goes through a pull request.'))),
          st('b-chk', 147, 55, 'CHECKS', 'lint · types', L('unit · e2e · build', 'unit · e2e · build'), info('Checks', L('lint, typecheck, pruebas unitarias, e2e y build en cada PR y en cada push.', 'lint, typecheck, unit tests, e2e and build on every PR and push.'), [L('Workflow inicial: API #2 (mío)', 'Initial workflow: API #2 (mine)')]), 'core'),
          st('b-push', 269, 55, 'MERGE', 'push develop', '', info('Push', L('Un push más nuevo cancela un despliegue anterior en curso.', 'A newer push cancels an older running deploy.'))),
          st('b-oidc', 391, 55, 'AUTH', 'OIDC', 'id-gh-backend', info('OIDC', L('La credencial federada solo confía en la rama develop de este repositorio.', 'The federated credential only trusts this repository’s develop branch.'))),
          st('b-img', 513, 55, 'BUILD', 'docker build', 'tag = SHA', info('Docker', L('La imagen se etiqueta con el SHA corto.', 'The image is tagged with the short SHA.'))),
          st('b-acr', 635, 55, 'REGISTRY', 'ACR push', 'acrdinno4821', info('ACR', '')),
          st('b-ca', 757, 55, 'DEPLOY', 'Container Apps', L('imagen nueva', 'new image'), info('az containerapp update', L('Solo cambian la imagen y GIT_COMMIT; secretos y escala quedan como están en Azure.', 'Only the image and GIT_COMMIT change; secrets and scale stay as they are in Azure.'))),
          st('b-health', 879, 55, 'VERIFY', '/v1/health', L('== commit', '== commit'), info(L('Verificación', 'Verification'), L('El job espera hasta que /v1/health responde con el commit desplegado.', 'The job waits until /v1/health answers with the deployed commit.'), [L('Health con commit: API #12 (mío)', 'Health with commit: API #12 (mine)')]), 'core'),
          st('b-render', 391, 175, L('ESPEJO', 'MIRROR'), 'Render', L('verifica commit', 'checks commit'), info('Render', L('Un job paralelo comprueba que Render sirva el mismo commit y lo registra como deployment de GitHub.', 'A parallel job checks Render serves the same commit and records it as a GitHub deployment.')), 'ext'),
          st('w-pr', 25, 340, 'PR', 'develop · main', '', info(L('PR', 'PR'), L('Se revisan PR hacia develop y main.', 'PRs to develop and main are checked.'))),
          st('w-chk', 147, 340, 'CHECKS', 'lint · types', 'test', info('Checks', L('lint, typecheck y pruebas.', 'lint, typecheck and tests.')), 'core'),
          st('w-main', 269, 340, 'MERGE', 'push main', '', info('main', L('Un merge de develop a main despliega.', 'A develop → main merge deploys.'))),
          st('w-url', 391, 340, 'GUARD', 'API URL', L('verifica', 'checked'), info(L('URL de la API', 'API URL'), L('Falla si la URL de la API no está configurada.', 'Fails if the API URL is not set.'))),
          st('w-build', 513, 340, 'BUILD', 'vite build', '', info('Build', '')),
          st('w-oidc', 635, 340, 'AUTH', 'OIDC', L('token SWA', 'SWA token'), info('OIDC', L('Obtiene el token de despliegue de SWA en el momento.', 'Fetches the SWA deployment token on the fly.'))),
          st('w-swa', 757, 340, 'DEPLOY', 'SWA', 'swa-dinno', info('SWA', '')),
          { id: 'm-none', x: 25, y: 510, w: 470, h: 56, c: 'ghost', k: L('SIN WORKFLOW', 'NO WORKFLOW'), t: L('Jest local · 163 pruebas', 'Local Jest · 163 tests'), s: '', i: info(L('Móvil', 'Mobile'), L('El repositorio móvil no tiene GitHub Actions: las pruebas se ejecutan localmente.', 'The mobile repository has no GitHub Actions: tests run locally.')) }
        ],
        edges: [['b-pr', 'b-chk', ''], ['b-chk', 'b-push', ''], ['b-push', 'b-oidc', ''], ['b-oidc', 'b-img', ''], ['b-img', 'b-acr', ''], ['b-acr', 'b-ca', ''], ['b-ca', 'b-health', ''], ['b-push', 'b-render', '', { ev: 1 }],
          ['w-pr', 'w-chk', ''], ['w-chk', 'w-main', ''], ['w-main', 'w-url', ''], ['w-url', 'w-build', ''], ['w-build', 'w-oidc', ''], ['w-oidc', 'w-swa', '']],
        flows: [{ n: 'Backend', path: ['b-pr', 'b-chk', 'b-push', 'b-oidc', 'b-img', 'b-acr', 'b-ca', 'b-health'] }, { n: 'Web', path: ['w-pr', 'w-chk', 'w-main', 'w-url', 'w-build', 'w-oidc', 'w-swa'] }]
      };
      return [ctx, az, be, cl, erd, rt, ci];
    }

    /* ======================================================= */
    /* 05 · CHALLENGES                                          */
    /* ======================================================= */
    const CH = [
      { t: L('Monolito modular', 'Modular monolith'), who: 'shared',
        p: L('Cinco personas, un semestre y reglas que cruzan dominios: una reserva toca mesas, disponibilidad y cobro.', 'Five people, one semester and rules that cross domains: a booking touches tables, availability and billing.'),
        d: L('Un servicio NestJS con seis módulos y dependencias en una sola dirección: reservations-checkin → search-availability → restaurant-operations → identity-access. Cada módulo se importa por su index.', 'One NestJS service with six modules and one-way dependencies: reservations-checkin → search-availability → restaurant-operations → identity-access. Each module is imported through its index.'),
        w: L('Una base y una transacción por reserva, sin coordinación distribuida. Las fronteras quedan listas si el piloto exige separar servicios.', 'One database and one transaction per booking, with no distributed coordination. The boundaries are ready if the pilot demands splitting services.'),
        ev: [['backend', 1], ['backend', 8]], note: L('Decisión de arquitectura del equipo; estructura base implementada por mí.', 'Team architecture decision; base structure implemented by me.') },
      { t: L('Dos personas, una mesa', 'Two diners, one table'), who: 'mine', sim: true,
        p: L('Dos comensales pueden pedir la última mesa en el mismo instante. Leer y luego actualizar deja una ventana en la que ambos la ven libre.', 'Two diners can ask for the last table at the same moment. Reading then updating leaves a window where both see it free.'),
        d: L('Ordenar candidatas con una regla pura (la mesa más pequeña donde cabe el grupo), bloquear una a la vez con FOR UPDATE SKIP LOCKED, revalidar bajo el bloqueo y respaldar con índices únicos parciales.', 'Rank candidates with a pure rule (smallest table that fits), lock one at a time with FOR UPDATE SKIP LOCKED, re-validate under the lock and back it with partial unique indexes.'),
        w: L('SKIP LOCKED no hace esperar: si la mesa está tomada se prueba la siguiente. Los índices son la última línea: aunque falle el código, la base rechaza una segunda reserva activa.', 'SKIP LOCKED never waits: if a table is taken, try the next. The indexes are the last line: even if code fails, the database rejects a second active booking.'),
        code: `<span class="c">// create-reservation.service.ts (${L('simplificado', 'simplified')})</span>
<span class="k">for</span> (<span class="k">const</span> candidate <span class="k">of</span> rankCandidateTables(candidates, partySize)) {
  <span class="k">const</span> locked = <span class="k">await</span> tables.findOne({
    where: { id: candidate.id, restaurantId },
    lock: { mode: <span class="s">'pessimistic_write'</span>, onLocked: <span class="s">'skip_locked'</span> },
  });
  <span class="k">if</span> (locked &amp;&amp; canSeatParty(locked, partySize)) <span class="k">return</span> locked;
}
<span class="k">throw</span> noTableAvailable(); <span class="c">// 409 NO_TABLE_AVAILABLE</span>

<span class="c">// reservation.entity.ts</span>
@Index(<span class="s">'UQ_reservations_active_table'</span>, [<span class="s">'tableId'</span>], { unique: <span class="k">true</span>, where: <span class="s">\`"status" = 'active'\`</span> })`,
        ev: [['backend', 49]] },
      { t: L('Vencimiento automático', 'Automatic expiry'), who: 'mine',
        p: L('Una mesa retenida que nadie reclama no puede quedar bloqueada, y dos procesos no deben vencer la misma reserva.', 'A held table nobody claims cannot stay blocked, and two processes must not expire the same booking.'),
        d: L('Un barrido cada 15 s en lotes de 100 con SKIP LOCKED, otro al arrancar y vencimiento también al leer. La cancelación es un único UPDATE condicional con RETURNING: si llega tarde, no cambia nada.', 'A sweep every 15 s in batches of 100 with SKIP LOCKED, another on startup and expiry on read as well. Cancelling is a single conditional UPDATE with RETURNING: if it arrives late, nothing changes.'),
        w: L('expires_at en PostgreSQL decide, no el reloj del cliente ni un temporizador en memoria. Los bloqueos siguen siempre el orden reserva → mesa para evitar interbloqueos. El TTL es configurable entre 2 y 15 minutos.', 'expires_at in PostgreSQL decides, not the client clock or an in-memory timer. Locks always follow booking → table order to avoid deadlocks. TTL is configurable between 2 and 15 minutes.'),
        ev: [['backend', 49], ['backend', 50]] },
      { t: L('Integridad en la base', 'Integrity in the database'), who: 'mine',
        p: L('Las reglas de negocio no pueden depender solo de que el código de la aplicación sea correcto.', 'Business rules cannot rely only on application code being correct.'),
        d: L('Migraciones escritas a mano con CHECK (capacidad 1–20, estados, coordenadas, motivo de suspensión), índices únicos parciales sobre reservas activas, un check-in por reserva y un cierre por restaurante y mes.', 'Hand-written migrations with CHECKs (capacity 1–20, states, coordinates, suspension reason), partial unique indexes on active bookings, one check-in per booking and one close per restaurant and month.'),
        w: L('La base documenta y hace cumplir el modelo. Los errores de unicidad se traducen a códigos de negocio (409) en lugar de errores genéricos.', 'The database documents and enforces the model. Unique violations become business codes (409) instead of generic errors.'),
        ev: [['backend', 8], ['backend', 49]] },
      { t: L('Tiempo real confiable', 'Reliable real time'), who: 'shared',
        p: L('El panel y el mapa deben reflejar cada cambio sin recargar, sin anunciar algo que luego se revierte y sin filtrar reservas ajenas.', 'The dashboard and map must reflect each change without reloading, without announcing what later rolls back, and without leaking others’ bookings.'),
        d: L('Eventos emitidos solo después del COMMIT hacia un gateway Socket.IO con salas asignadas por el servidor. Límite de 120 conexiones nuevas por minuto por IP y consulta periódica de respaldo.', 'Events emitted only after COMMIT to a Socket.IO gateway with server-assigned rooms. A limit of 120 new connections per minute per IP and periodic polling as fallback.'),
        w: L('Ningún cliente elige su sala. Con el adapter de Redis (activable por configuración) los eventos llegarían a todas las réplicas; el piloto opera con una.', 'No client chooses its room. With the Redis adapter (configurable) events would reach every replica; the pilot runs one.'),
        ev: [['backend', 40], ['backend', 49]], note: L('Gateway y eventos: míos. Adapter de Redis: Jacobo Díaz. Límite de conexiones: Sebastián Ortega.', 'Gateway and events: mine. Redis adapter: Jacobo Díaz. Connection limit: Sebastián Ortega.') },
      { t: L('Redis sin punto único de falla', 'Redis without a single point of failure'), who: 'team',
        p: L('Limitar abuso y aliviar consultas costosas sin que una caída de Redis tumbe la API.', 'Limit abuse and relieve costly queries without a Redis outage taking down the API.'),
        d: L('Rate limiting atómico con un script Lua; si Redis no responde en 250 ms se usa un límite en memoria. Caché del informe de IA: 1 h, o 5 min si viene de plantilla.', 'Atomic rate limiting with a Lua script; if Redis does not answer within 250 ms, an in-memory limit applies. AI report cache: 1 h, or 5 min when it comes from a template.'),
        w: L('Una falla de Redis degrada la protección; no interrumpe reservas.', 'A Redis failure degrades protection; it does not stop bookings.'),
        note: L('Trabajo del equipo (Sebastián Ortega y Santiago Carmona).', 'Team work (Sebastián Ortega and Santiago Carmona).') },
      { t: L('Identidad y permisos', 'Identity and permissions'), who: 'shared',
        p: L('Tres tipos de cuenta y restaurantes pendientes, aprobados, rechazados o suspendidos, con permisos distintos en cada estado.', 'Three account types and restaurants that are pending, approved, rejected or suspended, each with different permissions.'),
        d: L('Firebase Authentication emite el token, la API lo verifica (verifyIdToken) y un RolesGuard combina rol y estado de aprobación en cada ruta.', 'Firebase Authentication issues the token, the API verifies it (verifyIdToken) and a RolesGuard combines role and approval status on each route.'),
        w: L('Las contraseñas nunca pasan por DiNNo y los permisos viven en un solo lugar del backend.', 'Passwords never pass through DiNNo and permissions live in a single place in the backend.'),
        ev: [['backend', 35], ['backend', 61]], note: L('Verificación con Firebase: Jacobo Díaz. Comensales, aprobación y suspensión: mías.', 'Firebase verification: Jacobo Díaz. Diners, approval and suspension: mine.') },
      { t: L('Check-in y cobro', 'Check-in and billing'), who: 'mine',
        p: L('DiNNo cobra solo cuando el comensal llega; un check-in duplicado sería un cobro duplicado.', 'DiNNo charges only when the diner arrives; a duplicate check-in would be a duplicate charge.'),
        d: L('Código de 6 caracteres de un alfabeto de 31 sin símbolos ambiguos (hasta 5 reintentos si colisiona), check-in idempotente por índice único y tarifa guardada en cada registro: personas × COP 1.500.', 'A 6-character code from a 31-symbol alphabet without ambiguous characters (up to 5 retries on collision), idempotent check-in via a unique index and the fee stored on each record: party size × COP 1,500.'),
        w: L('Cambiar la tarifa no altera el historial. El cierre mensual congela monto y check-ins; el administrador marca el pago porque no hay pasarela.', 'Changing the fee does not alter history. The monthly close freezes amount and check-ins; the admin marks payment because there is no gateway.'),
        ev: [['backend', 49], ['backend', 61], ['backend', 83], ['frontend', 109]] },
      { t: L('IA que no inventa cifras', 'AI that cannot invent numbers'), who: 'team',
        p: L('Un modelo de lenguaje puede inventar números en un informe de negocio.', 'A language model can make up numbers in a business report.'),
        d: L('El backend calcula los indicadores y el modelo solo redacta con marcadores {clave}. Se rechaza la salida con dígitos, %, llaves sueltas, claves desconocidas o más de 600 caracteres; entonces se usan plantillas.', 'The backend computes the indicators and the model only writes with {key} placeholders. Output with digits, %, stray braces, unknown keys or over 600 characters is rejected, and templates are used instead.'),
        w: L('Cada cifra viene de la base. El modelo recibe solo agregados, nunca datos personales, con un límite de 10 solicitudes por minuto.', 'Every number comes from the database. The model gets aggregates only, never personal data, with a limit of 10 requests per minute.'),
        note: L('Módulo diseñado e implementado por Santiago Carmona.', 'Module designed and built by Santiago Carmona.') },
      { t: L('Azure y CI/CD', 'Azure and CI/CD'), who: 'shared',
        p: L('Desplegar seguido sin guardar contraseñas en GitHub y saber qué versión corre de verdad.', 'Deploy often without storing passwords in GitHub and know which version is actually running.'),
        d: L('GitHub Actions con OIDC: cada PR corre lint, typecheck, unitarias, e2e y build; cada push a develop construye la imagen con el SHA, la sube a ACR, actualiza Container Apps y espera a que /v1/health responda con ese commit.', 'GitHub Actions with OIDC: each PR runs lint, typecheck, unit, e2e and build; each push to develop builds the image with the SHA, pushes it to ACR, updates Container Apps and waits for /v1/health to answer with that commit.'),
        w: L('Sin credenciales de larga duración. Un despliegue solo es bueno cuando el servicio sirve el commit esperado.', 'No long-lived credentials. A deploy only counts when the service serves the expected commit.'),
        ev: [['backend', 2], ['backend', 12]], note: L('Workflow inicial y health con commit: míos. Despliegue en Azure con OIDC: Jacobo Díaz.', 'Initial workflow and commit health check: mine. Azure deploy with OIDC: Jacobo Díaz.') },
      { t: L('Estrategia de pruebas', 'Testing strategy'), who: 'shared',
        p: L('Reglas con tiempo, concurrencia y dinero no se validan a mano.', 'Rules involving time, concurrency and money are not validated by hand.'),
        d: L('Unitarias con Vitest para reglas puras, e2e con Supertest para la API y 147 pruebas contra PostgreSQL real para bloqueos, índices y transacciones. Web y móvil con sus propias suites.', 'Vitest unit tests for pure rules, Supertest e2e for the API and 147 tests against real PostgreSQL for locks, indexes and transactions. Web and mobile have their own suites.'),
        w: L('Un mock no prueba SKIP LOCKED ni un índice parcial: la base real sí. k6 solo tiene una prueba de humo local; no hay resultados de carga publicados.', 'A mock cannot test SKIP LOCKED or a partial index: a real database can. k6 only has a local smoke test; no load results are published.'),
        ev: [['backend', 49]], note: L('Pruebas de check-in con PostgreSQL real y e2e de eventos en tiempo real: en mi PR #49.', 'Real-PostgreSQL check-in tests and real-time event e2e: in my PR #49.') }
    ];
    const whoLabel = { mine: L('Implementado por mí', 'Implemented by me'), shared: L('Compartido', 'Shared'), team: L('Equipo', 'Team') };
    function challengesHTML() {
      return `<section class="dx-chapter" id="case-engineering" aria-labelledby="dx-h-eng">
 <div class="dx-kicker dx-reveal">05 · ${L('Retos técnicos', 'Engineering challenges')}</div>
 <h2 id="dx-h-eng" class="dx-reveal">${L('Cada decisión resuelve un problema.', 'Every decision solves a problem.')}</h2>
 <p class="dx-lead dx-reveal">${L('Problema, decisión y por qué, con la evidencia en el código. Cada reto indica si fue mío, compartido o del equipo.', 'Problem, decision and why, with evidence in the code. Each challenge says whether it was mine, shared or the team’s.')}</p>
 <div class="dx-ch dx-wide">
  <div class="dx-ch-list" role="tablist" aria-label="${L('Retos técnicos', 'Engineering challenges')}">${CH.map((c, i) => `<button type="button" role="tab" id="dx-cht-${i}" aria-controls="dx-ch-detail" aria-selected="${i === 1}" data-ch="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${c.t}</button>`).join('')}</div>
  <div class="dx-ch-detail dx-glass" id="dx-ch-detail" role="tabpanel" tabindex="0"></div>
 </div>
</section>`;
    }
    function chDetail(i) {
      const c = CH[i];
      return `<span class="dx-chip ${c.who === 'mine' ? 'is-dn' : c.who === 'shared' ? 'is-pt' : ''}"><i></i>${whoLabel[c.who]}</span>
 <h3>${c.t}</h3>
 <div class="dx-pdw"><div><b>${L('PROBLEMA', 'PROBLEM')}</b><p>${c.p}</p></div><div><b>${L('DECISIÓN', 'DECISION')}</b><p>${c.d}</p></div><div><b>${L('POR QUÉ', 'WHY')}</b><p>${c.w}</p></div></div>
 ${c.code ? `<pre class="dx-code" aria-label="${L('Fragmento de código', 'Code excerpt')}">${c.code}</pre>` : ''}
 ${c.sim ? simHTML() : ''}
 ${c.ev || c.note ? `<div class="dx-evid">${c.ev ? `<span class="dx-chip">${L('Evidencia', 'Evidence')}</span>${c.ev.map(([r, n]) => `<span class="dx-own">${pr(r, n)}</span>`).join('')}` : ''}</div>${c.note ? `<p class="dx-who">${c.note}</p>` : ''}` : ''}`;
    }

    /* ---------- concurrency simulator ---------- */
    const SIM = {
      last: { n: L('Última mesa libre', 'Last free table'), rows: [['09', 4, 'available']], steps: [
        { a: 'POST /v1/reservations', b: 'POST /v1/reservations', log: L('Dos comensales de 4 personas reservan en el mismo instante.', 'Two parties of 4 book at the same instant.') },
        { a: L('BEGIN · candidatas: [09]', 'BEGIN · candidates: [09]'), b: L('BEGIN · candidatas: [09]', 'BEGIN · candidates: [09]'), log: L('Ambos leen la mesa 09 como disponible: aquí estaría la carrera.', 'Both read table 09 as available: this is where the race would be.') },
        { a: 'FOR UPDATE SKIP LOCKED 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la fila de la mesa 09.', 'A locks table 09’s row.') },
        { b: L('SKIP LOCKED 09 → omitida', 'SKIP LOCKED 09 → skipped'), log: L('B no espera: la fila está bloqueada, la salta y no quedan candidatas.', 'B does not wait: the row is locked, it skips it and no candidates remain.') },
        { a: L('revalida · INSERT · mesa → reservada', 're-validate · INSERT · table → reserved'), rows: { '09': 'reserved' }, log: L('A revalida bajo el bloqueo y reserva.', 'A re-validates under the lock and books.') },
        { a: 'COMMIT → 201', as: 'ok', lock: { '09': null }, b: 'ROLLBACK → 409', bs: 'no', log: L('A recibe su código. B recibe NO_TABLE_AVAILABLE al instante, sin quedarse esperando.', 'A gets its code. B gets NO_TABLE_AVAILABLE instantly, without waiting.') }] },
      two: { n: L('Dos mesas libres', 'Two free tables'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: 'POST /v1/reservations', b: 'POST /v1/reservations', log: L('Dos grupos de 4; quedan la mesa 09 (4) y la 12 (6).', 'Two parties of 4; tables 09 (4) and 12 (6) are left.') },
        { a: L('candidatas: [09, 12]', 'candidates: [09, 12]'), b: L('candidatas: [09, 12]', 'candidates: [09, 12]'), log: L('La regla pura ordena: primero la más pequeña donde cabe el grupo.', 'The pure rule ranks: smallest table that fits first.') },
        { a: 'SKIP LOCKED 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la 09.', 'A locks 09.') },
        { b: L('09 omitida · SKIP LOCKED 12 ✓', '09 skipped · SKIP LOCKED 12 ✓'), lock: { '12': 'B' }, log: L('B salta la 09 y bloquea la 12 sin esperar a A.', 'B skips 09 and locks 12 without waiting for A.') },
        { a: 'INSERT · COMMIT → 201', as: 'ok', b: 'INSERT · COMMIT → 201', bs: 'ok', rows: { '09': 'reserved', '12': 'reserved' }, lock: { '09': null, '12': null }, log: L('Ambos reservan en paralelo: bloquear una mesa a la vez evita que se estorben.', 'Both book in parallel: locking one table at a time keeps them from blocking each other.') }] },
      same: { n: L('Mismo comensal, dos toques', 'Same diner, two taps'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: L('POST (toque 1)', 'POST (tap 1)'), b: L('POST (toque 2)', 'POST (tap 2)'), log: L('El mismo comensal envía dos solicitudes casi simultáneas.', 'The same diner sends two near-simultaneous requests.') },
        { a: L('sin reserva activa ✓', 'no active booking ✓'), b: L('sin reserva activa ✓', 'no active booking ✓'), log: L('La validación previa no lo detecta: ninguna ha confirmado aún.', 'The pre-check cannot catch it: neither has committed yet.') },
        { a: 'SKIP LOCKED 09 ✓', b: 'SKIP LOCKED 12 ✓', lock: { '09': 'A', '12': 'B' }, log: L('Cada solicitud bloquea una mesa distinta.', 'Each request locks a different table.') },
        { a: 'INSERT · COMMIT → 201', as: 'ok', rows: { '09': 'reserved' }, lock: { '09': null }, b: L('INSERT · espera el índice…', 'INSERT · waits on the index…'), bs: 'wait', log: L('El segundo INSERT espera a que el primero confirme.', 'The second INSERT waits for the first to commit.') },
        { b: 'UQ_reservations_active_diner → 409', bs: 'no', lock: { '12': null }, log: L('El índice único parcial lo rechaza: ACTIVE_RESERVATION_EXISTS. La mesa 12 sigue libre.', 'The partial unique index rejects it: ACTIVE_RESERVATION_EXISTS. Table 12 stays free.') }] },
      naive: { n: L('Contraejemplo: sin SKIP LOCKED', 'Counter-example: no SKIP LOCKED'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: 'POST', b: 'POST', log: L('Contraejemplo didáctico: no es el código de DiNNo.', 'Teaching counter-example: not DiNNo’s code.') },
        { a: 'FOR UPDATE 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la 09.', 'A locks 09.') },
        { b: L('FOR UPDATE 09 … esperando', 'FOR UPDATE 09 … waiting'), bs: 'wait', log: L('Sin SKIP LOCKED, B se queda bloqueado detrás de A aunque la 12 esté libre.', 'Without SKIP LOCKED, B is stuck behind A even though 12 is free.') },
        { a: 'COMMIT → 201', as: 'ok', rows: { '09': 'reserved' }, lock: { '09': null }, log: L('Solo cuando A confirma, B puede continuar…', 'Only when A commits can B continue…') },
        { b: L('09 ya reservada · reintenta 12 → 201', '09 already reserved · retries 12 → 201'), bs: 'ok', rows: { '12': 'reserved' }, log: L('…y pierde tiempo esperando. Con carga, estas esperas se encadenan.', '…having wasted time waiting. Under load, these waits pile up.') }] }
    };
    function simHTML() {
      return `<div class="dx-sim" aria-label="${L('Simulador de concurrencia', 'Concurrency simulator')}">
  <div class="dx-sim-head"><label><span class="dx-chip is-dn"><i></i>${L('Simulador', 'Simulator')}</span> <select data-sim="scenario" aria-label="${L('Escenario', 'Scenario')}">${Object.entries(SIM).map(([k, s]) => `<option value="${k}">${s.n}</option>`).join('')}</select></label>
   <div class="dx-sim-ctrl"><button type="button" class="dx-btn" data-sim="play">▶ ${L('Reproducir', 'Play')}</button><button type="button" class="dx-btn" data-sim="step">${L('Paso', 'Step')} →</button><button type="button" class="dx-btn" data-sim="reset">⟲</button></div></div>
  <div class="dx-sim-grid"><div class="dx-lane" data-lane="a"><h4>${L('Comensal A', 'Diner A')}<span class="st">—</span></h4><ol></ol></div>
   <div class="dx-lane dx-db"><h4>PostgreSQL · tables<span class="st">${L('filas', 'rows')}</span></h4><div class="dx-rows"></div></div>
   <div class="dx-lane" data-lane="b"><h4>${L('Comensal B', 'Diner B')}<span class="st">—</span></h4><ol></ol></div></div>
  <div class="dx-sim-log" aria-live="polite"></div></div>`;
    }
    function initSim(host) {
      const sim = host.querySelector('.dx-sim'); if (!sim) return;
      const sel = sim.querySelector('[data-sim=scenario]'), rowsBox = sim.querySelector('.dx-rows'), log = sim.querySelector('.dx-sim-log');
      const lanes = { a: sim.querySelector('[data-lane=a]'), b: sim.querySelector('[data-lane=b]') };
      let sc, i, rows, timer = 0;
      const stLabel = { ok: '201', no: '409', wait: L('esperando', 'waiting') };
      function drawRows() { rowsBox.innerHTML = rows.map(r => `<div class="dx-row ${r.st}${r.lock ? ' locked' : ''}"><b>${L('Mesa', 'Table')} ${r.id}</b><span class="tag">${r.st === 'available' ? L('Disponible', 'Available') : L('Reservada', 'Reserved')} · ${r.cap}p</span><span class="lk">${r.lock ? '🔒 ' + r.lock : ''}</span></div>`).join(''); }
      function reset() { clearInterval(timer); timer = 0; sc = SIM[sel.value]; i = 0; rows = sc.rows.map(([id, cap, st]) => ({ id, cap, st, lock: null })); for (const k of ['a', 'b']) { lanes[k].querySelector('ol').innerHTML = ''; const s = lanes[k].querySelector('.st'); s.className = 'st'; s.textContent = '—'; } log.innerHTML = `<span>${L('Pulsa «Reproducir» o avanza paso a paso.', 'Press “Play” or step through.')}</span>`; drawRows(); sim.querySelector('[data-sim=play]').disabled = false; sim.querySelector('[data-sim=step]').disabled = false; }
      function step() {
        const s = sc.steps[i]; if (!s) return false;
        for (const k of ['a', 'b']) { if (s[k]) { lanes[k].querySelectorAll('li.new').forEach(li => li.classList.remove('new')); lanes[k].querySelector('ol').insertAdjacentHTML('beforeend', `<li class="new">${esc(s[k])}</li>`); } const v = s[k + 's']; if (v) { const st = lanes[k].querySelector('.st'); st.className = 'st ' + v; st.textContent = stLabel[v]; } }
        if (s.lock) for (const [id, who] of Object.entries(s.lock)) { const r = rows.find(r => r.id === id); if (r) r.lock = who; }
        if (s.rows) for (const [id, st] of Object.entries(s.rows)) { const r = rows.find(r => r.id === id); if (r) r.st = st; }
        drawRows(); log.innerHTML = `<b>${i + 1}/${sc.steps.length}</b><span>${s.log}</span>`; i++;
        if (i >= sc.steps.length) { sim.querySelector('[data-sim=play]').disabled = true; sim.querySelector('[data-sim=step]').disabled = true; clearInterval(timer); timer = 0; }
        return true;
      }
      sel.addEventListener('change', reset);
      sim.querySelector('[data-sim=reset]').addEventListener('click', reset);
      sim.querySelector('[data-sim=step]').addEventListener('click', () => { clearInterval(timer); timer = 0; step(); });
      sim.querySelector('[data-sim=play]').addEventListener('click', () => { if (i >= sc.steps.length) reset(); clearInterval(timer); step(); timer = setInterval(() => { if (!step()) { clearInterval(timer); timer = 0; } }, R() ? 2200 : 1500); });
      cleanups.push(() => clearInterval(timer));
      reset();
    }

    /* ======================================================= */
    /* 06 · CONTRIBUTION                                        */
    /* ======================================================= */
    const PRS = [
      ['backend', 1, '28 sep', L('Base NestJS del monolito modular', 'NestJS base for the modular monolith'), L('Estructura de módulos de dominio del Sprint 0.', 'Sprint 0 domain module structure.')],
      ['backend', 2, '28 sep', L('Workflow de CI/CD', 'CI/CD workflow'), L('Build, pruebas y despliegue automatizados.', 'Automated build, tests and deployment.')],
      ['backend', 8, '4 oct', L('Base del Sprint 1', 'Sprint 1 foundation'), L('Módulos, migraciones TypeORM, usuario actual y datos semilla.', 'Modules, TypeORM migrations, current user and seed data.')],
      ['backend', 9, '5 oct', L('Mesas: creación y consulta', 'Tables: create and list'), L('Con validación y PR #10 para el cambio de estado.', 'With validation, plus PR #10 for state changes.')],
      ['backend', 12, '5 oct', L('Health con el commit desplegado', 'Health check with deployed commit'), L('Permite que CI verifique qué versión corre.', 'Lets CI verify which version is running.')],
      ['backend', 35, '15 oct', L('Registro y perfil del comensal', 'Diner sign-up and profile'), ''],
      ['backend', 36, '15 oct', L('Regla de disponibilidad', 'Availability rule'), L('Hora de Bogotá, horario y umbral de «pocas mesas».', 'Bogotá time, hours and the “few tables” threshold.')],
      ['backend', 37, '15 oct', L('Búsqueda, filtros, zonas y vista pública', 'Search, filters, zones and public view'), ''],
      ['backend', 38, '15 oct', L('Geocodificación con Google', 'Google geocoding'), ''],
      ['backend', 40, '16 oct', L('Tiempo real: autenticación de sockets del comensal', 'Real time: diner socket authentication'), L('Disponibilidad publicada después del commit.', 'Availability published after commit.')],
      ['backend', 42, '16 oct', L('Actualizaciones condicionales del estado del restaurante', 'Conditional restaurant status updates'), ''],
      ['backend', 49, '6 nov', L('Núcleo de reservas del Sprint 3', 'Sprint 3 booking core'), L('Asignación con SKIP LOCKED, cancelación, vencimiento, check-in, eventos y migraciones. 171 archivos.', 'SKIP LOCKED assignment, cancellation, expiry, check-in, events and migrations. 171 files.')],
      ['backend', 50, '8 nov', L('TTL público de la reserva', 'Public booking TTL'), ''],
      ['backend', 61, '15 nov', L('Aprobación, cobro por check-in y KPIs', 'Approval, per-check-in billing and KPIs'), ''],
      ['frontend', 91, '15 nov', L('Sesión por rol, solicitud de restaurante y panel de aprobación', 'Role session, restaurant request and approval panel'), L('111 archivos.', '111 files.')],
      ['backend', 70, '17 nov', L('Suspensión, reactivación y reportes de plataforma', 'Suspension, reactivation and platform reports'), L('Continúa en #71 y #76 (resumen con periodos).', 'Continued in #71 and #76 (summary with periods).')],
      ['frontend', 98, '17 nov', L('Pantallas de administración y de cuenta suspendida', 'Admin screens and suspended-account screen'), ''],
      ['frontend', 101, '17 nov', L('Resumen del restaurante: calendario, día y pago', 'Restaurant summary: calendar, day and payment'), ''],
      ['backend', 83, '19 nov', L('Tarifa por comensal', 'Per-diner fee'), L('Con la interfaz en Web #109 y #111.', 'With the UI in Web #109 and #111.')],
      ['backend', 86, '24 nov', L('README del backend', 'Backend README'), L('Arquitectura, pruebas y despliegue documentados.', 'Architecture, tests and deployment documented.')]
    ];
    function contributionHTML() {
      return `<section class="dx-chapter" id="case-contribution" aria-labelledby="dx-h-contrib">
 <div class="dx-kicker dx-reveal">06 · ${L('Mi aporte', 'My contribution')}</div>
 <h2 id="dx-h-contrib" class="dx-reveal">${L('Arquitectura y backend, con nombre propio.', 'Architecture and backend, on the record.')}</h2>
 <p class="dx-lead dx-reveal">${L('Separo lo que implementé, las decisiones en las que participé y lo que construyó el resto del equipo. Todo enlaza a pull requests públicos.', 'I separate what I built, the decisions I took part in and what the rest of the team built. Everything links to public pull requests.')}</p>
 <div class="dx-contrib dx-reveal">
  <div><span class="dx-chip is-dn"><i></i>${L('Implementado por mí', 'Implemented by me')}</span><h3>${L('Código', 'Code')}</h3><ul>
   <li>${L('Núcleo de reservas: asignación de mesa, cancelación, vencimiento, check-in y eventos.', 'Booking core: table assignment, cancellation, expiry, check-in and events.')}</li>
   <li>${L('Búsqueda, disponibilidad, vista pública y geocodificación.', 'Search, availability, public view and geocoding.')}</li>
   <li>${L('API de mesas y de estado del restaurante.', 'Tables and restaurant status API.')}</li>
   <li>${L('Aprobación de restaurantes, cobro por check-in, KPIs y reportes, en API y web.', 'Restaurant approval, per-check-in billing, KPIs and reports, in API and web.')}</li>
   <li>${L('Base modular, migraciones, CI inicial y health con commit.', 'Modular base, migrations, initial CI and commit health check.')}</li></ul></div>
  <div><span class="dx-chip is-pt"><i></i>${L('Decisiones en las que participé', 'Decisions I took part in')}</span><h3>${L('Arquitectura', 'Architecture')}</h3><ul>
   <li>${L('Monolito modular y dirección de dependencias.', 'Modular monolith and dependency direction.')}</li>
   <li>${L('PostgreSQL como fuente de verdad del tiempo y de la unicidad.', 'PostgreSQL as source of truth for time and uniqueness.')}</li>
   <li>${L('Eventos solo después del commit.', 'Events only after commit.')}</li>
   <li>${L('Modelo de datos y restricciones.', 'Data model and constraints.')}</li>
   <li>${L('Contratos de API por sprint, documentados en los tres repositorios.', 'Per-sprint API contracts, documented in all three repositories.')}</li></ul></div>
  <div><span class="dx-chip"><i></i>${L('Trabajo del equipo', 'Team work')}</span><h3>${L('No es mío', 'Not mine')}</h3><ul>
   <li><b>Juan Sebastián Ortega</b> · ${L('frontend y UX: la mayor parte de la web y la app, notificaciones, rate limiting, Helmet, TLS y k6.', 'frontend and UX: most of the web and app, notifications, rate limiting, Helmet, TLS and k6.')}</li>
   <li><b>Jacobo Díaz</b> · ${L('infraestructura y calidad: Firebase en la API, despliegue en Azure, adapter de Redis.', 'infrastructure and quality: Firebase in the API, Azure deployment, Redis adapter.')}</li>
   <li><b>Santiago Carmona</b> · ${L('negocio y validación; módulo de IA.', 'business and validation; AI module.')}</li>
   <li><b>Sergio Idárraga</b> · ${L('producto y estrategia.', 'product and strategy.')}</li></ul></div>
 </div>
 <div class="dx-prs dx-reveal">
  <div class="dx-prs-head"><h3>${L('Pull requests seleccionados', 'Selected pull requests')}</h3>
   <div class="dx-pr-filter" role="group" aria-label="${L('Filtrar por repositorio', 'Filter by repository')}"><button type="button" class="dx-btn" aria-pressed="true" data-prf="all">${L('Todos', 'All')}</button><button type="button" class="dx-btn" aria-pressed="false" data-prf="backend">API</button><button type="button" class="dx-btn" aria-pressed="false" data-prf="frontend">Web</button></div></div>
  <div class="dx-timeline">${PRS.map(([r, n, dt, t, d]) => `<a class="dx-pr" data-repo="${r}" href="${GH}${r}/pull/${n}" target="_blank" rel="noopener noreferrer"><span class="r">${r === 'backend' ? 'API' : 'Web'} #${n}</span><span><strong>${t}</strong>${d ? `<span class="d">${d}</span>` : ''}</span><em>${dt} 2026 ↗</em></a>`).join('')}</div>
  <p class="dx-fine">${L('Un PR no equivale a una funcionalidad: #49 reúne una funcionalidad completa en 171 archivos y otros son documentación. Abrí 40 de los 87 PR del backend y 29 de los 114 de la web; muchos de la web son sincronizaciones o documentación. En el repositorio móvil solo aporté documentación de contratos.', 'A PR is not a feature: #49 bundles one complete feature in 171 files and others are documentation. I opened 40 of 87 backend PRs and 29 of 114 web PRs; many web ones are syncs or docs. In the mobile repository I only contributed contract documentation.')}</p>
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 07 · OUTCOME                                             */
    /* ======================================================= */
    function outcomeHTML() {
      const bars = [[L('API · unitarias', 'API · unit'), 1664, 'var(--dn)'], [L('API · e2e', 'API · e2e'), 757, 'var(--dn)'], [L('API · PostgreSQL real', 'API · real PostgreSQL'), 147, 'var(--dn)'], [L('Web', 'Web'), 823, 'var(--pt)'], [L('Móvil', 'Mobile'), 163, 'var(--rs)']];
      const cov = [[L('Líneas', 'Lines'), 93.17], [L('Sentencias', 'Statements'), 93.04], [L('Funciones', 'Functions'), 90.8], [L('Ramas', 'Branches'), 75.58]];
      const max = 1664;
      return `<section class="dx-chapter" id="case-outcome" aria-labelledby="dx-h-out">
 <div class="dx-kicker dx-reveal">07 · ${L('Validación y resultados', 'Validation and results')}</div>
 <h2 id="dx-h-out" class="dx-reveal">${L('Lo medible, sin inflar.', 'What is measurable, uninflated.')}</h2>
 <p class="dx-lead dx-reveal">${L('Cifras tomadas de los README de cada repositorio (corte del 23 de noviembre de 2026). Separo resultados reales, métricas de prueba, datos de demostración y proyecciones.', 'Figures from each repository’s README (as of 23 November 2026). I separate real results, test metrics, demo data and projections.')}</p>
 <div class="dx-metrics dx-reveal">
  <div class="dx-metric"><b data-count="3554">${num(3554)}</b><span>${L('pruebas automatizadas en API, web y móvil', 'automated tests across API, web and mobile')}</span><em>${L('MÉTRICA DE PRUEBA', 'TEST METRIC')}</em></div>
  <div class="dx-metric"><b data-count="93.17" data-dec="2" data-suf="${es ? ' %' : '%'}">${(93.17).toLocaleString(es ? 'es-CO' : 'en-US')}${es ? ' %' : '%'}</b><span>${L('cobertura de líneas de las pruebas unitarias de la API', 'line coverage of the API unit tests')}</span><em>${L('MÉTRICA DE PRUEBA', 'TEST METRIC')}</em></div>
  <div class="dx-metric"><b data-count="47">47</b><span>${L('requisitos funcionales especificados, más 21 no funcionales', 'functional requirements specified, plus 21 non-functional')}</span><em>${L('ALCANCE', 'SCOPE')}</em></div>
  <div class="dx-metric"><b data-count="23">23</b><span>${L('casos de uso documentados', 'documented use cases')}</span><em>${L('ALCANCE', 'SCOPE')}</em></div>
 </div>
 <div class="dx-bars dx-reveal">
  <div class="dx-bar-chart" role="img" aria-label="${L('Pruebas por suite: API unitarias 1.664, e2e 757, PostgreSQL real 147, web 823, móvil 163', 'Tests per suite: API unit 1,664, e2e 757, real PostgreSQL 147, web 823, mobile 163')}"><h3>${L('Pruebas por suite', 'Tests per suite')}</h3>
   ${bars.map(([n, v, c]) => `<div class="dx-bar" aria-hidden="true"><span>${n}</span><div class="trk"><div class="fill" style="--v:${(v / max * 100).toFixed(1)}%;--c:${c}"></div></div><b>${num(v)}</b></div>`).join('')}</div>
  <div class="dx-cov" role="img" aria-label="${L('Cobertura de pruebas unitarias de la API', 'API unit test coverage')}"><h3>${L('Cobertura unitaria de la API', 'API unit coverage')}</h3>
   ${cov.map(([n, v]) => `<div class="dx-bar" aria-hidden="true"><span>${n}</span><div class="trk"><div class="fill" style="--v:${v}%;--c:var(--ok)"></div></div><b>${v.toLocaleString(es ? 'es-CO' : 'en-US', { minimumFractionDigits: 2 })}${es ? ' %' : '%'}</b></div>`).join('')}</div>
 </div>
 <div class="dx-evidence dx-reveal">
  <div class="dx-ev-real"><b><i></i>${L('REAL', 'REAL')}</b><ul><li>${L('Producto funcionando de punta a punta: app, web, API.', 'End-to-end working product: app, web, API.')}</li><li>${L('Desplegado en Azure con CI/CD y verificación por commit.', 'Deployed on Azure with CI/CD and commit verification.')}</li><li>${L('Código público en DiNNo-team.', 'Public code at DiNNo-team.')}</li></ul></div>
  <div class="dx-ev-test"><b><i></i>${L('PRUEBAS', 'TESTS')}</b><ul><li>${L('3.554 pruebas y 93,17 % de cobertura de líneas (API unitarias).', '3,554 tests and 93.17% line coverage (API unit).')}</li><li>${L('k6: solo prueba de humo local. Sin resultados de carga publicados.', 'k6: local smoke test only. No published load results.')}</li></ul></div>
  <div class="dx-ev-demo"><b><i></i>${L('DEMO', 'DEMO')}</b><ul><li>${L('Restaurantes, reservas y montos del video son datos de demostración.', 'Restaurants, bookings and amounts in the video are demo data.')}</li><li>${L('No hay usuarios ni restaurantes activos reportados.', 'No active users or restaurants are reported.')}</li></ul></div>
  <div class="dx-ev-proj"><b><i></i>${L('PROYECCIÓN', 'PROJECTION')}</b><ul><li>${L('Piloto en Calle 72: meta de 15–20 restaurantes al mes 6.', 'Calle 72 pilot: goal of 15–20 restaurants by month 6.')}</li><li>${L('Metas del piloto, mercado y modelo financiero son supuestos del plan de negocio.', 'Pilot targets, market and financial model are business-plan assumptions.')}</li></ul></div>
 </div>
 <div class="dx-links">${['backend', 'frontend', 'mobile'].map(r => `<a class="dx-btn" href="${GH}${r}" target="_blank" rel="noopener noreferrer">DiNNo-team/${r} ↗</a>`).join('')}<button type="button" class="dx-btn" data-back>‹ ${L('Volver a proyectos', 'Back to projects')}</button></div>
</section>`;
    }

    /* ======================================================= */
    /* Behaviour                                                */
    /* ======================================================= */
    const root = document.createElement('div');
    root.className = 'dx';
    root.innerHTML = problemHTML() + walkHTML() + demoHTML() + archHTML() + challengesHTML() + contributionHTML() + outcomeHTML();
    (toc || view.lastElementChild).after(root);

    let walkScroll = null;
    initWalk();
    initDemo();
    initArch();
    initChallenges();
    initContrib();
    initCounters();
    const stopNav = initNav();

    function initWalk() {
      const sec = root.querySelector('#case-walk'), stage = sec.querySelector('.dx-stage'), video = stage.querySelector('video'), canvas = stage.querySelector('.dx-canvas'), spots = stage.querySelector('.dx-spots'), tip = stage.querySelector('.dx-tip'), playBtn = stage.querySelector('.dx-playbtn'), pauseBtn = stage.querySelector('[data-walk=pause]');
      const steps = [...sec.querySelectorAll('.dx-step')], segs = [...sec.querySelectorAll('.dx-progress button')], count = sec.querySelector('.dx-count'), title = sec.querySelector('.dx-stage-title');
      const small = () => innerWidth < 760 || (navigator.connection && navigator.connection.saveData);
      let cur = -1, visible = false, userPaused = false, lockUntil = 0;
      function src(i) { const id = STEPS[i].id; return BASE + 'clips/' + id + (small() ? '-sm' : '') + '.mp4'; }
      function tryPlay() { if (!visible || userPaused || R()) { playBtn.hidden = !(visible && (userPaused || R())) ; return; } const pr = video.play(); playBtn.hidden = true; if (pr && pr.catch) pr.catch(() => { playBtn.hidden = false; }); }
      function setPaused(p) { userPaused = p; pauseBtn.textContent = p ? '▶' : '❚❚'; pauseBtn.setAttribute('aria-label', p ? L('Reproducir', 'Play') : L('Pausar', 'Pause')); if (p) { video.pause(); playBtn.hidden = false; } else tryPlay(); }
      function select(i, fromScroll) {
        i = Math.max(0, Math.min(STEPS.length - 1, i)); if (i === cur) return; cur = i;
        const s = STEPS[i];
        video.poster = BASE + 'clips/' + s.id + '.webp';
        video.src = src(i);
        if (visible || !fromScroll) video.preload = 'metadata';
        zoom(null);
        spots.innerHTML = s.spots.map(([x, y, t, d], k) => `<button type="button" class="dx-spot" style="left:${x}%;top:${y}%" data-spot="${k}" aria-expanded="false" aria-label="${esc(t)}: ${esc(d)}"></button>`).join('');
        tip.classList.remove('is-on');
        steps.forEach((el, k) => el.classList.toggle('is-active', k === i));
        segs.forEach((b, k) => { b.classList.toggle('is-done', k < i); b.setAttribute('aria-selected', String(k === i)); b.querySelector('span').style.width = k < i ? '100%' : '0'; });
        count.textContent = `${String(i + 1).padStart(2, '0')} / ${STEPS.length}`;
        title.textContent = s.t;
        stage.querySelector('[data-walk=prev]').disabled = i === 0;
        stage.querySelector('[data-walk=next]').disabled = i === STEPS.length - 1;
        tryPlay();
      }
      function zoom(spot) {
        spots.querySelectorAll('.dx-spot').forEach(b => b.setAttribute('aria-expanded', String(b === spot)));
        if (!spot) { canvas.style.transform = ''; tip.classList.remove('is-on'); return; }
        const [x, y, t, d] = STEPS[cur].spots[+spot.dataset.spot], s = 1.7;
        const tx = Math.max(-(50 - 50 / s), Math.min(50 - 50 / s, 50 - x)), ty = Math.max(-(50 - 50 / s), Math.min(50 - 50 / s, 50 - y));
        canvas.style.transform = R() ? '' : `scale(${s}) translate(${tx}%, ${ty}%)`;
        const px = R() ? x : 50 + (x - 50 + tx) * s, py = R() ? y : 50 + (y - 50 + ty) * s;
        tip.innerHTML = `<b>${esc(t)}</b>${esc(d)}`;
        tip.style.left = Math.min(px + 3, 62) + '%'; tip.style.top = Math.min(Math.max(py - 10, 4), 72) + '%';
        tip.classList.add('is-on');
      }
      on(spots, 'click', e => { const b = e.target.closest('.dx-spot'); if (!b) return; zoom(b.getAttribute('aria-expanded') === 'true' ? null : b); });
      on(canvas, 'click', e => { if (!e.target.closest('.dx-spot') && canvas.style.transform) zoom(null); });
      on(video, 'timeupdate', () => { if (cur < 0 || !video.duration) return; segs[cur].querySelector('span').style.width = (video.currentTime / video.duration * 100).toFixed(1) + '%'; });
      on(playBtn, 'click', () => { userPaused = false; pauseBtn.textContent = '❚❚'; const pr = video.play(); playBtn.hidden = true; if (pr && pr.catch) pr.catch(() => { playBtn.hidden = false; }); });
      on(pauseBtn, 'click', () => setPaused(!userPaused && !video.paused ? true : false));
      const goTo = i => { lockUntil = performance.now() + 900; select(i); const el = steps[cur]; const top = el.getBoundingClientRect().top + scrollY - (innerWidth < 860 ? stage.getBoundingClientRect().height + (parseFloat(getComputedStyle(root).getPropertyValue('--dx-top')) || 84) + 16 : innerHeight * .3); scrollTo({ top, behavior: R() ? 'auto' : 'smooth' }); };
      on(stage.querySelector('[data-walk=prev]'), 'click', () => goTo(cur - 1));
      on(stage.querySelector('[data-walk=next]'), 'click', () => goTo(cur + 1));
      on(sec.querySelector('.dx-progress'), 'click', e => { const b = e.target.closest('[data-go]'); if (b) goTo(+b.dataset.go); });
      on(stage, 'keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); } else if (e.key === 'Escape' && canvas.style.transform) { e.stopPropagation(); zoom(null); } });
      const io = new IntersectionObserver(es2 => { for (const en of es2) { visible = en.isIntersecting && en.intersectionRatio > .35; if (visible) { video.preload = 'metadata'; tryPlay(); } else video.pause(); } }, { threshold: [0, .35, .6] });
      io.observe(stage); cleanups.push(() => io.disconnect());
      const onVis = () => { if (document.hidden) video.pause(); else tryPlay(); }; on(document, 'visibilitychange', onVis);
      const onMotion = () => { if (R()) { video.pause(); playBtn.hidden = !visible; } else tryPlay(); }; on(reduce, 'change', onMotion);
      function onScroll() {
        if (performance.now() < lockUntil) return;
        const narrow = innerWidth < 860, line = narrow ? stage.getBoundingClientRect().bottom + 40 : innerHeight * .55;
        let next = 0; steps.forEach((el, k) => { if (el.getBoundingClientRect().top < line) next = k; }); select(next, true);
      }
      cleanups.push(onScroll);
      walkScroll = onScroll;
      select(0, true);
      cleanups.push(() => { video.pause(); video.removeAttribute('src'); video.load(); });
    }

    function initDemo() {
      const sec = root.querySelector('#case-demo'), video = sec.querySelector('video'), btns = [...sec.querySelectorAll('[data-t]')];
      on(sec.querySelector('.dx-demo-ch'), 'click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const t = +b.dataset.t; const go = () => { video.currentTime = t; video.play().catch(() => { }); }; if (video.readyState < 1) { video.preload = 'auto'; video.addEventListener('loadedmetadata', go, { once: true }); video.load(); } else go(); });
      on(video, 'timeupdate', () => { let k = 0; CHAPTERS.forEach(([t], i) => { if (video.currentTime >= t - .05) k = i; }); btns.forEach((b, i) => b.setAttribute('aria-current', String(i === k))); });
      const io = new IntersectionObserver(es2 => { for (const en of es2) if (!en.isIntersecting) video.pause(); }, { threshold: 0 });
      io.observe(video); cleanups.push(() => { io.disconnect(); video.pause(); });
    }

    /* ---------- architecture renderer ---------- */
    function initArch() {
      const sec = root.querySelector('#case-architecture'), mountEl = sec.querySelector('.dx-svgmount'), panel = sec.querySelector('.dx-panel'), tools = sec.querySelector('.dx-arch-tools'), legend = sec.querySelector('.dx-legend'), scope = sec.querySelector('.dx-scope'), box = sec.querySelector('.dx-svgbox');
      let D, mode, svg, vb, sel = null, anim = 0, expanded = false;
      const NS = 'http://www.w3.org/2000/svg';
      const pick = v => (v && typeof v === 'object' && !Array.isArray(v) && (v.dep || v.ref)) ? v[mode] : v;
      const visibleNode = n => !n.only || n.only === mode;
      const ctr = n => [n.x + n.w / 2, n.y + n.h / 2];
      function edgePoint(n, tx, ty) { const [cx, cy] = ctr(n), dx = tx - cx, dy = ty - cy; if (!dx && !dy) return [cx, cy]; const sx = (n.w / 2) / Math.abs(dx || 1e-9), sy = (n.h / 2) / Math.abs(dy || 1e-9), s = Math.min(sx, sy); return [cx + dx * s, cy + dy * s]; }
      function edgePath(a, b, bend) {
        const [ax, ay] = ctr(a), [bx, by] = ctr(b); const mx = (ax + bx) / 2, my = (ay + by) / 2; const len = Math.hypot(bx - ax, by - ay) || 1; const nx = -(by - ay) / len, ny = (bx - ax) / len; const cx = mx + nx * (bend || 0), cy = my + ny * (bend || 0);
        const p1 = edgePoint(a, cx, cy), p2 = edgePoint(b, cx, cy);
        const lx = (p1[0] + 2 * cx + p2[0]) / 4, ly = (p1[1] + 2 * cy + p2[1]) / 4;
        return { d: bend ? `M${p1[0].toFixed(1)},${p1[1].toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}` : `M${p1[0].toFixed(1)},${p1[1].toFixed(1)} L${p2[0].toFixed(1)},${p2[1].toFixed(1)}`, lx: bend ? lx : (p1[0] + p2[0]) / 2, ly: bend ? ly : (p1[1] + p2[1]) / 2 };
      }
      function nodeSVG(n, idx) {
        const cls = 'n ' + (n.c || ''), s = pick(n.s), s2 = pick(n.s2);
        let inner = '';
        if (n.stack === mode) inner += `<rect x="${n.x + 12}" y="${n.y - 12}" width="${n.w}" height="${n.h}" rx="14" opacity=".45"/><rect x="${n.x + 6}" y="${n.y - 6}" width="${n.w}" height="${n.h}" rx="14" opacity=".7"/>`;
        inner += `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${(n.c || '').includes('person') ? 30 : 14}"/>`;
        if (n.rows) {
          inner += `<text class="t" x="${n.x + 14}" y="${n.y + 22}">${esc(n.t)}</text><line x1="${n.x}" x2="${n.x + n.w}" y1="${n.y + 32}" y2="${n.y + 32}" stroke="var(--line)"/>`;
          n.rows.forEach(([k, r], j) => { inner += `<text class="row ${k}" x="${n.x + 14}" y="${n.y + 47 + j * 17}">${k === 'pk' ? '🔑 ' : k === 'fk' ? '↗ ' : ''}${esc(r)}</text>`; });
        } else {
          let y = n.y + 20;
          if (n.k) { inner += `<text class="k" x="${n.x + 14}" y="${y}">${esc(n.k)}</text>`; y += 19; }
          inner += `<text class="t" x="${n.x + 14}" y="${y}">${esc(n.t)}</text>`; y += 17;
          if (s) { inner += `<text class="s" x="${n.x + 14}" y="${y}">${esc(s)}</text>`; y += 15; }
          if (s2) { inner += `<text class="s" x="${n.x + 14}" y="${y}">${esc(s2)}</text>`; y += 15; }
          if (n.sub) n.sub.forEach((t, j) => { inner += `<text class="s sub" x="${n.x + 14}" y="${y + 6 + j * 15}">${esc(t)}</text>`; });
        }
        return `<g class="${cls} reveal" style="--i:${idx}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(n.t)}${s ? ', ' + esc(s) : ''}">${inner}</g>`;
      }
      function render() {
        cancelAnimationFrame(anim); sel = null;
        const nodes = (D.nodes || []).filter(visibleNode), byId = Object.fromEntries(nodes.map(n => [n.id, n]));
        vb = D.vb.slice();
        let h = `<svg class="dx-svg${expanded ? ' is-expanded' : ''}" xmlns="${NS}" viewBox="${vb.join(' ')}" role="group" aria-label="${esc(D.name)}"><defs><marker id="dx-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>`;
        if (D.seq) h += seqSVG();
        else {
          (D.groups || []).forEach(([x, y, w, hh, t, an]) => { h += `<rect class="grp" x="${x}" y="${y}" width="${w}" height="${hh}" rx="20"/><text class="grp-t" x="${an ? x + w - 14 : x + 14}" y="${y + 18}"${an ? ' text-anchor="end"' : ''}>${esc(t)}</text>`; });
          D.edges.forEach(([a, b, lab, o], k) => { o = o || {}; if (o.only && o.only !== mode) return; const A = byId[a], B = byId[b]; if (!A || !B) return; const p = edgePath(A, B, o.bend); h += `<g class="e${o.ev ? ' ev' : ''}" data-e="${k}" data-a="${a}" data-b="${b}"><path d="${p.d}" marker-end="url(#dx-ar)"/>${lab ? `<text x="${(p.lx + (o.dx || 0)).toFixed(1)}" y="${(p.ly - 5 + (o.dy || 0)).toFixed(1)}" text-anchor="middle">${esc(lab)}</text>` : ''}</g>`; });
          nodes.forEach((n, i) => { h += nodeSVG(n, i); });
        }
        h += `<circle class="dot" r="7" cx="-50" cy="-50" aria-hidden="true"/></svg>`;
        mountEl.innerHTML = h; svg = mountEl.querySelector('svg');
        // tools
        let t = '';
        if (D.modes) t += `<div class="dx-seg" role="group" aria-label="${L('Modo', 'Mode')}">${D.modes.map(([k, n]) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div>`;
        if (D.expand) t += `<button type="button" class="dx-btn" data-expand aria-pressed="${expanded}">${expanded ? L('Contraer', 'Collapse') : L('Expandir módulos', 'Expand modules')}</button>`;
        tools.innerHTML = t;
        legend.innerHTML = D.seq ? `<span><i></i>REST / SQL</span><span><i class="d"></i>${L('evento', 'event')}</span>` : `<span><i></i>${L('dependencia / llamada', 'dependency / call')}</span><span><i class="d"></i>${L('evento o asíncrono', 'event or async')}</span><span><i class="b"></i>${L('externo', 'external')}</span>`;
        scope.innerHTML = D.id === 'azure' ? (mode === 'dep' ? `<b>${L('Desplegado:', 'Deployed:')}</b> ${L('una réplica, PostgreSQL B1ms sin réplica en espera y Redis B0. Es lo que sirve la demo.', 'one replica, PostgreSQL B1ms without standby and Redis B0. This is what serves the demo.')}` : `<b>${L('Referencia:', 'Reference:')}</b> ${L('arquitectura para escalar, no desplegada. Operar varias réplicas está fuera del alcance actual.', 'architecture for scale, not deployed. Running several replicas is out of current scope.')}`) : D.id === 'erd' ? L('Esquema simplificado: se muestran las columnas clave; timestamps y columnas secundarias omitidas.', 'Simplified schema: key columns shown; timestamps and secondary columns omitted.') : '';
        showInfo(null);
      }
      function seqSVG() {
        const lanes = D.lanes, steps = D.seqs[mode], X = {}; const w = 1000 / lanes.length;
        let h = ''; lanes.forEach(([id, n], i) => { const x = w * i + w / 2; X[id] = x; h += `<g class="n reveal" style="--i:${i}" data-lane-id="${id}"><rect x="${x - 70}" y="14" width="140" height="40" rx="12"/><text class="lane-t" x="${x}" y="39" text-anchor="middle">${esc(n)}</text></g><line class="lane" x1="${x}" x2="${x}" y1="56" y2="590"/>`; });
        const gap = Math.min(58, 520 / steps.length);
        steps.forEach(([a, b, lab, , ev], k) => { const y = 92 + k * gap; let d; if (a === b) { d = `M${X[a]},${y - 10} h46 v22 h-40`; } else { const dir = X[b] > X[a] ? 1 : -1; d = `M${X[a] + dir * 4},${y} L${X[b] - dir * 6},${y}`; } const tx = a === b ? X[a] + 54 : (X[a] + X[b]) / 2, anchor = a === b ? 'start' : 'middle'; h += `<g class="msg${ev ? ' ev' : ''} reveal" style="--i:${k + 3}" data-m="${k}" tabindex="0" role="button" aria-label="${k + 1}. ${esc(lab)}"><path d="${d}" marker-end="url(#dx-ar)"/><text x="${tx}" y="${y - 7}" text-anchor="${anchor}">${k + 1}. ${esc(lab)}</text><rect x="${Math.min(X[a], X[b]) - 8}" y="${y - 22}" width="${Math.max(Math.abs(X[b] - X[a]), 60) + 16}" height="30" fill="transparent"/></g>`; });
        return h;
      }
      function showInfo(id) {
        const inf = id == null ? D.intro : null;
        let html;
        if (D.seq && id != null) { const [a, b, lab, det] = D.seqs[mode][id]; html = `<small>${L('PASO', 'STEP')} ${id + 1}</small><h3>${esc(lab)}</h3><p>${esc(det || '')}</p>`; }
        else if (id != null) { const n = D.nodes.find(n => n.id === id), x = pick(n.i); html = `<small>${esc(n.k || L('TABLA', 'TABLE'))}</small><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p>${x.li && x.li.length ? `<ul>${x.li.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}`; }
        else html = `<small>${esc(D.name.toUpperCase())}</small><h3>${esc(inf.h)}</h3><p>${esc(inf.p)}</p>`;
        const flows = D.seq ? [{ n: L('Reproducir escenario', 'Play scenario') }] : (D.flows || []);
        html += `<div class="dx-play-row">${flows.map((f, i) => `<button type="button" class="dx-btn" data-flow="${i}">▶ ${esc(f.n)}</button>`).join('')}${id != null ? `<button type="button" class="dx-btn" data-clear>${L('Ver todo', 'Show all')}</button>` : ''}</div>`;
        panel.innerHTML = html;
      }
      function focusNode(id) {
        sel = id; svg.classList.toggle('has-focus', id != null);
        if (D.seq) { svg.querySelectorAll('.msg').forEach(m => { const on = id != null && +m.dataset.m === id; m.classList.toggle('is-hi', on); m.classList.toggle('is-off', id != null && !on); }); showInfo(id); return; }
        const rel = new Set(id ? [id] : []);
        svg.querySelectorAll('.e').forEach(e => { const hit = id && (e.dataset.a === id || e.dataset.b === id); e.classList.toggle('is-hi', !!hit); if (hit) { rel.add(e.dataset.a); rel.add(e.dataset.b); } });
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', rel.has(n.dataset.node)); n.classList.toggle('is-sel', n.dataset.node === id); });
        showInfo(id);
      }
      function playFlow(i) {
        cancelAnimationFrame(anim);
        const dot = svg.querySelector('.dot');
        if (D.seq) {
          const steps = D.seqs[mode]; let k = 0;
          const tick = () => { focusNode(k); if (++k < steps.length) anim = setTimeout(tick, R() ? 1600 : 1100); else anim = setTimeout(() => { }, 0); };
          clearTimeout(anim); tick(); return;
        }
        const f = D.flows[i], nodes = Object.fromEntries(D.nodes.filter(visibleNode).map(n => [n.id, n])), pts = f.path.map(id => nodes[id]).filter(Boolean);
        svg.classList.add('has-focus');
        const ids = new Set(f.path);
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', ids.has(n.dataset.node)); n.classList.remove('is-sel'); });
        svg.querySelectorAll('.e').forEach(e => { let hit = false; for (let j = 0; j < f.path.length - 1; j++) { const a = f.path[j], b = f.path[j + 1]; if ((e.dataset.a === a && e.dataset.b === b) || (e.dataset.a === b && e.dataset.b === a)) hit = true; } e.classList.toggle('is-hi', hit); });
        panel.querySelector('h3').textContent = f.n;
        if (R()) return;
        const seg = 650; let t0 = performance.now();
        const frame = now => { const t = (now - t0) / seg, j = Math.floor(t); if (j >= pts.length - 1) { dot.setAttribute('cx', -50); return; } const e = t - j, ease = e * e * (3 - 2 * e); const [ax, ay] = ctr(pts[j]), [bx, by] = ctr(pts[j + 1]); dot.setAttribute('cx', ax + (bx - ax) * ease); dot.setAttribute('cy', ay + (by - ay) * ease); svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-sel', n.dataset.node === f.path[e < .5 ? j : j + 1])); anim = requestAnimationFrame(frame); };
        anim = requestAnimationFrame(frame);
      }
      function setVB() { svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); box.classList.toggle('is-zoomed', vb[2] < D.vb[2] - 1); }
      function zoomBy(f) { const [x, y, w, h] = vb, nw = Math.min(D.vb[2], Math.max(D.vb[2] / 3.5, w * f)), nh = nw * h / w; vb = [x + (w - nw) / 2, y + (h - nh) / 2, nw, nh]; clampVB(); setVB(); }
      function clampVB() { vb[0] = Math.max(D.vb[0] - 40, Math.min(vb[0], D.vb[0] + D.vb[2] - vb[2] + 40)); vb[1] = Math.max(D.vb[1] - 40, Math.min(vb[1], D.vb[1] + D.vb[3] - vb[3] + 40)); }
      function open(i) {
        D = DIAGRAMS[i]; mode = D.modes ? D.modes[0][0] : null; expanded = false;
        sec.querySelectorAll('[data-diagram]').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
        box.setAttribute('aria-labelledby', 'dx-tab-' + D.id);
        render();
      }
      on(sec.querySelector('.dx-tabs'), 'click', e => { const b = e.target.closest('[data-diagram]'); if (b) open(+b.dataset.diagram); });
      on(sec.querySelector('.dx-tabs'), 'keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const tabs = [...sec.querySelectorAll('[data-diagram]')], k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'), n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; open(n); tabs[n].focus(); });
      on(tools, 'click', e => { const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; render(); return; } if (e.target.closest('[data-expand]')) { expanded = !expanded; svg.classList.toggle('is-expanded', expanded); const b = tools.querySelector('[data-expand]'); b.setAttribute('aria-pressed', String(expanded)); b.textContent = expanded ? L('Contraer', 'Collapse') : L('Expandir módulos', 'Expand modules'); } });
      on(panel, 'click', e => { const f = e.target.closest('[data-flow]'); if (f) playFlow(+f.dataset.flow); if (e.target.closest('[data-clear]')) { cancelAnimationFrame(anim); clearTimeout(anim); focusNode(null); } });
      const nodeOf = e => e.target.closest('[data-node],[data-m]');
      on(mountEl, 'click', e => { if (drag.moved) return; const g = nodeOf(e); cancelAnimationFrame(anim); clearTimeout(anim); if (!g) { focusNode(null); return; } const id = g.dataset.node != null ? g.dataset.node : +g.dataset.m; focusNode(sel === id ? null : id); });
      on(mountEl, 'keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = nodeOf(e); if (!g) return; e.preventDefault(); const id = g.dataset.node != null ? g.dataset.node : +g.dataset.m; focusNode(sel === id ? null : id); });
      on(mountEl, 'pointerover', e => { if (sel != null || e.pointerType !== 'mouse') return; const g = nodeOf(e); if (!g || D.seq) return; const id = g.dataset.node; svg.classList.add('has-focus'); const rel = new Set([id]); svg.querySelectorAll('.e').forEach(x => { const hit = x.dataset.a === id || x.dataset.b === id; x.classList.toggle('is-hi', hit); if (hit) { rel.add(x.dataset.a); rel.add(x.dataset.b); } }); svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-rel', rel.has(n.dataset.node))); });
      on(mountEl, 'pointerout', e => { if (sel != null || e.pointerType !== 'mouse') return; if (e.relatedTarget && nodeOf({ target: e.relatedTarget })) return; svg.classList.remove('has-focus'); svg.querySelectorAll('.is-hi').forEach(x => x.classList.remove('is-hi')); });
      on(sec.querySelector('.dx-zoom'), 'click', e => { const b = e.target.closest('[data-zoom]'); if (!b) return; if (b.dataset.zoom === 'reset') { vb = D.vb.slice(); setVB(); } else zoomBy(b.dataset.zoom === 'in' ? .75 : 1.33); });
      const drag = { on: false, moved: false };
      on(mountEl, 'pointerdown', e => { if (vb[2] >= D.vb[2] - 1) { drag.moved = false; return; } drag.on = true; drag.moved = false; drag.x = e.clientX; drag.y = e.clientY; drag.vb = vb.slice(); svg.classList.add('is-drag'); });
      on(window, 'pointermove', e => { if (!drag.on) return; const r = svg.getBoundingClientRect(), k = vb[2] / r.width, dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; vb[0] = drag.vb[0] - dx * k; vb[1] = drag.vb[1] - dy * k; clampVB(); setVB(); });
      on(window, 'pointerup', () => { if (drag.on) { drag.on = false; svg && svg.classList.remove('is-drag'); setTimeout(() => { drag.moved = false; }, 0); } });
      cleanups.push(() => { cancelAnimationFrame(anim); clearTimeout(anim); });
      open(0);
    }

    function initChallenges() {
      const sec = root.querySelector('#case-engineering'), detail = sec.querySelector('#dx-ch-detail'), tabs = [...sec.querySelectorAll('[data-ch]')];
      function show(i, focus) { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); detail.setAttribute('aria-labelledby', 'dx-cht-' + i); detail.innerHTML = chDetail(i); initSim(detail); if (focus) tabs[i].focus(); if (!R() && detail.animate) detail.animate([{ opacity: .4, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }); }
      on(sec.querySelector('.dx-ch-list'), 'click', e => { const b = e.target.closest('[data-ch]'); if (b) show(+b.dataset.ch); });
      on(sec.querySelector('.dx-ch-list'), 'keydown', e => { const k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'); let n = null; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (k + 1) % tabs.length; if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (k - 1 + tabs.length) % tabs.length; if (n != null) { e.preventDefault(); show(n, true); } });
      show(1);
    }

    function initContrib() {
      const sec = root.querySelector('#case-contribution');
      on(sec.querySelector('.dx-pr-filter'), 'click', e => { const b = e.target.closest('[data-prf]'); if (!b) return; sec.querySelectorAll('[data-prf]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const f = b.dataset.prf; sec.querySelectorAll('.dx-pr').forEach(a => { a.hidden = f !== 'all' && a.dataset.repo !== f; }); });
    }

    function initCounters() {
      const sec = root.querySelector('#case-outcome'), els = [...sec.querySelectorAll('[data-count]')], fills = [...sec.querySelectorAll('.fill')];
      if (R()) return;
      fills.forEach(f => f.style.setProperty('--grow', '0'));
      const fmt = (v, dec, suf) => v.toLocaleString(es ? 'es-CO' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (suf || '');
      const io = new IntersectionObserver(ents => { for (const en of ents) { if (!en.isIntersecting) continue; io.unobserve(en.target);
        if (en.target.classList.contains('dx-metrics')) els.forEach(el => { const to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', t0 = performance.now(); const fr = now => { const p = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, dec, suf); if (p < 1) requestAnimationFrame(fr); }; requestAnimationFrame(fr); });
        else fills.forEach(f => f.style.setProperty('--grow', '1')); } }, { threshold: .35 });
      io.observe(sec.querySelector('.dx-metrics')); io.observe(sec.querySelector('.dx-bars'));
      cleanups.push(() => io.disconnect());
    }

    function initNav() {
      const btns = toc ? [...toc.querySelectorAll('[data-dx-chapter]')] : [], secs = btns.map(b => root.querySelector('#case-' + b.dataset.dxChapter));
      btns.forEach((b, i) => on(b, 'click', () => secs[i].scrollIntoView({ behavior: R() ? 'auto' : 'smooth', block: 'start' })));
      const reveals = [...root.querySelectorAll('.dx-reveal')];
      let ticking = false;
      function update() {
        ticking = false;
        if (!document.documentElement.classList.contains('case-open')) return;
        let active = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .35) active = i; });
        btns.forEach((b, i) => b.setAttribute('aria-current', String(i === active)));
        if (!R()) for (const el of reveals) { const r = el.getBoundingClientRect(); if (r.top > innerHeight * 1.2 || r.bottom < -50) continue; const p = Math.max(0, Math.min(1, (innerHeight * .96 - r.top) / (innerHeight * .28))), x = p * p * (3 - 2 * p); el.style.setProperty('--cm-o', (.12 + .88 * x).toFixed(3)); el.style.setProperty('--cm-y', ((1 - x) * 26).toFixed(1) + 'px'); }
        else reveals.forEach(el => { el.style.removeProperty('--cm-o'); el.style.removeProperty('--cm-y'); });
        walkScroll && walkScroll();
      }
      const measure = () => { if (toc) root.style.setProperty('--dx-top', (toc.offsetHeight + 22) + 'px'); };
      measure(); on(window, 'resize', measure);
      const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      on(window, 'scroll', schedule, { passive: true }); on(window, 'resize', schedule); on(reduce, 'change', schedule);
      update();
      return schedule;
    }

    return function cleanup() { cleanups.splice(0).forEach(fn => { try { fn(); } catch (_) { } }); };
  }

  window.DinnoCase = { mount };
})();
