/* DiNNo case study: narrative, product walkthrough with real clips, full demo,
   architecture diagrams rebuilt from the original project documentation,
   engineering decisions, contribution, quality and document library.
   Loaded on demand by index.html. Content verified against the DiNNo-team
   repositories (develop, November 2026) and the team's original documents. */
(function () {
  'use strict';
  const BASE = 'assets/dinno/';
  const GH = 'https://github.com/DiNNo-team/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Line icons (24 × 24, stroke based) used in diagrams and sections. */
  const ICON = {
    phone: 'M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18.5h2',
    grid: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z',
    code: 'M3 4.5h18v15H3zM3 8.5h18M9.5 12.5 7.5 14.5l2 2M14.5 12.5l2 2-2 2',
    box: 'M12 2.5 20.5 7v10L12 21.5 3.5 17V7zM3.5 7 12 11.5 20.5 7M12 11.5v10',
    db: 'M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3zM4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3',
    chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    key: 'M15 3.5a5.5 5.5 0 1 1-5.2 7.3L3.5 17v3.5H7V18h2.5v-2.5H12l.7-.7M16.5 7.5h.01',
    layers: 'M12 3 21 7.5 12 12 3 7.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
    chart: 'M4 20V11M10 20V5M16 20v-7M21 20H3',
    bell: 'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2 2 0 0 0 4 0',
    pin: 'M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    spark: 'M12 3l2 6.5L20.5 12 14 14.5 12 21l-2-6.5L3.5 12 10 9.5z',
    user: 'M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
    store: 'M3.5 9 5 4h14l1.5 5M4.5 9v11h15V9M3.5 9h17M9.5 20v-5.5h5V20',
    shield: 'M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6z',
    bolt: 'M13 2.5 4.5 14H11l-1 7.5 8.5-11.5H12z',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    receipt: 'M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9 7.5h6M9 11h6M9 14.5h4',
    flask: 'M9 3h6M10 3v6L4.3 18.6A1.6 1.6 0 0 0 5.7 21h12.6a1.6 1.6 0 0 0 1.4-2.4L14 9V3M7 15h10',
    git: 'M6 3.5v11M6 14.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9.5c0 5.5-12 2.5-12 5',
    doc: 'M6.5 2.5H14l4.5 4.5v14.5h-12zM14 2.5V7h4.5M9 12h6M9 15.5h6',
    slides: 'M3 4h18v12.5H3zM12 16.5V20M8 20.5h8M7.5 12.5l3-3 2.5 2.5 3.5-3.5',
    image: 'M3 4.5h18v15H3zM3 15.5l5-5 5 5 3-3 5 5M15.5 9h.01',
    eye: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    download: 'M12 3.5v11.5M7 10.5l5 5 5-5M4 20.5h16',
    expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    close: 'M6 6l12 12M18 6 6 18',
    external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6'
  };
  const svgIcon = (k, cls) => `<svg class="${cls || 'dx-i'}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

  function mount(view, p) {
    const es = !!window.AURORA_ES, L = (a, b) => es ? a : b;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const R = () => reduce.matches;
    const cleanups = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); cleanups.push(() => el.removeEventListener(ev, fn, o)); };
    const code = s => `<code>${esc(s)}</code>`;
    const num = n => n.toLocaleString(es ? 'es-CO' : 'en-US');
    const pct = (v, d) => v.toLocaleString(es ? 'es-CO' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + (es ? ' %' : '%');

    /* DiNNo colour identity for the whole case view (ambient, toc, cards). */
    document.documentElement.classList.add('dx-on');
    cleanups.push(() => document.documentElement.classList.remove('dx-on'));

    /* ---------------- hero ---------------- */
    const hero = view.querySelector('.cs-vis');
    if (hero) {
      hero.className = 'cs-vis dx-hero';
      hero.innerHTML = `<img src="${BASE}clips/05-realtime.webp" width="1280" height="720" alt="${L('Panel web del restaurante y app del comensal de DiNNo mostrando una reserva en tiempo real', 'DiNNo restaurant dashboard and diner app showing a reservation in real time')}" fetchpriority="high" decoding="async"><div class="dx-hero-mark"><span class="dx-live" aria-hidden="true"></span><div><div class="dx-logo">Di<b>NNo</b></div><small>${L('DILE NO A LA ESPERA', 'SAY NO TO WAITING')}</small></div></div>`;
    }

    /* ---------------- chapter nav ---------------- */
    const chapters = [
      ['problem', L('Contexto', 'Context')], ['walk', L('Producto', 'Product')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['outcome', L('Calidad', 'Quality')], ['docs', L('Documentación', 'Documents')]
    ];
    const toc = view.querySelector('.case-toc');
    if (toc) {
      toc.classList.add('dx-toc');
      toc.querySelector('.case-nav-tabs').innerHTML = chapters.map(([id, t], i) => `<button type="button" data-dx-chapter="${id}" aria-current="${i === 0}">${t}</button>`).join('');
    }
    view.querySelectorAll('.case-chapter').forEach(s => s.remove());

    /* ======================================================= */
    /* 01 · CONTEXT                                             */
    /* ======================================================= */
    function problemHTML() {
      const tries = [
        [L('Restaurante cerca de la oficina', 'Restaurant near the office'), L('Lleno', 'Full')],
        [L('Restaurante de la esquina', 'Restaurant on the corner'), L('Lleno', 'Full')],
        [L('A dos cuadras', 'Two blocks away'), L('20 min de espera', '20 min wait')]
      ];
      return `<section class="dx-chapter" id="case-problem" aria-labelledby="dx-h-problem">
 <div class="dx-kicker dx-reveal">01 · ${L('El problema', 'The problem')}</div>
 <div class="dx-problem">
  <div>
   <h2 id="dx-h-problem" class="dx-reveal">${L('Mesas disponibles en tiempo real, justo cuando se necesitan.', 'Real-time table availability, right when it matters.')}</h2>
   <p class="dx-lead dx-reveal">${L('En las zonas de mayor afluencia de Bogotá, encontrar mesa a la hora del almuerzo implica recorrer varios restaurantes sin saber cuál tiene disponibilidad. Al mismo tiempo, los restaurantes con mesas libres no tienen un canal inmediato para comunicarlo. Las plataformas de reservas están pensadas para planificar con anticipación; DiNNo se enfoca en el momento presente.', 'In Bogotá’s busiest districts, finding a table at lunchtime means walking from one restaurant to the next without knowing which one has room. Meanwhile, restaurants with free tables have no immediate way to say so. Booking platforms are built for planning ahead; DiNNo focuses on the present moment.')}</p>
   <p class="dx-quote dx-reveal">${L('DiNNo muestra qué restaurantes tienen mesa <em>ahora</em> y la reserva hasta por 15 minutos mientras el comensal llega.', 'DiNNo shows which restaurants have a table <em>now</em> and holds it for up to 15 minutes while the diner gets there.')}</p>
  </div>
  <div class="dx-clock dx-glass dx-reveal" aria-label="${L('Escenario de uso', 'Usage scenario')}">
   <div class="dx-clock-time">12:35<small>p. m.</small></div>
   <div class="dx-tries">${tries.map(([w, r]) => `<div class="dx-try"><b>${w}</b><span>${r}</span></div>`).join('')}
    <div class="dx-try is-ok"><b>DiNNo · ${L('Mesa 09, 4 personas', 'Table 09, party of 4')}</b><span>${L('Reservada · 15:00', 'Held · 15:00')}</span></div></div>
   <p>${L('Escenario de uso planteado en la investigación del equipo: menos de una hora para almorzar.', 'Usage scenario from the team’s research: less than an hour for lunch.')}</p>
  </div>
 </div>
 <div class="dx-star dx-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto desarrollado en 2026 por un equipo de <strong>cinco integrantes</strong>: app móvil para comensales, plataforma web para restaurantes y administración, API y despliegue en la nube.', 'A 2026 project built by a team of <strong>five</strong>: a mobile app for diners, a web platform for restaurants and administrators, an API and cloud deployment.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Como responsable de <strong>arquitectura y backend</strong>, garantizar que cada mesa se asigne una sola vez, con disponibilidad en tiempo real y cobro únicamente cuando el comensal llega.', 'As the <strong>architecture and backend</strong> lead, make sure every table is assigned only once, with real-time availability and charging only when the diner arrives.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Monolito modular en <strong>NestJS</strong>, transacciones en PostgreSQL con <strong>SKIP LOCKED</strong>, eventos publicados después del commit hacia Socket.IO y despliegue continuo en Azure.', 'A <strong>NestJS</strong> modular monolith, PostgreSQL transactions with <strong>SKIP LOCKED</strong>, events published after commit to Socket.IO and continuous deployment on Azure.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('Un producto funcional de extremo a extremo, respaldado por <strong>3.554 pruebas automatizadas</strong> y con un piloto planificado en la zona de la Calle 72.', 'An end-to-end working product backed by <strong>3,554 automated tests</strong>, with a pilot planned for Bogotá’s Calle 72 district.')}</p></div>
 </div>
 <div class="dx-actors">
  ${[['user', L('Comensal', 'Diner'), L('App móvil', 'Mobile app'), L('Encuentra restaurantes abiertos con mesa para su grupo, reserva en un toque y presenta un código QR al llegar.', 'Finds open restaurants with a table for the party, books in one tap and shows a QR code on arrival.')],
         ['store', L('Restaurante', 'Restaurant'), L('Plataforma web', 'Web platform'), L('Gestiona mesas, zonas y plano, recibe reservas en vivo, valida el check-in y analiza su demanda.', 'Manages tables, zones and floor plan, receives live bookings, validates check-ins and analyses demand.')],
         ['shield', L('Administrador de DiNNo', 'DiNNo administrator'), L('Plataforma web', 'Web platform'), L('Aprueba y supervisa restaurantes, consulta los indicadores de la plataforma y gestiona la facturación mensual.', 'Approves and oversees restaurants, follows platform indicators and manages monthly billing.')]]
        .map(([ic, t, k, d]) => `<div class="dx-actor dx-reveal"><span class="dx-actor-ic">${svgIcon(ic)}</span><span class="dx-chip is-dn"><i></i>${k}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
 </div>
 <div class="dx-constraints dx-reveal">
  ${[L('Zona horaria de Bogotá (UTC−5)', 'Bogotá time zone (UTC−5)'), L('Despliegue inicial con una réplica', 'Initial deployment with one replica'), L('Facturación mensual sin pasarela de pagos', 'Monthly billing without a payment gateway'), L('Autenticación con Firebase', 'Authentication with Firebase'), L('47 requisitos funcionales · 21 no funcionales · 23 casos de uso', '47 functional · 21 non-functional requirements · 23 use cases')].map(t => `<span class="dx-chip">${t}</span>`).join('')}
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 02 · PRODUCT WALKTHROUGH (real clips)                    */
    /* ======================================================= */
    const M = L('Comensal · móvil', 'Diner · mobile'), W = L('Restaurante · web', 'Restaurant · web'), A = L('Administración · web', 'Admin · web'), WM = L('Web y móvil', 'Web and mobile');
    const STEPS = [
      { id: '01-search', actor: M, t: L('Restaurantes con mesa disponible', 'Restaurants with tables available'),
        d: L('La app ubica al comensal y muestra los restaurantes abiertos con su estado en vivo: disponible, pocas mesas o sin mesas.', 'The app locates the diner and shows open restaurants with their live status: available, few tables or none.'),
        stack: ['React Native', 'Google Maps', 'NestJS'],
        u: [code('GET /v1/search/restaurants'), L('La disponibilidad se calcula con la hora de Bogotá, el horario del día y un umbral del 30 % para «pocas mesas».', 'Availability uses Bogotá time, today’s opening hours and a 30% threshold for “few tables”.'), L('Solo aparecen restaurantes aprobados y abiertos, ordenados por distancia.', 'Only approved, open restaurants appear, sorted by distance.')],
        spots: [[68, 35, L('Estado en el mapa', 'Status on the map'), L('Color, forma y texto: el estado nunca depende solo del color.', 'Colour, shape and text: status never relies on colour alone.')], [70, 85, L('Tarjeta del restaurante', 'Restaurant card'), L('Distancia y mesas libres calculadas en el backend.', 'Distance and free tables computed on the backend.')]] },
      { id: '02-filters', actor: M, t: L('Búsqueda por capacidad y preferencias', 'Search by party size and preferences'),
        d: L('El comensal indica el tamaño del grupo y el tipo de cocina. Solo se muestran restaurantes con una mesa activa adecuada para el grupo.', 'The diner sets party size and cuisine. Only restaurants with an active table that fits the party are shown.'),
        stack: ['NestJS', 'PostgreSQL'],
        u: [code('partySize · category · radiusKm'), L('Parámetros validados con DTO en el borde de la API.', 'Parameters validated with DTOs at the API boundary.'), L('Capacidad por mesa entre 1 y 20, garantizada con una restricción CHECK.', 'Table capacity between 1 and 20, enforced by a CHECK constraint.')],
        spots: [[70, 50, L('Categorías', 'Categories'), L('Filtro por tipo de cocina.', 'Filter by cuisine.')], [66, 66, L('Tamaño del grupo', 'Party size'), L('Determina qué mesas son candidatas.', 'Determines which tables are candidates.')]] },
      { id: '03-detail', actor: M, t: L('Información para decidir', 'Everything needed to decide'),
        d: L('Antes de reservar, el comensal consulta el estado actual, el horario del día y las mesas disponibles según su capacidad.', 'Before booking, the diner sees the current status, today’s hours and the tables available by capacity.'),
        stack: ['NestJS', 'PostgreSQL'],
        u: [code('GET /v1/restaurants/:id/public'), L('Vista pública sin datos internos del restaurante.', 'A public view without internal restaurant data.'), L('Horario semanal por día, con opción de atención 24 horas.', 'Weekly hours per day, with a 24-hour option.')],
        spots: [[64, 33, L('Estado actual', 'Current status'), L('Calculado con la misma regla de la búsqueda.', 'Computed with the same rule as search.')], [70, 60, L('Horario', 'Hours'), L('En hora de Bogotá, independiente del reloj del teléfono.', 'In Bogotá time, independent of the phone clock.')], [75, 92, L('Reservar', 'Book'), L('Inicia la transacción de asignación de mesa.', 'Starts the table-assignment transaction.')]] },
      { id: '04-reserve', actor: M, t: L('Reserva temporal en un solo paso', 'A temporary hold in one step'),
        d: L('El sistema asigna la mesa más pequeña adecuada para el grupo, la reserva hasta por 15 minutos y genera un código de confirmación. Si dos personas solicitan la última mesa al mismo tiempo, solo una la obtiene.', 'The system assigns the smallest suitable table, holds it for up to 15 minutes and issues a confirmation code. If two people request the last table at the same time, only one gets it.'),
        stack: ['NestJS', 'PostgreSQL', 'SKIP LOCKED'],
        u: [code('POST /v1/reservations'), L('Transacción con SELECT … FOR UPDATE SKIP LOCKED y revalidación bajo bloqueo.', 'A transaction with SELECT … FOR UPDATE SKIP LOCKED and re-validation under the lock.'), L('Índices únicos parciales: una reserva activa por mesa, por comensal y por código.', 'Partial unique indexes: one active booking per table, per diner and per code.'), L('La fecha de expiración en PostgreSQL es la referencia del temporizador.', 'The expiry timestamp in PostgreSQL drives the countdown.')],
        spots: [[70, 38, L('Cuenta regresiva', 'Countdown'), L('Sincronizada con la hora del servidor.', 'Synced with server time.')], [70, 57, L('Código de confirmación', 'Confirmation code'), L('Seis caracteres de un alfabeto sin símbolos ambiguos.', 'Six characters from an alphabet without ambiguous symbols.')]] },
      { id: '05-realtime', actor: WM, dual: [L('Móvil: crea la reserva', 'Mobile: creates the booking'), 'COMMIT → Socket.IO', L('Web: actualiza el panel', 'Web: updates the dashboard')], t: L('Sincronización en tiempo real', 'Real-time synchronisation'),
        d: L('Sin recargar la página, el panel del restaurante registra la nueva reserva, muestra un aviso y marca la mesa como reservada, mientras el teléfono mantiene la cuenta regresiva.', 'Without reloading, the restaurant dashboard registers the new booking, shows a notice and marks the table as reserved, while the phone keeps the countdown.'),
        stack: ['Socket.IO', 'EventEmitter2', 'TanStack Query'],
        u: [L('Eventos publicados solo después del commit: ', 'Events published only after commit: ') + code('reservation.created') + ' · ' + code('availability.changed'), L('Salas asignadas por el servidor: ', 'Server-assigned rooms: ') + code('restaurant:{id}') + ' · ' + code('diner:{id}'), L('Si la conexión se pierde, los clientes consultan periódicamente como respaldo.', 'If the connection drops, clients fall back to periodic polling.')],
        spots: [[20, 38, L('Indicadores', 'Indicators'), L('Se actualizan con el evento, sin recargar.', 'Updated from the event, without reloading.')], [42, 25, L('Aviso', 'Notice'), 'reservation.created'], [87, 36, L('App móvil', 'Mobile app'), L('La misma reserva desde la vista del comensal.', 'The same booking from the diner’s view.')]] },
      { id: '06-qr', actor: M, t: L('Código QR de confirmación', 'QR confirmation code'),
        d: L('Al llegar, el comensal presenta el código QR o el código alfanumérico de su reserva activa.', 'On arrival, the diner shows the QR code or the alphanumeric code of the active booking.'),
        stack: ['React Native', 'NestJS'],
        u: [code('GET /v1/reservations/active'), L('El QR contiene el mismo código de seis caracteres: se puede escanear o digitar.', 'The QR holds the same six-character code: scan it or type it.')],
        spots: [[70, 50, 'QR', L('Se lee con la cámara del panel web o con un lector.', 'Read with the web dashboard camera or a scanner.')]] },
      { id: '07-checkin', actor: WM, dual: [L('Web: valida el código', 'Web: validates the code'), 'COMMIT → Socket.IO', L('Móvil: reserva completada', 'Mobile: booking completed')], t: L('Validación del check-in', 'Check-in validation'),
        d: L('El restaurante valida el código: la reserva se completa, la mesa pasa a ocupada y se registra el cobro de ese check-in.', 'The restaurant validates the code: the booking is completed, the table becomes occupied and the check-in fee is recorded.'),
        stack: ['NestJS', 'PostgreSQL', 'Socket.IO'],
        u: [code('POST /v1/restaurants/me/check-ins'), L('Idempotente: un índice único por reserva impide registrar dos cobros.', 'Idempotent: a unique index per booking prevents a second charge.'), L('La tarifa queda guardada en el registro: personas × COP 1.500.', 'The fee is stored on the record: party size × COP 1,500.')],
        spots: [[37, 40, L('Validar código', 'Validate code'), L('Lector, cámara o teclado.', 'Scanner, camera or keyboard.')], [87, 22, L('Estado en el móvil', 'Status on mobile'), 'reservation.checked_in']] },
      { id: '08-floor', actor: W, t: L('Gestión del plano de mesas', 'Floor plan management'),
        d: L('Plano por zonas con el estado de cada mesa. Los cambios manuales y los generados por reservas quedan registrados en una bitácora.', 'A floor plan by zone with each table’s status. Manual changes and booking-driven ones are recorded in a log.'),
        stack: ['React', 'NestJS', 'PostgreSQL'],
        u: [code('PATCH /v1/tables/:id/status') + ' · ' + code('PUT /v1/tables/plan'), L('La bitácora registra el estado anterior, el nuevo y el origen del cambio.', 'The log records the previous status, the new one and the source of the change.'), L('Estados: disponible, reservada y ocupada; las mesas inactivas no se ofrecen.', 'Statuses: available, reserved and occupied; inactive tables are never offered.')],
        spots: [[40, 75, L('Plano', 'Floor plan'), L('Posición, forma y zona de cada mesa.', 'Position, shape and zone of each table.')]] },
      { id: '09-summary', actor: W, t: L('Reportes de ocupación', 'Occupancy reports'),
        d: L('Ingresos por check-in del mes, calendario diario, mapa de calor por día y hora y comparación con el periodo anterior.', 'Monthly check-in revenue, a daily calendar, a day-by-hour heatmap and a comparison with the previous period.'),
        stack: ['React', 'NestJS'],
        u: [code('GET /v1/restaurants/me/summary'), L('Agregados por fecha, día y hora en la zona horaria de Bogotá.', 'Aggregates by date, weekday and hour in Bogotá time.'), L('Estado de cuenta mensual del restaurante.', 'The restaurant’s monthly statement.')],
        spots: [[30, 60, L('Mapa de calor', 'Heatmap'), L('Check-ins por día de la semana y hora.', 'Check-ins by weekday and hour.')]] },
      { id: '10-ai', actor: W, t: L('Recomendaciones con inteligencia artificial', 'AI-powered recommendations'),
        d: L('Un informe semanal compara los últimos siete días con la semana anterior y sugiere acciones. Las cifras provienen del backend; el modelo solo redacta.', 'A weekly report compares the last seven days with the previous week and suggests actions. Figures come from the backend; the model only writes the text.'),
        stack: ['Claude API', 'Redis'],
        u: [code('GET /v1/restaurants/me/insights'), L('Salida validada y plantillas de respaldo si la respuesta no cumple las reglas.', 'Validated output and fallback templates when the response breaks the rules.'), L('Solo datos agregados, sin información personal; caché de una hora.', 'Aggregates only, no personal data; one-hour cache.')],
        spots: [] },
      { id: '11-admin', actor: A, t: L('Administración y facturación', 'Administration and billing'),
        d: L('El panel de DiNNo permite aprobar, suspender y reactivar restaurantes, consultar los indicadores de la plataforma y registrar el pago de la facturación mensual.', 'The DiNNo panel approves, suspends and reactivates restaurants, shows platform indicators and records monthly billing payments.'),
        stack: ['React', 'NestJS', 'PostgreSQL'],
        u: [code('GET /v1/admin/overview') + ' · ' + code('/admin/platform/metrics'), code('POST /v1/admin/billing/:restaurantId/:month/mark-paid'), L('Un cierre mensual por restaurante, con monto y check-ins congelados.', 'One monthly close per restaurant, with frozen amount and check-ins.')],
        spots: [] }
    ];

    function walkHTML() {
      return `<section class="dx-chapter" id="case-walk" aria-labelledby="dx-h-walk">
 <div class="dx-kicker dx-reveal">02 · ${L('Recorrido del producto', 'Product walkthrough')}</div>
 <h2 id="dx-h-walk" class="dx-reveal">${L('De la búsqueda al check-in.', 'From search to check-in.')}</h2>
 <p class="dx-lead dx-reveal">${L('Cada paso reproduce un fragmento real de la demostración. Los puntos interactivos destacan detalles de la interfaz y cada paso indica qué parte del sistema lo hace posible.', 'Each step plays a real fragment of the demo. Interactive points highlight interface details, and each step shows which part of the system makes it possible.')}</p>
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
   <div class="dx-tags">${s.stack.map(t => `<span>${t}</span>`).join('')}</div>
   <details class="dx-more"><summary>${L('Detalle técnico', 'Technical detail')}</summary><ul>${s.u.map(x => `<li><span>${x}</span></li>`).join('')}</ul></details>
  </div></li>`).join('')}</ol>
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 03 · FULL DEMO                                           */
    /* ======================================================= */
    const CHAPTERS = [[0, L('Apertura', 'Opening')], [5.6, L('Búsqueda', 'Search')], [15, L('Filtros', 'Filters')], [21.8, L('Detalle', 'Details')], [28.8, L('Reserva', 'Booking')], [36.8, L('Tiempo real', 'Real time')], [45.8, 'QR'], [50.8, 'Check-in'], [58.8, L('Plano de mesas', 'Floor plan')], [64.8, L('Reportes', 'Reports')], [71.8, L('Informe con IA', 'AI report')], [78.8, L('Administración', 'Administration')], [84, L('Cierre', 'Closing')]];
    const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    function demoHTML() {
      return `<section class="dx-chapter" id="case-demo" aria-labelledby="dx-h-demo">
 <div class="dx-kicker dx-reveal">03 · Demo</div>
 <h2 id="dx-h-demo" class="dx-reveal">${L('DiNNo en acción.', 'DiNNo in action.')}</h2>
 <p class="dx-lead dx-reveal">${L('El video completo de la demostración. Usa los capítulos para ir directamente a cada funcionalidad.', 'The complete product demo. Use the chapters to jump straight to each feature.')}</p>
 <div class="dx-demo dx-glass dx-wide dx-reveal">
  <div class="dx-demo-player"><video controls playsinline preload="none" poster="${BASE}dinno-demo-poster.webp" aria-label="${L('Video de demostración de DiNNo, 90 segundos, sin audio', 'DiNNo demo video, 90 seconds, no audio')}"><source src="${BASE}dinno-demo.mp4" type="video/mp4"></video></div>
  <div class="dx-demo-ch" role="list"><small>${L('Capítulos', 'Chapters')}</small>${CHAPTERS.map(([t, n], i) => `<button type="button" role="listitem" data-t="${t}" aria-current="${i === 0}"><span>${mmss(t)}</span>${n}</button>`).join('')}</div>
 </div>
 <p class="dx-demo-note dx-wide">${L('Video sin audio grabado en el entorno de demostración · 1280 × 720 · 4,5 MB', 'Silent video recorded in the demo environment · 1280 × 720 · 4.5 MB')}</p>
</section>`;
    }

    /* ======================================================= */
    /* 04 · ARCHITECTURE                                        */
    /* ======================================================= */
    const DIAGRAMS = buildDiagrams();
    function archHTML() {
      return `<section class="dx-chapter" id="case-architecture" aria-labelledby="dx-h-arch">
 <div class="dx-kicker dx-reveal">04 · ${L('Arquitectura', 'Architecture')}</div>
 <h2 id="dx-h-arch" class="dx-reveal">${L('Arquitectura del sistema.', 'System architecture.')}</h2>
 <p class="dx-lead dx-reveal">${L('Diagramas reconstruidos a partir de la documentación original del proyecto. Selecciona un componente para conocer su responsabilidad y resaltar sus conexiones, o reproduce un flujo completo.', 'Diagrams rebuilt from the project’s original documentation. Select a component to see its responsibility and highlight its connections, or play a complete flow.')}</p>
 <div class="dx-arch dx-glass dx-wide dx-reveal">
  <div class="dx-arch-head"><div class="dx-tabs" role="tablist" aria-label="${L('Vistas de arquitectura', 'Architecture views')}">${DIAGRAMS.map((d, i) => `<button type="button" role="tab" id="dx-tab-${d.id}" aria-controls="dx-arch-svg" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-diagram="${i}">${d.name}</button>`).join('')}</div>
   <div class="dx-arch-tools"></div></div>
  <div class="dx-arch-body">
   <div class="dx-svgbox" id="dx-arch-svg" role="tabpanel"><div class="dx-svgmount"></div><div class="dx-svgfoot" data-hint="${L('Desliza para recorrer el diagrama →', 'Swipe to explore the diagram →')}"><div class="dx-legend"></div>
    <div class="dx-zoom"><button type="button" data-zoom="in" aria-label="${L('Acercar', 'Zoom in')}">+</button><button type="button" data-zoom="out" aria-label="${L('Alejar', 'Zoom out')}">−</button><button type="button" data-zoom="reset" aria-label="${L('Restablecer vista', 'Reset view')}">⟲</button><button type="button" data-zoom="full" aria-pressed="false" aria-label="${L('Pantalla completa', 'Full screen')}">${svgIcon('expand')}</button></div></div></div>
   <aside class="dx-panel" aria-live="polite"></aside>
  </div>
  <p class="dx-scope"></p>
 </div>
</section>`;
    }

    function buildDiagrams() {
      const info = (h, p, li) => ({ h, p, li: li || [] });
      const H = (y, x1, x2) => [[x1, y], [x2, y]];
      const V = (x, y1, y2) => [[x, y1], [x, y2]];

      /* ---- C4 context (faithful to DiNNo_Diagrama_Contexto_C4) ---- */
      const PX = 20, PW = 230, PH = 106, SX = 540, SW = 250, EX = 1050, EW = 230, ROWS = [62, 228, 394];
      const mid = y => y + PH / 2;
      const ctx = {
        id: 'ctx', name: L('Contexto C4', 'C4 context'), vb: [0, 0, 1300, 540],
        intro: info(L('Diagrama de contexto', 'Context diagram'), L('Quién usa DiNNo y con qué servicios externos se comunica. Selecciona una persona, el sistema o un servicio para ver su papel.', 'Who uses DiNNo and which external services it talks to. Select a person, the system or a service to see its role.')),
        legend: [['person', L('Persona', 'Person')], ['focus', L('Sistema en foco', 'System in focus')], ['extsys', L('Sistema externo', 'External system')], ['line', L('Relación [protocolo]', 'Relationship [protocol]')]],
        note: () => L('Nivel 1 del modelo C4, reconstruido a partir del diagrama original del proyecto.', 'C4 level 1, rebuilt from the project’s original diagram.'),
        nodes: [
          { id: 'diner', x: PX, y: ROWS[0], w: PW, h: PH, c: 'person', head: 1, center: 1, t: L('Comensal', 'Diner'), s: [L('[Persona]', '[Person]')], d: [L('Reserva una mesa por unos', 'Holds a table for a few'), L('minutos desde la app móvil', 'minutes from the mobile app')],
            i: info(L('Comensal', 'Diner'), L('Busca restaurantes con disponibilidad inmediata, crea una reserva temporal, la cancela si es necesario y presenta su código al llegar. Solo puede tener una reserva activa.', 'Searches for restaurants with immediate availability, creates a temporary hold, cancels it if needed and shows the code on arrival. Only one active booking at a time.')) },
          { id: 'staff', x: PX, y: ROWS[1], w: PW, h: PH, c: 'person', head: 1, center: 1, t: L('Personal del restaurante', 'Restaurant staff'), s: [L('[Persona]', '[Person]')], d: [L('Maneja mesas y valida el', 'Manages tables and validates'), L('check-in en la web', 'check-ins on the web')],
            i: info(L('Personal del restaurante', 'Restaurant staff'), L('Gestiona mesas, zonas y plano, valida check-ins y consulta reportes e informes con IA. Su acceso depende del estado de aprobación del restaurante.', 'Manages tables, zones and floor plan, validates check-ins and reads reports and AI insights. Access depends on the restaurant’s approval status.')) },
          { id: 'admin', x: PX, y: ROWS[2], w: PW, h: PH, c: 'person', head: 1, center: 1, t: L('Administrador de DiNNo', 'DiNNo administrator'), s: [L('[Persona]', '[Person]')], d: [L('Aprueba restaurantes y', 'Approves restaurants and'), L('gestiona el cobro', 'manages billing')],
            i: info(L('Administrador de DiNNo', 'DiNNo administrator'), L('Aprueba, rechaza, suspende y reactiva restaurantes, consulta los indicadores de la plataforma y registra el pago de la facturación mensual.', 'Approves, rejects, suspends and reactivates restaurants, follows platform indicators and records monthly billing payments.')) },
          { id: 'dinno', x: SX, y: ROWS[0], w: SW, h: ROWS[2] + PH - ROWS[0], c: 'focus', center: 1, big: 1, t: 'DiNNo', s: [L('[Sistema de software]', '[Software system]')], d: [L('Muestra dónde hay mesa ahora y', 'Shows where there is a table now'), L('la asegura 10–15 min mientras', 'and holds it for 10–15 min while'), L('la persona llega. Valida el', 'the person arrives. Validates the'), L('check-in y cobra por persona.', 'check-in and charges per person.')],
            i: info('DiNNo', L('Sistema de microreservas compuesto por una app móvil, una plataforma web, una API NestJS y almacenamiento en PostgreSQL y Redis.', 'A micro-reservation system made of a mobile app, a web platform, a NestJS API and storage in PostgreSQL and Redis.'), [L('App móvil: Expo y React Native', 'Mobile app: Expo and React Native'), L('Plataforma web: React 19 y Vite', 'Web platform: React 19 and Vite'), L('API: NestJS 12 en Node.js 24, REST y Socket.IO', 'API: NestJS 12 on Node.js 24, REST and Socket.IO'), L('Datos: PostgreSQL 17 y Redis', 'Data: PostgreSQL 17 and Redis')]) },
          { id: 'firebase', x: EX, y: ROWS[0], w: EW, h: PH, c: 'extsys', center: 1, t: L('Firebase Auth y FCM', 'Firebase Auth and FCM'), s: [L('[Sistema de software externo]', '[External software system]')], d: [L('Inicio de sesión con correo', 'Email or Google sign-in'), L('o Google y notificaciones push', 'and push notifications')],
            i: info('Firebase', L('Firebase Authentication emite la identidad y la API verifica el token en cada solicitud; DiNNo nunca recibe contraseñas. Firebase Cloud Messaging entrega las notificaciones de la reserva.', 'Firebase Authentication issues the identity and the API verifies the token on every request; DiNNo never receives passwords. Firebase Cloud Messaging delivers booking notifications.')) },
          { id: 'maps', x: EX, y: ROWS[1], w: EW, h: PH, c: 'extsys', center: 1, t: L('Google Maps y Geocoding', 'Google Maps and Geocoding'), s: [L('[Sistema de software externo]', '[External software system]')], d: [L('Mapa de la app y ubicación', 'App map and location of the'), L('de la dirección del restaurante', 'restaurant’s address')],
            i: info('Google Maps Platform', L('El mapa de la app muestra los restaurantes cercanos; Geocoding convierte la dirección del restaurante en coordenadas, limitadas a Bogotá.', 'The app map shows nearby restaurants; Geocoding turns the restaurant address into coordinates, limited to Bogotá.')) },
          { id: 'ai', x: EX, y: ROWS[2], w: EW, h: PH, c: 'extsys', center: 1, t: L('Modelo de IA (Claude)', 'AI model (Claude)'), s: [L('[Sistema de software externo]', '[External software system]')], d: [L('Redacta las recomendaciones', 'Writes the recommendations'), L('del informe del restaurante', 'in the restaurant report')],
            i: info(L('Modelo de IA (Claude)', 'AI model (Claude)'), L('Recibe métricas agregadas, sin datos personales, y redacta el informe semanal. El backend valida la respuesta y usa plantillas si no cumple las reglas.', 'Receives aggregated metrics, without personal data, and writes the weekly report. The backend validates the response and falls back to templates if it breaks the rules.')) }
        ],
        edges: [
          { a: 'diner', b: 'dinno', p: H(mid(ROWS[0]), PX + PW, SX), l: [L('Busca mesas, reserva', 'Finds tables, books'), L('y hace check-in', 'and checks in')], pr: '[HTTPS / WebSocket]' },
          { a: 'staff', b: 'dinno', p: H(mid(ROWS[1]), PX + PW, SX), l: [L('Gestiona mesas, valida', 'Manages tables, validates'), L('check-ins y ve reportes', 'check-ins and reads reports')], pr: '[HTTPS / WebSocket]' },
          { a: 'admin', b: 'dinno', p: H(mid(ROWS[2]), PX + PW, SX), l: [L('Aprueba restaurantes', 'Approves restaurants'), L('y gestiona el cobro', 'and manages billing')], pr: '[HTTPS]' },
          { a: 'dinno', b: 'firebase', p: H(mid(ROWS[0]), SX + SW, EX), l: [L('Autentica usuarios y envía', 'Authenticates users and sends'), L('notificaciones push', 'push notifications')], pr: '[HTTPS]' },
          { a: 'dinno', b: 'maps', p: H(mid(ROWS[1]), SX + SW, EX), l: [L('Obtiene la ubicación', 'Gets the location'), L('de la dirección', 'of the address')], pr: '[HTTPS]' },
          { a: 'dinno', b: 'ai', p: H(mid(ROWS[2]), SX + SW, EX), l: [L('Envía métricas agregadas', 'Sends aggregated metrics'), L('y recibe recomendaciones', 'and receives recommendations')], pr: '[HTTPS]' }
        ],
        flows: [{ n: L('Reserva y notificación', 'Booking and notification'), path: ['diner', 'dinno', 'firebase'] }, { n: L('Informe con IA', 'AI report'), path: ['staff', 'dinno', 'ai'] }]
      };

      /* ---- Azure (faithful to DiNNo_Diagrama_Arquitectura_Azure) ---- */
      const MODS = [
        ['identity', 'Identity & Access', '#1D5661', L('Verificación del token de Firebase, usuario actual y guardas de rol y estado de aprobación. Es la base de todos los módulos.', 'Firebase token verification, current user, and role and approval-status guards. The foundation for every module.')],
        ['ops', 'Restaurant Operations', '#2B8F62', L('Ciclo de vida del restaurante, mesas, zonas, plano, bitácora, aprobación y geocodificación.', 'Restaurant lifecycle, tables, zones, floor plan, log, approval and geocoding.')],
        ['resv', 'Reservations & Check-in', '#F46935', L('Asignación de mesa con SKIP LOCKED, cancelación, expiración automática, check-in idempotente, facturación y reportes.', 'Table assignment with SKIP LOCKED, cancellation, automatic expiry, idempotent check-in, billing and reports.')],
        ['search', 'Search & Availability', '#C8453A', L('Regla de disponibilidad, búsqueda geográfica, vista pública del restaurante y gateway Socket.IO.', 'Availability rule, geographic search, public restaurant view and the Socket.IO gateway.')],
        ['notif', 'Notifications', '#4E66C9', L('Registro de dispositivos y notificaciones push a partir de los eventos de la reserva.', 'Device registration and push notifications driven by booking events.')],
        ['insights', L('Insights (IA)', 'Insights (AI)'), '#B7801F', L('Métricas semanales, comparación entre periodos y redacción validada del informe con IA.', 'Weekly metrics, period comparison and validated AI report writing.')]
      ];
      const SVC = [
        ['pg', 'db', 'PostgreSQL Flexible', { ref: [L('Primario + standby', 'Primary + standby'), L('alta disponibilidad', 'high availability')], dep: ['B1ms · PostgreSQL 17', L('sin standby', 'no standby')] }, 1,
          { ref: info('PostgreSQL Flexible Server', L('Fuente de verdad de reservas, mesas, check-ins y facturación. En la referencia, un primario con réplica en espera para conmutación por error.', 'Source of truth for bookings, tables, check-ins and billing. In the reference, a primary with a standby for failover.')), dep: info('PostgreSQL Flexible Server', L('Instancia Burstable B1ms con PostgreSQL 17 y 32 GB, sin réplica en espera.', 'A Burstable B1ms instance with PostgreSQL 17 and 32 GB, without a standby.')) }],
        ['redis', 'chip', 'Managed Redis', { ref: ['Pub/Sub WebSocket', L('entre réplicas', 'across replicas')], dep: ['Balanced B0', L('límites y caché', 'limits and cache')] }, 1,
          { ref: info('Azure Managed Redis', L('Además de límites de solicitudes y caché, distribuye los eventos de Socket.IO entre réplicas mediante el adapter de Redis, ya disponible en el código.', 'Besides rate limits and cache, it distributes Socket.IO events across replicas through the Redis adapter, already available in the code.')), dep: info('Azure Managed Redis', L('Límites de solicitudes y caché del informe con IA. Si no responde en 250 ms, la API aplica un límite en memoria.', 'Rate limits and AI report cache. If it does not answer within 250 ms, the API applies an in-memory limit.')) }],
        ['kv', 'key', 'Azure Key Vault', [L('Secretos del', 'Backend'), 'backend'], 0, info('Azure Key Vault', L('El contenedor lee sus secretos con identidad administrada: no hay claves en el repositorio.', 'The container reads its secrets with a managed identity: no keys in the repository.'))],
        ['acr', 'layers', 'Container Registry', [L('Imágenes', 'Backend'), L('del backend', 'images')], 0, info('Azure Container Registry', L('Cada integración en develop publica una imagen etiquetada con el SHA del commit.', 'Every merge to develop publishes an image tagged with the commit SHA.'))],
        ['logs', 'chart', 'Log Analytics', [L('Logs, métricas', 'Logs, metrics'), L('y alertas', 'and alerts')], 0, info('Log Analytics', L('Centraliza los registros y métricas del contenedor.', 'Centralises the container’s logs and metrics.'))]
      ];
      const CA = { x: 410, y: 72, w: 720, h: 292 }, MW = 220, MX = [428, 658, 888], SVY = 452, SVW = 136, SVC_X = [480, 625, 770, 915, 1060];
      const az = {
        id: 'azure', name: 'Azure', vb: [0, 0, 1400, 650],
        modes: [['ref', L('Arquitectura de referencia', 'Reference architecture')], ['dep', L('Despliegue actual', 'Current deployment')]],
        intro: info(L('Infraestructura en Azure', 'Azure infrastructure'), L('Arquitectura de referencia del proyecto, con escalado horizontal. Cambia a «Despliegue actual» para ver la configuración con la que opera hoy.', 'The project’s reference architecture, with horizontal scaling. Switch to “Current deployment” to see the configuration running today.')),
        legend: [['line', L('Comunicación', 'Communication')], ['both', L('Lectura y escritura', 'Read and write')], ['ext', L('Servicios externos', 'External services')]],
        note: m => m === 'ref' ? L('Arquitectura de referencia para escalar horizontalmente, reconstruida a partir del diagrama original. El despliegue actual opera con una réplica.', 'Reference architecture for horizontal scaling, rebuilt from the original diagram. The current deployment runs a single replica.') : L('Despliegue actual: una réplica de 0,5 vCPU y 1 GiB, PostgreSQL B1ms sin standby y Redis Balanced B0. Es la infraestructura que respalda la demostración.', 'Current deployment: one 0.5 vCPU / 1 GiB replica, PostgreSQL B1ms without standby and Redis Balanced B0. This is the infrastructure behind the demo.'),
        groups: [[210, 20, 940, 610, { ref: L('MICROSOFT AZURE · REGIÓN', 'MICROSOFT AZURE · REGION'), dep: 'MICROSOFT AZURE · rg-dinno' }, 'cloud'], [1172, 48, 212, 352, L('SERVICIOS EXTERNOS', 'EXTERNAL SERVICES'), 'ext']],
        nodes: [
          { id: 'app', x: 20, y: 80, w: 160, h: 126, c: 'client', center: 1, ic: 'phone', t: L('App móvil', 'Mobile app'), d: [L('Comensal', 'Diner'), 'Android / iOS', 'React Native'], i: info(L('App móvil', 'Mobile app'), L('Expo y React Native con TanStack Query. Consume la API por HTTPS y recibe eventos por WebSocket seguro.', 'Expo and React Native with TanStack Query. Calls the API over HTTPS and receives events over secure WebSocket.')) },
          { id: 'web', x: 20, y: 252, w: 160, h: 146, c: 'client', center: 1, ic: 'grid', t: L('Plataforma web', 'Web platform'), d: [L('Restaurante', 'Restaurant'), L('y administrador', 'and administrator'), 'React + Vite'], i: info(L('Plataforma web', 'Web platform'), L('Una sola aplicación React con vistas por rol para restaurantes y administración.', 'A single React application with role-based views for restaurants and administration.')) },
          { id: 'swa', x: 240, y: 270, w: 130, h: 110, c: 'svc', center: 1, ic: 'code', t: ['Azure Static', 'Web Apps'], d: [L('Plataforma web', 'Web platform')], i: info('Azure Static Web Apps', L('Aloja la plataforma web y se despliega desde main con GitHub Actions y OIDC.', 'Hosts the web platform; deployed from main with GitHub Actions and OIDC.')) },
          { id: 'ca', x: CA.x, y: CA.y, w: CA.w, h: CA.h, c: 'cont', cont: 1, ic: 'box', t: 'Azure Container Apps', s: L('DiNNo Backend · monolito modular (NestJS)', 'DiNNo Backend · modular monolith (NestJS)'),
            i: { ref: info('Azure Container Apps', L('Varias réplicas con escalado automático. El adapter de Redis entrega los eventos de Socket.IO a los clientes conectados en cualquier réplica.', 'Several autoscaled replicas. The Redis adapter delivers Socket.IO events to clients connected to any replica.'), [L('Seis módulos de dominio con dependencias en una sola dirección', 'Six domain modules with one-way dependencies'), L('Eventos entre módulos con EventEmitter2, publicados después del commit', 'Inter-module events with EventEmitter2, published after commit')]), dep: info('Azure Container Apps', L('Una réplica de 0,5 vCPU y 1 GiB. Con una sola réplica, todos los clientes reciben los eventos del mismo proceso.', 'One 0.5 vCPU / 1 GiB replica. With a single replica, every client receives events from the same process.'), [L('La imagen se actualiza en cada integración en develop', 'The image is updated on every merge to develop'), L('El pipeline verifica que /v1/health responda con el commit desplegado', 'The pipeline checks that /v1/health answers with the deployed commit')]) } },
          ...MODS.map(([id, t, col, d], k) => ({ id, x: MX[k % 3], y: 128 + Math.floor(k / 3) * 50, w: MW, h: 40, c: 'mod', tint: col, center: 1, t, i: info(t, d) })),
          { id: 'bus', x: 428, y: 230, w: 680, h: 34, c: 'bar', center: 1, t: L('EventEmitter2 · eventos entre módulos', 'EventEmitter2 · events between modules'), i: info('EventEmitter2', L('Los eventos de dominio se acumulan durante la transacción y se emiten solo si confirma. Un ROLLBACK no anuncia nada.', 'Domain events are buffered during the transaction and emitted only if it commits. A ROLLBACK announces nothing.')) },
          { id: 'replicas', x: 428, y: 274, w: 680, h: 74, c: 'bar', center: 1, t: { ref: L('Escalado automático · varias réplicas', 'Autoscaling · multiple replicas'), dep: L('Despliegue actual · una réplica', 'Current deployment · one replica') }, pills: { ref: [L('Réplica 1', 'Replica 1'), L('Réplica 2', 'Replica 2'), '…', L('Réplica N', 'Replica N')], dep: [L('Réplica única · 0,5 vCPU · 1 GiB', 'Single replica · 0.5 vCPU · 1 GiB')] },
            i: { ref: info(L('Réplicas', 'Replicas'), L('El escalado horizontal requiere compartir los eventos en tiempo real entre réplicas; por eso Redis actúa como bus de Pub/Sub.', 'Horizontal scaling requires sharing real-time events across replicas, which is why Redis acts as a Pub/Sub bus.')), dep: info(L('Réplica única', 'Single replica'), L('El piloto opera con una réplica, una restricción documentada en los requisitos por el manejo de conexiones en tiempo real.', 'The pilot runs one replica, a constraint documented in the requirements because of real-time connection handling.')) } },
          ...SVC.map(([id, ic, t, d, , inf], k) => ({ id, x: SVC_X[k] - SVW / 2, y: SVY, w: SVW, h: 128, c: 'svc', center: 1, ic, icBig: 1, t, d, i: inf })),
          { id: 'firebase', x: 1190, y: 68, w: 176, h: 88, c: 'extsys', center: 1, ic: 'bell', t: 'Firebase', d: ['Auth y FCM'], i: info('Firebase', L('Autenticación de usuarios y notificaciones push.', 'User authentication and push notifications.')) },
          { id: 'maps', x: 1190, y: 180, w: 176, h: 88, c: 'extsys', center: 1, ic: 'pin', t: 'Google Maps', d: [L('y Geocoding', 'and Geocoding')], i: info('Google Maps Platform', L('Mapa en la app y geocodificación de direcciones.', 'In-app map and address geocoding.')) },
          { id: 'llm', x: 1190, y: 292, w: 176, h: 88, c: 'extsys', center: 1, ic: 'spark', t: L('Modelo de IA', 'AI model'), d: ['Claude API'], i: info('Claude API', L('Redacta el informe semanal a partir de métricas agregadas.', 'Writes the weekly report from aggregated metrics.')) }
        ],
        edges: [
          { a: 'app', b: 'ca', p: H(143, 180, CA.x), l: ['HTTPS (REST)', '+ WebSocket'], lp: [295, 118] },
          { a: 'web', b: 'swa', p: H(325, 180, 240), l: ['HTTPS'], lp: [210, 314] },
          { a: 'swa', b: 'ca', p: H(325, 370, CA.x), l: ['API'], lp: [390, 314] },
          ...SVC.map(([id, , , , both], k) => ({ a: 'ca', b: id, p: V(SVC_X[k], CA.y + CA.h, SVY), both: !!both })),
          { a: 'ca', b: 'firebase', p: H(112, CA.x + CA.w, 1190), l: ['HTTPS'], lp: [1160, 102] },
          { a: 'ca', b: 'maps', p: H(224, CA.x + CA.w, 1190), l: ['HTTPS'], lp: [1160, 214] },
          { a: 'ca', b: 'llm', p: H(336, CA.x + CA.w, 1190), l: ['HTTPS'], lp: [1160, 326] }
        ],
        flows: [{ n: L('Solicitud del comensal', 'Diner request'), path: ['app', 'ca', 'pg', 'ca', 'redis', 'ca', 'app'] }, { n: L('Reserva y notificación', 'Booking and push'), path: ['app', 'ca', 'pg', 'ca', 'firebase'] }, { n: L('Plataforma web', 'Web platform'), path: ['web', 'swa', 'ca', 'pg'] }]
      };

      /* ---- Data model (faithful to DiNNo_modelo-entidad-relacion) ---- */
      const T = (id, x, y, rows, inf) => ({ id, x, y, w: 260, h: 38 + rows.length * 18, c: 'tbl', t: id, rows, i: inf });
      const ry = (y, j) => y + 30 + 18 * j + 9;
      const erd = {
        id: 'erd', name: L('Modelo de datos', 'Data model'), vb: [0, 0, 1140, 975], erd: true,
        intro: info(L('Modelo entidad-relación', 'Entity-relationship model'), L('Diez entidades con sus claves y cardinalidades. Selecciona una tabla para ver sus relaciones y las restricciones que PostgreSQL hace cumplir.', 'Ten entities with their keys and cardinalities. Select a table to see its relationships and the constraints PostgreSQL enforces.')),
        legend: [['pk', L('Clave primaria', 'Primary key')], ['fk', L('Clave foránea', 'Foreign key')], ['rel', L('Relación y cardinalidad', 'Relationship and cardinality')]],
        note: () => L('Reconstrucción del modelo entidad-relación original del proyecto.', 'Rebuilt from the project’s original entity-relationship model.'),
        nodes: [
          T('push_devices', 95, 30, [['pk', 'id (PK)'], ['fk', 'user_id (FK)'], ['', 'token (UQ)'], ['', 'platform']], info('push_devices', L('Tokens de notificación por dispositivo.', 'Notification tokens per device.'), ['UQ_push_devices_token', 'CHK_push_devices_platform (android, ios)'])),
          T('users', 435, 30, [['pk', 'id (PK)'], ['', 'email (UQ)'], ['', 'firebase_uid (UQ)'], ['', 'display_name'], ['', 'role'], ['fk', 'restaurant_id (FK)']], info('users', L('Una cuenta por persona, con un rol y, para el personal, el restaurante al que pertenece.', 'One account per person, with a role and, for staff, the restaurant they belong to.'), ['UQ_users_email', 'UQ_users_firebase_uid', 'CHK_users_role', 'CHK_users_email_normalized'])),
          T('billing_periods', 775, 30, [['pk', 'id (PK)'], ['fk', 'restaurant_id (FK)'], ['', L('period_month (UQ con restaurante)', 'period_month (UQ per restaurant)')], ['', 'status'], ['', 'amount_cop_snapshot'], ['', 'check_ins_snapshot'], ['fk', 'marked_paid_at, marked_paid_by (FK)']], info('billing_periods', L('Cierre mensual con monto y check-ins congelados; el administrador registra el pago.', 'Monthly close with frozen amount and check-ins; the administrator records the payment.'), ['UQ_billing_periods_restaurant_id_period_month', 'CHK_billing_periods_status (pending, paid)'])),
          T('restaurant_schedules', 95, 250, [['pk', 'id (PK)'], ['fk', 'restaurant_id (FK)'], ['', 'day_of_week'], ['', 'is_open_24h, opens_at, closes_at']], info('restaurant_schedules', L('Horario por día de la semana.', 'Opening hours per weekday.'), ['UQ_restaurant_schedules_restaurant_id_day_of_week', 'CHK_restaurant_schedules_day_of_week (1–7)'])),
          T('restaurants', 435, 250, [['pk', 'id (PK)'], ['', 'name, category, address'], ['', 'latitude, longitude'], ['', 'is_open'], ['', 'approval_status'], ['fk', 'reviewed_by, suspended_by (FK)'], ['', 'contact_phone']], info('restaurants', L('Solo los restaurantes aprobados son visibles para los comensales. Suspender exige motivo, fecha y responsable.', 'Only approved restaurants are visible to diners. Suspending requires a reason, date and actor.'), ['CHK_restaurants_approval_status', 'CHK_restaurants_latitude / longitude', L('suspended ⇒ reason, suspended_at, suspended_by', 'suspended ⇒ reason, suspended_at, suspended_by')])),
          T('table_logs', 95, 495, [['pk', 'id (PK)'], ['fk', 'table_id (FK)'], ['fk', 'user_id (FK)'], ['', 'previous_status, new_status'], ['', 'source, changed_at']], info('table_logs', L('Bitácora de cada cambio de estado de mesa y su origen.', 'Log of every table status change and its source.'), ['IDX_table_logs_table_id_changed_at'])),
          T('tables', 435, 495, [['pk', 'id (PK)'], ['fk', 'restaurant_id (FK)'], ['fk', 'area_id (FK)'], ['', 'identifier, capacity'], ['', 'status, is_active'], ['', 'plan_x, plan_y, plan_shape']], info('tables', L('Estado y posición en el plano, validados con restricciones CHECK.', 'Status and floor-plan position, validated by CHECK constraints.'), ['UQ_tables_restaurant_id_identifier', 'CHK_tables_capacity (1–20)', 'CHK_tables_status', 'CHK_tables_plan_x / plan_y / plan_shape'])),
          T('table_areas', 775, 495, [['pk', 'id (PK)'], ['fk', 'restaurant_id (FK)'], ['', 'name']], info('table_areas', L('Zonas del restaurante. Si se elimina una zona, sus mesas quedan sin zona asignada.', 'Restaurant zones. If a zone is deleted, its tables keep no zone.'), ['UQ_table_areas_restaurant_id_name', 'ON DELETE SET NULL'])),
          T('reservations', 435, 735, [['pk', 'id (PK)'], ['', 'code, status, party_size'], ['fk', 'diner_id (FK)'], ['fk', 'restaurant_id (FK)'], ['fk', 'table_id (FK)'], ['', 'expires_at, cancelled_at'], ['', 'expired_at, checked_in_at'], ['', 'no_show']], info('reservations', L('Estados: activa, cancelada, vencida o completada, sin retroceso. Los índices parciales impiden dos reservas activas sobre la misma mesa o del mismo comensal.', 'States: active, cancelled, expired or completed, never backwards. Partial indexes prevent two active bookings for the same table or diner.'), ['UQ_reservations_active_table (WHERE active)', 'UQ_reservations_active_diner (WHERE active)', 'UQ_reservations_active_code (WHERE active)', 'IDX_reservations_restaurant_status_expires_at'])),
          T('check_ins', 775, 735, [['pk', 'id (PK)'], ['fk', 'reservation_id (FK, UQ)'], ['fk', 'restaurant_id (FK)'], ['', 'checked_in_at'], ['', 'fee_cop']], info('check_ins', L('Un check-in por reserva, por lo que el cobro no se duplica. La tarifa queda congelada en el registro.', 'One check-in per booking, so a charge is never duplicated. The fee is frozen on the record.'), ['UQ_check_ins_reservation_id', 'CHK_check_ins_fee_cop (≥ 0)']))
        ],
        edges: [
          { a: 'push_devices', b: 'users', p: H(ry(30, 1), 355, 435), ca: 'N', cb: '1' },
          { a: 'users', b: 'billing_periods', p: H(ry(30, 2), 695, 775), ca: '1', cb: 'N' },
          { a: 'users', b: 'restaurants', p: V(520, 30 + 146, 250), ca: 'N', cb: '0..1' },
          { a: 'restaurants', b: 'billing_periods', p: [[695, ry(250, 0)], [860, ry(250, 0)], [860, 30 + 164]], ca: '1', cb: 'N' },
          { a: 'restaurants', b: 'reservations', p: [[695, ry(250, 2)], [1110, ry(250, 2)], [1110, 955], [620, 955], [620, 735 + 182]], ca: '1', cb: 'N' },
          { a: 'restaurants', b: 'check_ins', p: [[695, ry(250, 4)], [1070, ry(250, 4)], [1070, 820], [1035, 820]], ca: '1', cb: 'N' },
          { a: 'restaurants', b: 'table_areas', p: [[695, ry(250, 6)], [735, ry(250, 6)], [735, 525], [775, 525]], ca: '1', cb: 'N' },
          { a: 'restaurant_schedules', b: 'restaurants', p: H(ry(250, 1), 355, 435), ca: 'N', cb: '1' },
          { a: 'restaurants', b: 'tables', p: V(520, 250 + 164, 495), ca: '1', cb: 'N' },
          { a: 'tables', b: 'table_areas', p: H(561, 695, 775), ca: 'N', cb: '1' },
          { a: 'table_logs', b: 'tables', p: H(570, 355, 435), ca: 'N', cb: '1' },
          { a: 'tables', b: 'reservations', p: V(520, 495 + 146, 735), ca: '1', cb: 'N' },
          { a: 'reservations', b: 'check_ins', p: H(800, 695, 775), ca: '1', cb: '0..1' },
          { a: 'users', b: 'reservations', p: [[435, ry(30, 5)], [45, ry(30, 5)], [45, 880], [435, 880]], ca: '1', cb: 'N' },
          { a: 'users', b: 'table_logs', p: [[435, ry(30, 5)], [45, ry(30, 5)], [45, 530], [95, 530]], cb: 'N', dot: [45, 530] }
        ],
        flows: [{ n: L('Ciclo de una reserva', 'Lifecycle of a booking'), path: ['users', 'reservations', 'tables', 'table_logs', 'tables', 'reservations', 'check_ins', 'restaurants', 'billing_periods'] }]
      };

      /* ---- backend modules ---- */
      const mod = (id, x, y, t, s, subs, inf) => ({ id, x, y, w: 300, h: 120, c: 'core', k: L('MÓDULO', 'MODULE'), t, s, sub: subs, i: inf });
      const be = {
        id: 'backend', name: L('Módulos del backend', 'Backend modules'), vb: [0, 0, 1000, 580], expand: true,
        intro: info(L('Monolito modular', 'Modular monolith'), L('Las flechas continuas son dependencias, siempre en una sola dirección y sin ciclos; todos los módulos usan las guardas de identity-access. Las discontinuas son eventos publicados después del commit.', 'Solid arrows are dependencies, always one-way and acyclic; every module uses the identity-access guards. Dashed arrows are events published after commit.')),
        legend: [['line', L('Dependencia', 'Dependency')], ['ev', L('Evento de dominio', 'Domain event')]],
        note: () => L('Vista del código del backend: seis módulos de dominio y el canal de eventos posteriores al commit.', 'View of the backend code: six domain modules and the after-commit event channel.'),
        nodes: [
          mod('insights', 20, 30, 'insights', L('informe semanal con IA', 'weekly AI report'), ['metrics · period · cache', 'narrative · reliability'], info('insights', L('Lee las métricas de reservas y check-ins, compara la semana con la anterior y valida la redacción del modelo antes de mostrarla.', 'Reads booking and check-in metrics, compares the week with the previous one and validates the model’s text before showing it.'))),
          mod('resv', 350, 30, 'reservations-checkin', L('reservas, check-in y facturación', 'bookings, check-in and billing'), ['reservations · expiry scheduler', 'check-ins · billing · reports'], info('reservations-checkin', L('El núcleo transaccional: asignación con SKIP LOCKED, cancelación condicional, expiración, check-in idempotente, facturación y reportes.', 'The transactional core: SKIP LOCKED assignment, conditional cancellation, expiry, idempotent check-in, billing and reports.'))),
          mod('notif', 680, 30, 'notifications', L('dispositivos y push', 'devices and push'), ['devices · push (FCM)', 'reservation listeners'], info('notifications', L('Registra los dispositivos y escucha los eventos de reserva para enviar notificaciones push.', 'Registers devices and listens to booking events to send push notifications.'))),
          mod('search', 20, 230, 'search-availability', L('búsqueda y tiempo real', 'search and real time'), ['search · availability · location', 'public-restaurant · realtime gateway'], info('search-availability', L('Regla de disponibilidad, búsqueda geográfica, vista pública y gateway Socket.IO con salas asignadas por el servidor.', 'Availability rule, geographic search, public view and a Socket.IO gateway with server-assigned rooms.'))),
          mod('ops', 350, 230, 'restaurant-operations', L('restaurantes, mesas y plano', 'restaurants, tables and plan'), ['restaurants · tables · table-areas', 'table-logs · review · geocoding'], info('restaurant-operations', L('Ciclo de vida del restaurante, mesas, zonas, plano, bitácora, aprobación y geocodificación.', 'Restaurant lifecycle, tables, zones, floor plan, log, approval and geocoding.'))),
          { id: 'bus', x: 680, y: 230, w: 300, h: 120, c: 'ghost', k: L('EVENTOS', 'EVENTS'), t: 'AfterCommitEvents', s: L('EventEmitter2 · después del COMMIT', 'EventEmitter2 · after COMMIT'), sub: ['reservation.created · cancelled', 'expired · checked_in'], i: info(L('Eventos después del commit', 'After-commit events'), L('Los eventos se acumulan durante la transacción y se emiten solo si confirma. Un ROLLBACK no anuncia nada.', 'Events are buffered during the transaction and emitted only if it commits. A ROLLBACK announces nothing.')) },
          mod('id', 350, 440, 'identity-access', L('usuarios, roles y aprobación', 'users, roles and approval'), ['auth (Firebase) · current-user · roles', 'approval · users · diners'], info('identity-access', L('Base de todos los módulos: verificación del token de Firebase, usuario actual y guardas de rol y estado.', 'The foundation for every module: Firebase token verification, current user, and role and status guards.')))
        ],
        edges: [
          { a: 'insights', b: 'resv', p: H(90, 320, 350) },
          { a: 'resv', b: 'search', p: [[400, 150], [400, 190], [170, 190], [170, 230]], l: [L('reglas de disponibilidad', 'availability rules')], lp: [285, 182] },
          { a: 'resv', b: 'ops', p: V(500, 150, 230), l: [L('mesas', 'tables')], lp: [508, 195, 'start'] },
          { a: 'search', b: 'ops', p: H(290, 320, 350) },
          { a: 'ops', b: 'id', p: V(500, 350, 440), l: [L('guardas', 'guards')], lp: [508, 386, 'start'] },
          { a: 'resv', b: 'bus', p: [[600, 150], [600, 190], [790, 190], [790, 230]], ev: 1, l: ['reservation.*'], lp: [695, 182] },
          { a: 'bus', b: 'notif', p: V(900, 230, 150), ev: 1, l: ['push'], lp: [908, 195, 'start'] },
          { a: 'bus', b: 'search', p: [[830, 350], [830, 405], [120, 405], [120, 350]], ev: 1, l: [L('gateway → salas', 'gateway → rooms')], lp: [300, 397] }
        ],
        flows: [{ n: L('Reserva → tiempo real', 'Booking → real time'), path: ['resv', 'bus', 'search'] }, { n: L('Reserva → push', 'Booking → push'), path: ['resv', 'bus', 'notif'] }]
      };

      /* ---- real-time sequence ---- */
      const rt = {
        id: 'rt', name: L('Tiempo real', 'Real time'), vb: [0, 0, 1000, 600], seq: true,
        lanes: [['app', L('App comensal', 'Diner app')], ['api', 'API'], ['pg', 'PostgreSQL'], ['bus', L('Eventos', 'Events')], ['gw', 'Gateway'], ['web', L('Web restaurante', 'Restaurant web')]],
        modes: [['book', L('Reservar', 'Book')], ['checkin', 'Check-in'], ['expire', L('Expiración', 'Expiry')]],
        intro: info(L('REST y WebSocket', 'REST and WebSocket'), L('Elige un escenario y reprodúcelo. Ningún evento sale antes del COMMIT y cada cliente recibe solo los mensajes de sus salas.', 'Pick a scenario and play it. No event leaves before COMMIT and each client only receives messages for its rooms.')),
        legend: [['line', 'REST / SQL'], ['ev', L('Evento', 'Event')]],
        note: () => L('Secuencias tomadas de la implementación del backend.', 'Sequences taken from the backend implementation.'),
        seqs: {
          book: [['app', 'api', 'POST /v1/reservations', L('Token de Firebase, tamaño del grupo y restaurante. Límite de solicitudes por usuario.', 'Firebase token, party size and restaurant. Per-user rate limit.')],
            ['api', 'pg', 'BEGIN · FOR UPDATE SKIP LOCKED', L('Ordena las mesas candidatas y bloquea una a la vez, sin esperar.', 'Ranks candidate tables and locks one at a time, without waiting.')],
            ['api', 'pg', L('INSERT reserva · mesa → reservada', 'INSERT booking · table → reserved'), L('También registra la bitácora de la mesa. Los índices únicos parciales actúan como respaldo.', 'Also writes the table log. Partial unique indexes act as a safety net.')],
            ['pg', 'api', 'COMMIT', L('Solo ahora pueden salir los eventos acumulados.', 'Only now can buffered events go out.')],
            ['api', 'app', '201 · code · expires_at', L('El cliente calcula la cuenta regresiva con la hora del servidor.', 'The client computes the countdown with server time.')],
            ['api', 'bus', 'reservation.created', L('AfterCommitEvents emite tras confirmar.', 'AfterCommitEvents emits after commit.'), 1],
            ['bus', 'gw', 'availability.changed', L('El gateway convierte los eventos de dominio en mensajes por sala.', 'The gateway turns domain events into room messages.'), 1],
            ['gw', 'web', 'restaurant:{id}', L('El panel registra la reserva y muestra el aviso.', 'The dashboard registers the booking and shows the notice.'), 1],
            ['gw', 'app', 'diners', L('Los demás comensales ven menos mesas disponibles.', 'Other diners see fewer available tables.'), 1]],
          checkin: [['web', 'api', 'POST /v1/restaurants/me/check-ins', L('Código por lector, cámara o teclado.', 'Code via scanner, camera or keyboard.')],
            ['api', 'pg', L('reserva → completada · mesa → ocupada', 'booking → completed · table → occupied'), L('Bloqueos en orden fijo: primero la reserva y luego la mesa.', 'Locks in a fixed order: booking first, then table.')],
            ['api', 'pg', 'INSERT check_in · fee_cop', L('El índice único por reserva hace idempotente el check-in.', 'The unique index per booking makes check-in idempotent.')],
            ['pg', 'api', 'COMMIT', ''],
            ['api', 'web', '201', L('La reserva sale de la lista de activas.', 'The booking leaves the active list.')],
            ['api', 'bus', 'reservation.checked_in', '', 1],
            ['bus', 'gw', L('a la sala del comensal', 'to the diner’s room'), '', 1],
            ['gw', 'app', 'diner:{id}', L('El teléfono muestra la reserva como completada.', 'The phone shows the booking as completed.'), 1]],
          expire: [['api', 'api', L('cada 15 s', 'every 15 s'), L('Un programador revisa las reservas vencidas; también lo hace al iniciar y al consultar.', 'A scheduler sweeps expired bookings; it also runs on startup and on read.')],
            ['api', 'pg', 'expires_at ≤ now() · SKIP LOCKED · LIMIT 100', L('Lotes de 100. Otra réplica tomaría filas distintas.', 'Batches of 100. Another replica would take different rows.')],
            ['api', 'pg', L('reserva → vencida · mesa → disponible', 'booking → expired · table → available'), ''],
            ['pg', 'api', 'COMMIT', ''],
            ['api', 'bus', 'reservation.expired', '', 1],
            ['bus', 'gw', 'availability.changed', '', 1],
            ['gw', 'web', 'restaurant:{id}', L('La mesa vuelve a estar disponible.', 'The table is available again.'), 1],
            ['gw', 'app', 'diner:{id} · diners', L('El comensal ve la expiración; los demás, una mesa libre.', 'The diner sees the expiry; others see a free table.'), 1]]
        }
      };

      /* ---- CI/CD ---- */
      const st = (id, x, y, k, t, s, inf, c) => ({ id, x, y, w: 112, h: 78, c: (c || '') + ' stage', k, t, s, i: inf });
      const xs = [25, 155, 285, 415, 545, 675, 805, 935];
      const ci = {
        id: 'cicd', name: 'CI/CD', vb: [0, 0, 1070, 620],
        intro: info(L('Integración y despliegue continuo', 'Continuous integration and delivery'), L('El backend y la web tienen pipelines propios que se autentican en Azure con OIDC, sin credenciales guardadas en GitHub.', 'The backend and web have their own pipelines that authenticate to Azure with OIDC, without credentials stored in GitHub.')),
        legend: [['line', L('Etapa', 'Stage')], ['ev', L('Verificación paralela', 'Parallel check')]],
        note: () => L('Flujos definidos en los workflows de GitHub Actions de cada repositorio. Las pruebas de la app móvil se ejecutan con Jest.', 'Flows defined in each repository’s GitHub Actions workflows. Mobile app tests run with Jest.'),
        groups: [[10, 20, 1050, 250, 'BACKEND · ci-cd.yml'], [10, 300, 1050, 160, 'WEB · web-ci-cd.yml'], [10, 490, 1050, 112, L('MÓVIL', 'MOBILE')]],
        nodes: [
          st('b-pr', xs[0], 55, 'PR', 'develop', 'pull request', info(L('Pull request a develop', 'Pull request to develop'), L('Todo cambio entra por pull request con revisión.', 'Every change goes through a reviewed pull request.'))),
          st('b-chk', xs[1], 55, 'CHECKS', 'lint · types', 'unit · e2e · build', info(L('Validaciones', 'Checks'), L('Lint, tipos, pruebas unitarias, e2e y build en cada pull request y en cada integración.', 'Lint, types, unit and e2e tests and build on every pull request and merge.')), 'core'),
          st('b-push', xs[2], 55, 'MERGE', 'push develop', '', info(L('Integración', 'Merge'), L('Una integración más reciente cancela un despliegue anterior en curso.', 'A newer merge cancels an older deployment in progress.'))),
          st('b-oidc', xs[3], 55, 'AUTH', 'OIDC', 'Azure', info('OIDC', L('La credencial federada solo confía en la rama develop de este repositorio.', 'The federated credential only trusts this repository’s develop branch.'))),
          st('b-img', xs[4], 55, 'BUILD', 'docker build', 'tag = SHA', info('Docker', L('La imagen se etiqueta con el SHA corto del commit.', 'The image is tagged with the commit’s short SHA.'))),
          st('b-acr', xs[5], 55, 'REGISTRY', 'ACR push', 'Container Registry', info('Azure Container Registry', L('Almacena las imágenes versionadas del backend.', 'Stores the versioned backend images.'))),
          st('b-ca', xs[6], 55, 'DEPLOY', 'Container Apps', L('nueva imagen', 'new image'), info('Container Apps', L('Solo cambian la imagen y la versión; secretos y escala se mantienen en Azure.', 'Only the image and version change; secrets and scale stay in Azure.'))),
          st('b-health', xs[7], 55, 'VERIFY', '/v1/health', '= commit', info(L('Verificación', 'Verification'), L('El pipeline espera hasta que /v1/health responde con el commit desplegado.', 'The pipeline waits until /v1/health answers with the deployed commit.')), 'core'),
          st('b-render', xs[2], 175, L('ESPEJO', 'MIRROR'), 'Render', L('verifica commit', 'checks commit'), info('Render', L('Un job paralelo comprueba que el entorno espejo sirva el mismo commit.', 'A parallel job checks that the mirror environment serves the same commit.')), 'ext'),
          st('w-pr', xs[0], 340, 'PR', 'develop · main', '', info('Pull request', L('Se validan los pull requests hacia develop y main.', 'Pull requests to develop and main are validated.'))),
          st('w-chk', xs[1], 340, 'CHECKS', 'lint · types', 'test', info(L('Validaciones', 'Checks'), L('Lint, tipos y pruebas.', 'Lint, types and tests.')), 'core'),
          st('w-main', xs[2], 340, 'MERGE', 'push main', '', info(L('Integración en main', 'Merge to main'), L('La integración de develop en main despliega la web.', 'Merging develop into main deploys the web.'))),
          st('w-url', xs[3], 340, 'GUARD', 'API URL', L('verificada', 'checked'), info(L('URL de la API', 'API URL'), L('El build falla si la URL de la API no está configurada.', 'The build fails if the API URL is not configured.'))),
          st('w-build', xs[4], 340, 'BUILD', 'vite build', '', info('Build', L('Genera la aplicación estática.', 'Builds the static application.'))),
          st('w-oidc', xs[5], 340, 'AUTH', 'OIDC', L('token SWA', 'SWA token'), info('OIDC', L('Obtiene el token de despliegue de Static Web Apps en el momento.', 'Fetches the Static Web Apps deployment token on the fly.'))),
          st('w-swa', xs[6], 340, 'DEPLOY', 'Static Web Apps', '', info('Azure Static Web Apps', L('Publica la plataforma web.', 'Publishes the web platform.'))),
          { id: 'm-jest', x: 25, y: 530, w: 470, h: 56, c: 'ghost', k: 'JEST', t: L('163 pruebas de la app móvil', '163 mobile app tests'), s: '', i: info(L('App móvil', 'Mobile app'), L('La app móvil valida su lógica con 163 pruebas en Jest.', 'The mobile app validates its logic with 163 Jest tests.')) }
        ],
        edges: [
          ...[['b-pr', 'b-chk'], ['b-chk', 'b-push'], ['b-push', 'b-oidc'], ['b-oidc', 'b-img'], ['b-img', 'b-acr'], ['b-acr', 'b-ca'], ['b-ca', 'b-health']].map(([a, b], k) => ({ a, b, p: H(94, xs[k] + 112, xs[k + 1]) })),
          { a: 'b-push', b: 'b-render', p: V(xs[2] + 56, 133, 175), ev: 1 },
          ...[['w-pr', 'w-chk'], ['w-chk', 'w-main'], ['w-main', 'w-url'], ['w-url', 'w-build'], ['w-build', 'w-oidc'], ['w-oidc', 'w-swa']].map(([a, b], k) => ({ a, b, p: H(379, xs[k] + 112, xs[k + 1]) }))
        ],
        flows: [{ n: 'Backend', path: ['b-pr', 'b-chk', 'b-push', 'b-oidc', 'b-img', 'b-acr', 'b-ca', 'b-health'] }, { n: 'Web', path: ['w-pr', 'w-chk', 'w-main', 'w-url', 'w-build', 'w-oidc', 'w-swa'] }]
      };
      return [ctx, az, erd, be, rt, ci];
    }

    /* ======================================================= */
    /* 05 · ENGINEERING                                         */
    /* ======================================================= */
    const CH = [
      { t: L('Monolito modular', 'Modular monolith'), who: 'mine',
        p: L('Un equipo de cinco personas, un semestre y reglas que atraviesan dominios: una reserva involucra mesas, disponibilidad y facturación.', 'A team of five, one semester and rules that cut across domains: a booking involves tables, availability and billing.'),
        d: L('Un servicio NestJS con seis módulos y dependencias en una sola dirección: reservations-checkin → search-availability → restaurant-operations → identity-access. Cada módulo expone una interfaz pública.', 'One NestJS service with six modules and one-way dependencies: reservations-checkin → search-availability → restaurant-operations → identity-access. Each module exposes a public interface.'),
        w: L('Una base de datos y una transacción por reserva, sin coordinación distribuida. Las fronteras entre dominios permiten separar servicios si el producto lo requiere.', 'One database and one transaction per booking, with no distributed coordination. Domain boundaries allow services to be split out if the product needs it.') },
      { t: L('Reservas concurrentes sobre una misma mesa', 'Concurrent bookings for the same table'), who: 'mine', sim: true,
        p: L('Dos comensales pueden solicitar la última mesa en el mismo instante. Leer y luego actualizar deja una ventana en la que ambos la ven disponible.', 'Two diners can request the last table at the same moment. Reading then updating leaves a window in which both see it available.'),
        d: L('Ordenar las mesas candidatas (la más pequeña adecuada para el grupo), bloquearlas una a una con FOR UPDATE SKIP LOCKED, revalidar bajo el bloqueo y respaldar la regla con índices únicos parciales.', 'Rank candidate tables (the smallest that fits the party), lock them one at a time with FOR UPDATE SKIP LOCKED, re-validate under the lock and back the rule with partial unique indexes.'),
        w: L('SKIP LOCKED evita esperas: si una mesa está bloqueada, se intenta la siguiente. Los índices son la última garantía: aun ante un error en el código, la base rechaza una segunda reserva activa.', 'SKIP LOCKED avoids waiting: if a table is locked, the next one is tried. The indexes are the final guarantee: even with a code defect, the database rejects a second active booking.'),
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
@Index(<span class="s">'UQ_reservations_active_table'</span>, [<span class="s">'tableId'</span>], { unique: <span class="k">true</span>, where: <span class="s">\`"status" = 'active'\`</span> })` },
      { t: L('Expiración automática de reservas', 'Automatic booking expiry'), who: 'mine',
        p: L('Una mesa reservada que nadie reclama no puede quedar bloqueada, y dos procesos no deben expirar la misma reserva.', 'A held table nobody claims cannot stay blocked, and two processes must not expire the same booking.'),
        d: L('Un barrido cada 15 segundos en lotes de 100 con SKIP LOCKED, otro al iniciar el servicio y una verificación adicional al consultar. La cancelación es un UPDATE condicional con RETURNING: si llega tarde, no modifica nada.', 'A sweep every 15 seconds in batches of 100 with SKIP LOCKED, another on startup and an extra check on read. Cancelling is a conditional UPDATE with RETURNING: if it arrives late, nothing changes.'),
        w: L('La fecha de expiración almacenada en PostgreSQL decide, no el reloj del cliente ni un temporizador en memoria. Los bloqueos siguen siempre el orden reserva → mesa para evitar interbloqueos.', 'The expiry timestamp stored in PostgreSQL decides, not the client clock or an in-memory timer. Locks always follow the booking → table order to avoid deadlocks.') },
      { t: L('Integridad en PostgreSQL', 'Integrity in PostgreSQL'), who: 'mine',
        p: L('Las reglas de negocio no pueden depender únicamente de que el código de la aplicación sea correcto.', 'Business rules cannot rely solely on application code being correct.'),
        d: L('Migraciones con restricciones CHECK (capacidad, estados, coordenadas, motivo de suspensión), índices únicos parciales sobre reservas activas, un check-in por reserva y un cierre de facturación por restaurante y mes.', 'Migrations with CHECK constraints (capacity, states, coordinates, suspension reason), partial unique indexes on active bookings, one check-in per booking and one billing close per restaurant and month.'),
        w: L('La base de datos documenta y hace cumplir el modelo. Las violaciones de unicidad se traducen en códigos de negocio claros (409) en lugar de errores genéricos.', 'The database documents and enforces the model. Uniqueness violations become clear business codes (409) instead of generic errors.') },
      { t: L('Comunicación en tiempo real', 'Real-time communication'), who: 'shared',
        p: L('El panel del restaurante y el mapa del comensal deben reflejar cada cambio sin recargar, sin anunciar operaciones que luego se revierten y sin exponer reservas ajenas.', 'The restaurant dashboard and the diner’s map must reflect every change without reloading, without announcing operations that are later rolled back, and without exposing other people’s bookings.'),
        d: L('Eventos emitidos solo después del COMMIT hacia un gateway Socket.IO con salas asignadas por el servidor, límite de conexiones por IP y consulta periódica como respaldo.', 'Events emitted only after COMMIT to a Socket.IO gateway with server-assigned rooms, a per-IP connection limit and periodic polling as a fallback.'),
        w: L('Ningún cliente elige su sala. Con el adapter de Redis, los eventos llegan a los clientes conectados a cualquier réplica.', 'No client chooses its room. With the Redis adapter, events reach clients connected to any replica.'),
        note: L('Diseñé el gateway y la publicación de eventos; el adapter de Redis y el límite de conexiones fueron aportes del equipo.', 'I designed the gateway and event publishing; the Redis adapter and connection limit were team contributions.') },
      { t: L('Redis y tolerancia a fallos', 'Redis and fault tolerance'), who: 'team',
        p: L('Limitar el abuso y reducir consultas costosas sin que una falla de Redis detenga la API.', 'Limit abuse and reduce costly queries without a Redis failure stopping the API.'),
        d: L('Límite de solicitudes atómico con un script Lua; si Redis no responde en 250 ms, se aplica un límite en memoria. El informe con IA se almacena en caché durante una hora.', 'Atomic rate limiting with a Lua script; if Redis does not answer within 250 ms, an in-memory limit applies. The AI report is cached for one hour.'),
        w: L('Una falla de Redis reduce la protección, pero no interrumpe las reservas.', 'A Redis failure reduces protection but does not interrupt bookings.') },
      { t: L('Autenticación y autorización', 'Authentication and authorisation'), who: 'shared',
        p: L('Tres tipos de cuenta y restaurantes pendientes, aprobados, rechazados o suspendidos, cada uno con permisos distintos.', 'Three account types and restaurants that are pending, approved, rejected or suspended, each with different permissions.'),
        d: L('Firebase Authentication emite el token, la API lo verifica en cada solicitud y una guarda de roles combina el rol con el estado de aprobación en cada ruta.', 'Firebase Authentication issues the token, the API verifies it on every request and a roles guard combines role and approval status on each route.'),
        w: L('Las contraseñas nunca pasan por DiNNo y los permisos se definen en un solo lugar del backend.', 'Passwords never pass through DiNNo and permissions are defined in a single place in the backend.'),
        note: L('Implementé el registro de comensales, la aprobación y la suspensión de restaurantes; la verificación con Firebase fue un aporte del equipo.', 'I implemented diner registration and restaurant approval and suspension; Firebase verification was a team contribution.') },
      { t: L('Check-in y facturación por comensal', 'Check-in and per-diner billing'), who: 'mine',
        p: L('DiNNo cobra solo cuando el comensal llega; un check-in duplicado significaría un cobro duplicado.', 'DiNNo charges only when the diner arrives; a duplicate check-in would mean a duplicate charge.'),
        d: L('Código de seis caracteres de un alfabeto sin símbolos ambiguos, check-in idempotente mediante un índice único y tarifa guardada en cada registro: personas × COP 1.500.', 'A six-character code from an alphabet without ambiguous symbols, idempotent check-in through a unique index and the fee stored on each record: party size × COP 1,500.'),
        w: L('Un cambio de tarifa no altera el historial. El cierre mensual congela el monto y los check-ins, y el administrador registra el pago.', 'A fee change never alters history. The monthly close freezes the amount and check-ins, and the administrator records the payment.') },
      { t: L('Recomendaciones con IA verificables', 'Verifiable AI recommendations'), who: 'team',
        p: L('Un modelo de lenguaje puede generar cifras incorrectas en un informe de negocio.', 'A language model can produce incorrect figures in a business report.'),
        d: L('El backend calcula los indicadores y el modelo redacta con marcadores {clave}. Se rechazan las respuestas con dígitos, porcentajes, claves desconocidas o más de 600 caracteres; en ese caso se usan plantillas.', 'The backend computes the indicators and the model writes with {key} placeholders. Responses with digits, percentages, unknown keys or over 600 characters are rejected, and templates are used instead.'),
        w: L('Cada cifra proviene de la base de datos. El modelo recibe solo datos agregados, nunca información personal.', 'Every figure comes from the database. The model only receives aggregated data, never personal information.'),
        note: L('Módulo desarrollado por Santiago Carmona.', 'Module developed by Santiago Carmona.') },
      { t: L('Infraestructura y despliegue continuo', 'Infrastructure and continuous delivery'), who: 'shared',
        p: L('Desplegar con frecuencia sin guardar contraseñas en GitHub y saber con certeza qué versión está en ejecución.', 'Deploy frequently without storing passwords in GitHub and know for certain which version is running.'),
        d: L('GitHub Actions con OIDC: cada pull request ejecuta lint, tipos, pruebas y build; cada integración en develop construye la imagen, la publica en Container Registry, actualiza Container Apps y espera a que /v1/health responda con ese commit.', 'GitHub Actions with OIDC: every pull request runs lint, types, tests and build; every merge to develop builds the image, publishes it to Container Registry, updates Container Apps and waits for /v1/health to answer with that commit.'),
        w: L('Sin credenciales de larga duración. Un despliegue se considera exitoso solo cuando el servicio responde con el commit esperado.', 'No long-lived credentials. A deployment only counts as successful when the service answers with the expected commit.'),
        note: L('Configuré el pipeline inicial y la verificación del commit desplegado; el despliegue en Azure con OIDC fue un aporte del equipo.', 'I set up the initial pipeline and the deployed-commit check; the Azure deployment with OIDC was a team contribution.') },
      { t: L('Estrategia de pruebas', 'Testing strategy'), who: 'shared',
        p: L('Las reglas que involucran tiempo, concurrencia y dinero no se pueden validar manualmente.', 'Rules involving time, concurrency and money cannot be validated by hand.'),
        d: L('Pruebas unitarias con Vitest para las reglas de negocio, pruebas e2e con Supertest para la API y 147 pruebas contra PostgreSQL real para bloqueos, índices y transacciones. La web y la app móvil tienen sus propias suites.', 'Vitest unit tests for business rules, Supertest e2e tests for the API and 147 tests against real PostgreSQL for locks, indexes and transactions. The web and mobile app have their own suites.'),
        w: L('Un mock no puede verificar SKIP LOCKED ni un índice parcial; una base de datos real sí.', 'A mock cannot verify SKIP LOCKED or a partial index; a real database can.'),
        note: L('Desarrollé las pruebas con PostgreSQL real del núcleo de reservas y las pruebas e2e de los eventos en tiempo real.', 'I wrote the real-PostgreSQL tests for the booking core and the e2e tests for real-time events.') }
    ];
    const whoLabel = { mine: L('Desarrollo propio', 'My implementation'), shared: L('Desarrollo conjunto', 'Joint development'), team: L('Desarrollo del equipo', 'Team development') };
    function challengesHTML() {
      return `<section class="dx-chapter" id="case-engineering" aria-labelledby="dx-h-eng">
 <div class="dx-kicker dx-reveal">05 · ${L('Ingeniería', 'Engineering')}</div>
 <h2 id="dx-h-eng" class="dx-reveal">${L('Decisiones y desafíos de ingeniería.', 'Engineering decisions and challenges.')}</h2>
 <p class="dx-lead dx-reveal">${L('Cada decisión responde a un problema concreto del producto y está respaldada por la implementación.', 'Each decision answers a concrete product problem and is backed by the implementation.')}</p>
 <div class="dx-ch dx-wide">
  <div class="dx-ch-list" role="tablist" aria-label="${L('Desafíos de ingeniería', 'Engineering challenges')}" aria-orientation="vertical">${CH.map((c, i) => `<button type="button" role="tab" id="dx-cht-${i}" aria-controls="dx-ch-detail" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}" data-ch="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${c.t}</button>`).join('')}</div>
  <div class="dx-ch-detail dx-glass" id="dx-ch-detail" role="tabpanel" tabindex="0"></div>
 </div>
</section>`;
    }
    function chDetail(i) {
      const c = CH[i];
      return `<span class="dx-chip ${c.who === 'mine' ? 'is-dn' : c.who === 'shared' ? 'is-pt' : ''}"><i></i>${whoLabel[c.who]}</span>
 <h3>${c.t}</h3>
 <div class="dx-pdw"><div><b>${L('Problema', 'Problem')}</b><p>${c.p}</p></div><div><b>${L('Decisión', 'Decision')}</b><p>${c.d}</p></div><div><b>${L('Justificación', 'Rationale')}</b><p>${c.w}</p></div></div>
 ${c.code ? `<pre class="dx-code" aria-label="${L('Fragmento de código', 'Code excerpt')}">${c.code}</pre>` : ''}
 ${c.sim ? simHTML() : ''}
 ${c.note ? `<p class="dx-who">${c.note}</p>` : ''}`;
    }

    /* ---------- concurrency simulator ---------- */
    const SIM = {
      last: { n: L('Última mesa disponible', 'Last available table'), rows: [['09', 4, 'available']], steps: [
        { a: 'POST /v1/reservations', b: 'POST /v1/reservations', log: L('Dos grupos de cuatro personas reservan en el mismo instante.', 'Two parties of four book at the same instant.') },
        { a: L('BEGIN · candidatas: [09]', 'BEGIN · candidates: [09]'), b: L('BEGIN · candidatas: [09]', 'BEGIN · candidates: [09]'), log: L('Ambas solicitudes ven la mesa 09 disponible: aquí ocurriría la condición de carrera.', 'Both requests see table 09 as available: this is where the race condition would occur.') },
        { a: 'FOR UPDATE SKIP LOCKED 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la fila de la mesa 09.', 'A locks table 09’s row.') },
        { b: L('SKIP LOCKED 09 → omitida', 'SKIP LOCKED 09 → skipped'), log: L('B no espera: la fila está bloqueada, la omite y no quedan candidatas.', 'B does not wait: the row is locked, it skips it and no candidates remain.') },
        { a: L('revalida · INSERT · mesa → reservada', 're-validate · INSERT · table → reserved'), rows: { '09': 'reserved' }, log: L('A revalida bajo el bloqueo y crea la reserva.', 'A re-validates under the lock and creates the booking.') },
        { a: 'COMMIT → 201', as: 'ok', lock: { '09': null }, b: 'ROLLBACK → 409', bs: 'no', log: L('A recibe su código. B recibe NO_TABLE_AVAILABLE de inmediato, sin quedar en espera.', 'A gets its code. B gets NO_TABLE_AVAILABLE immediately, without waiting.') }] },
      two: { n: L('Dos mesas disponibles', 'Two available tables'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: 'POST /v1/reservations', b: 'POST /v1/reservations', log: L('Dos grupos de cuatro; quedan la mesa 09 (4) y la 12 (6).', 'Two parties of four; tables 09 (4) and 12 (6) remain.') },
        { a: L('candidatas: [09, 12]', 'candidates: [09, 12]'), b: L('candidatas: [09, 12]', 'candidates: [09, 12]'), log: L('Las candidatas se ordenan: primero la mesa más pequeña adecuada para el grupo.', 'Candidates are ranked: smallest suitable table first.') },
        { a: 'SKIP LOCKED 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la 09.', 'A locks 09.') },
        { b: L('09 omitida · SKIP LOCKED 12 ✓', '09 skipped · SKIP LOCKED 12 ✓'), lock: { '12': 'B' }, log: L('B omite la 09 y bloquea la 12 sin esperar a A.', 'B skips 09 and locks 12 without waiting for A.') },
        { a: 'INSERT · COMMIT → 201', as: 'ok', b: 'INSERT · COMMIT → 201', bs: 'ok', rows: { '09': 'reserved', '12': 'reserved' }, lock: { '09': null, '12': null }, log: L('Ambas reservas se confirman en paralelo: bloquear una mesa a la vez evita que se bloqueen entre sí.', 'Both bookings commit in parallel: locking one table at a time keeps them from blocking each other.') }] },
      same: { n: L('Mismo comensal, dos solicitudes', 'Same diner, two requests'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: L('POST (solicitud 1)', 'POST (request 1)'), b: L('POST (solicitud 2)', 'POST (request 2)'), log: L('El mismo comensal envía dos solicitudes casi simultáneas.', 'The same diner sends two near-simultaneous requests.') },
        { a: L('sin reserva activa ✓', 'no active booking ✓'), b: L('sin reserva activa ✓', 'no active booking ✓'), log: L('La validación previa no lo detecta: ninguna se ha confirmado todavía.', 'The pre-check cannot catch it: neither has committed yet.') },
        { a: 'SKIP LOCKED 09 ✓', b: 'SKIP LOCKED 12 ✓', lock: { '09': 'A', '12': 'B' }, log: L('Cada solicitud bloquea una mesa distinta.', 'Each request locks a different table.') },
        { a: 'INSERT · COMMIT → 201', as: 'ok', rows: { '09': 'reserved' }, lock: { '09': null }, b: L('INSERT · espera el índice…', 'INSERT · waits on the index…'), bs: 'wait', log: L('La segunda inserción espera a que la primera se confirme.', 'The second insert waits for the first to commit.') },
        { b: 'UQ_reservations_active_diner → 409', bs: 'no', lock: { '12': null }, log: L('El índice único parcial la rechaza con ACTIVE_RESERVATION_EXISTS. La mesa 12 sigue disponible.', 'The partial unique index rejects it with ACTIVE_RESERVATION_EXISTS. Table 12 stays available.') }] },
      naive: { n: L('Comparación: sin SKIP LOCKED', 'Comparison: without SKIP LOCKED'), rows: [['09', 4, 'available'], ['12', 6, 'available']], steps: [
        { a: 'POST', b: 'POST', log: L('Escenario comparativo que ilustra el beneficio de SKIP LOCKED.', 'A comparison scenario that illustrates the benefit of SKIP LOCKED.') },
        { a: 'FOR UPDATE 09 ✓', lock: { '09': 'A' }, log: L('A bloquea la 09.', 'A locks 09.') },
        { b: L('FOR UPDATE 09 … en espera', 'FOR UPDATE 09 … waiting'), bs: 'wait', log: L('Sin SKIP LOCKED, B queda en espera detrás de A, aunque la mesa 12 esté libre.', 'Without SKIP LOCKED, B waits behind A even though table 12 is free.') },
        { a: 'COMMIT → 201', as: 'ok', rows: { '09': 'reserved' }, lock: { '09': null }, log: L('Solo cuando A confirma, B puede continuar…', 'Only when A commits can B continue…') },
        { b: L('09 ya reservada · reintenta 12 → 201', '09 already reserved · retries 12 → 201'), bs: 'ok', rows: { '12': 'reserved' }, log: L('…después de esperar. Con carga, estas esperas se acumulan.', '…after waiting. Under load, these waits add up.') }] }
    };
    function simHTML() {
      return `<div class="dx-sim" aria-label="${L('Simulador de concurrencia', 'Concurrency simulator')}">
  <div class="dx-sim-head"><label><span class="dx-chip is-dn"><i></i>${L('Simulador', 'Simulator')}</span> <select data-sim="scenario" aria-label="${L('Escenario', 'Scenario')}">${Object.entries(SIM).map(([k, s]) => `<option value="${k}">${s.n}</option>`).join('')}</select></label>
   <div class="dx-sim-ctrl"><button type="button" class="dx-btn" data-sim="play">▶ ${L('Reproducir', 'Play')}</button><button type="button" class="dx-btn" data-sim="step">${L('Paso', 'Step')} →</button><button type="button" class="dx-btn" data-sim="reset" aria-label="${L('Reiniciar', 'Reset')}">⟲</button></div></div>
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
      const stLabel = { ok: '201', no: '409', wait: L('en espera', 'waiting') };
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
    const AREAS = [
      ['layers', L('Diseño de arquitectura de software', 'Software architecture design'), L('Lideré la definición de la arquitectura del backend: un monolito modular en NestJS con seis dominios, dependencias en una sola dirección y eventos publicados después del commit.', 'I led the backend architecture: a NestJS modular monolith with six domains, one-way dependencies and events published after commit.'), ['NestJS', L('Monolito modular', 'Modular monolith')]],
      ['box', L('Desarrollo backend y lógica de negocio', 'Backend development and business logic'), L('Implementé el núcleo de reservas: asignación de mesa, cancelación, expiración automática, check-in y la publicación de los eventos de dominio.', 'I implemented the booking core: table assignment, cancellation, automatic expiry, check-in and domain event publishing.'), ['TypeScript', 'TypeORM']],
      ['db', L('Modelado de datos y consistencia transaccional', 'Data modelling and transactional consistency'), L('Diseñé el esquema en PostgreSQL con migraciones, restricciones e índices únicos parciales, y la estrategia de bloqueo con SKIP LOCKED que evita reservas duplicadas.', 'I designed the PostgreSQL schema with migrations, constraints and partial unique indexes, and the SKIP LOCKED locking strategy that prevents double bookings.'), ['PostgreSQL', 'SKIP LOCKED']],
      ['bolt', L('Disponibilidad y comunicación en tiempo real', 'Availability and real-time communication'), L('Desarrollé la regla de disponibilidad, la búsqueda geográfica con geocodificación y el gateway Socket.IO con salas asignadas por el servidor.', 'I built the availability rule, geographic search with geocoding and the Socket.IO gateway with server-assigned rooms.'), ['Socket.IO', 'Google Geocoding']],
      ['link', L('Integración entre aplicaciones', 'Application integration'), L('Documenté los contratos de la API de cada sprint para la web y la app móvil, e implementé en la plataforma web el panel de administración y el resumen del restaurante.', 'I documented each sprint’s API contracts for the web and mobile app, and built the admin panel and restaurant summary on the web platform.'), ['REST', 'React']],
      ['receipt', L('Funcionalidades administrativas y facturación', 'Administration and billing'), L('Construí la aprobación, suspensión y reactivación de restaurantes, el cobro por comensal con tarifa congelada en cada check-in y los reportes de la plataforma.', 'I built restaurant approval, suspension and reactivation, per-diner billing with the fee frozen on each check-in, and the platform reports.'), [L('Facturación', 'Billing'), L('Reportes', 'Reports')]],
      ['git', L('Calidad, documentación e integración continua', 'Quality, documentation and continuous integration'), L('Configuré el primer pipeline de CI y la verificación del commit desplegado, escribí las pruebas con PostgreSQL real del núcleo de reservas y la documentación técnica del backend.', 'I set up the first CI pipeline and the deployed-commit check, wrote the real-PostgreSQL tests for the booking core and the backend technical documentation.'), ['GitHub Actions', 'Vitest']]
    ];
    const TEAM = [['Santiago Carmona', L('Negocio y validación', 'Business and validation')], ['Juan Sebastián Ortega', L('Frontend y experiencia de usuario', 'Frontend and user experience')], ['Elizabeth Correa', L('Arquitectura y backend', 'Architecture and backend'), 1], ['Jacobo Díaz', L('Infraestructura y calidad', 'Infrastructure and quality')], ['Sergio Idárraga', L('Producto y estrategia', 'Product and strategy')]];
    function contributionHTML() {
      return `<section class="dx-chapter" id="case-contribution" aria-labelledby="dx-h-contrib">
 <div class="dx-kicker dx-reveal">06 · ${L('Contribución', 'Contribution')}</div>
 <div class="dx-contrib-head">
  <div><h2 id="dx-h-contrib" class="dx-reveal">${L('Mi contribución al desarrollo.', 'My contribution.')}</h2>
   <p class="dx-lead dx-reveal">${L('Fui responsable de la arquitectura y el backend de DiNNo, y participé en la integración con la plataforma web y la app móvil.', 'I was responsible for DiNNo’s architecture and backend, and took part in the integration with the web platform and mobile app.')}</p></div>
  <div class="dx-role dx-glass dx-reveal"><small>${L('Rol', 'Role')}</small><b>${L('Arquitectura y backend', 'Architecture and backend')}</b><span>NestJS · PostgreSQL · Socket.IO · Azure</span></div>
 </div>
 <ol class="dx-areas">${AREAS.map(([ic, t, d, tags], i) => `<li class="dx-area dx-reveal${i === 0 ? ' is-lead' : ''}"><div class="dx-area-ic">${svgIcon(ic)}</div><span class="dx-area-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p><div class="dx-tags">${tags.map(x => `<span>${x}</span>`).join('')}</div></li>`).join('')}</ol>
 <div class="dx-team dx-reveal">
  <div><h3>${L('Un equipo interdisciplinario', 'An interdisciplinary team')}</h3><p>${L('DiNNo fue desarrollado por cinco integrantes que combinaron negocio, producto, experiencia de usuario, infraestructura e ingeniería de software. Trabajamos por sprints, con contratos de API compartidos y revisión de código en cada integración.', 'DiNNo was built by five people combining business, product, user experience, infrastructure and software engineering. We worked in sprints, with shared API contracts and code review on every merge.')}</p></div>
  <ul>${TEAM.map(([n, r, me]) => `<li${me ? ' class="is-me"' : ''}><b>${n}</b><span>${r}</span></li>`).join('')}</ul>
 </div>
</section>`;
    }

    /* ======================================================= */
    /* 07 · QUALITY                                             */
    /* ======================================================= */
    function outcomeHTML() {
      const bars = [[L('API · unitarias', 'API · unit'), 1664, 'var(--dn)'], [L('API · e2e', 'API · e2e'), 757, 'var(--dn)'], [L('API · PostgreSQL real', 'API · real PostgreSQL'), 147, 'var(--dn)'], [L('Plataforma web', 'Web platform'), 823, 'var(--pt)'], [L('App móvil', 'Mobile app'), 163, 'var(--rs)']];
      const cov = [[L('Líneas', 'Lines'), 93.17], [L('Sentencias', 'Statements'), 93.04], [L('Funciones', 'Functions'), 90.8], [L('Ramas', 'Branches'), 75.58]];
      const rf = [[L('Comensal', 'Diner'), 12], [L('Restaurante', 'Restaurant'), 18], [L('Administración', 'Administration'), 8], [L('Servicios del sistema', 'System services'), 9]];
      const layers = [
        ['flask', L('Reglas de negocio', 'Business rules'), 'Vitest', num(1664), L('Disponibilidad, asignación, tarifas y estados, probados como funciones puras.', 'Availability, assignment, fees and states, tested as pure functions.')],
        ['link', L('API de extremo a extremo', 'End-to-end API'), 'Supertest', num(757), L('Contratos HTTP, permisos por rol y eventos en tiempo real.', 'HTTP contracts, role permissions and real-time events.')],
        ['db', L('PostgreSQL real', 'Real PostgreSQL'), 'Vitest', num(147), L('Bloqueos, índices parciales y transacciones sobre una base real.', 'Locks, partial indexes and transactions on a real database.')],
        ['grid', L('Clientes web y móvil', 'Web and mobile clients'), 'Vitest · Jest', num(823 + 163), L('Pantallas, hooks y lógica de cliente en ambas aplicaciones.', 'Screens, hooks and client logic in both applications.')],
        ['git', L('Integración continua', 'Continuous integration'), 'GitHub Actions', 'CI', L('Lint, tipos, pruebas y build en cada pull request; verificación del commit desplegado.', 'Lint, types, tests and build on every pull request; deployed-commit verification.')]
      ];
      const max = 1664, rfTot = 47;
      return `<section class="dx-chapter" id="case-outcome" aria-labelledby="dx-h-out">
 <div class="dx-kicker dx-reveal">07 · ${L('Calidad', 'Quality')}</div>
 <h2 id="dx-h-out" class="dx-reveal">${L('Calidad de software y validación técnica.', 'Software quality and technical validation.')}</h2>
 <p class="dx-lead dx-reveal">${L('El sistema se validó con pruebas automatizadas en los tres repositorios y con verificaciones en cada integración.', 'The system was validated with automated tests across all three repositories and with checks on every merge.')}</p>
 <div class="dx-metrics dx-reveal">
  <div class="dx-metric"><b data-count="3554">${num(3554)}</b><span>${L('pruebas automatizadas en la API, la web y la app móvil', 'automated tests across the API, web and mobile app')}</span><em>${L('Calidad de software', 'Software quality')}</em></div>
  <div class="dx-metric"><b data-count="93.17" data-dec="2" data-suf="${es ? ' %' : '%'}">${pct(93.17, 2)}</b><span>${L('cobertura de líneas en las pruebas unitarias del backend', 'line coverage in backend unit tests')}</span><em>${L('Cobertura de pruebas', 'Test coverage')}</em></div>
  <div class="dx-metric"><b data-count="47">47</b><span>${L('requisitos funcionales y 21 no funcionales especificados', 'functional and 21 non-functional requirements specified')}</span><em>${L('Alcance funcional', 'Functional scope')}</em></div>
  <div class="dx-metric"><b data-count="23">23</b><span>${L('casos de uso documentados y priorizados', 'documented, prioritised use cases')}</span><em>${L('Alcance funcional', 'Functional scope')}</em></div>
 </div>
 <div class="dx-bars dx-reveal">
  <div class="dx-bar-chart" role="img" aria-label="${L('Pruebas por suite: API unitarias 1.664, e2e 757, PostgreSQL real 147, web 823, móvil 163', 'Tests per suite: API unit 1,664, e2e 757, real PostgreSQL 147, web 823, mobile 163')}"><h3>${L('Validación del sistema', 'System validation')}</h3>
   ${bars.map(([n, v, c]) => `<div class="dx-bar" aria-hidden="true"><span>${n}</span><div class="trk"><div class="fill" style="--v:${(v / max * 100).toFixed(1)}%;--c:${c}"></div></div><b>${num(v)}</b></div>`).join('')}</div>
  <div class="dx-cov" role="img" aria-label="${L('Cobertura de las pruebas unitarias del backend', 'Backend unit test coverage')}"><h3>${L('Cobertura de pruebas', 'Test coverage')}</h3>
   ${cov.map(([n, v]) => `<div class="dx-bar" aria-hidden="true"><span>${n}</span><div class="trk"><div class="fill" style="--v:${v}%;--c:var(--ok)"></div></div><b>${pct(v, 2)}</b></div>`).join('')}</div>
 </div>
 <div class="dx-strategy dx-reveal"><h3>${L('Estrategia de validación', 'Validation strategy')}</h3>
  <ol>${layers.map(([ic, t, tool, n, d]) => `<li><div class="dx-strategy-top">${svgIcon(ic)}<b>${n}</b></div><h4>${t}</h4><small>${tool}</small><p>${d}</p></li>`).join('')}</ol></div>
 <div class="dx-scope-grid dx-reveal">
  <div class="dx-rf"><h3>${L('Alcance funcional', 'Functional scope')}</h3>
   <div class="dx-stack" role="img" aria-label="${rf.map(([n, v]) => `${n} ${v}`).join(', ')}">${rf.map(([n, v], k) => `<span style="--w:${(v / rfTot * 100).toFixed(2)}%;--k:${k}" title="${n}: ${v}"></span>`).join('')}</div>
   <ul class="dx-stack-key">${rf.map(([n, v], k) => `<li style="--k:${k}"><i></i>${n}<b>${v}</b></li>`).join('')}</ul>
   <p>${L('47 requisitos funcionales distribuidos por plataforma, 21 requisitos no funcionales, 23 casos de uso y 10 entidades en el modelo de datos.', '47 functional requirements by platform, 21 non-functional requirements, 23 use cases and 10 entities in the data model.')}</p></div>
  <div class="dx-next">
   <div><h3>${L('Resultados técnicos', 'Technical results')}</h3><ul>
    <li>${L('Producto funcional de extremo a extremo: app móvil, plataforma web y API.', 'End-to-end working product: mobile app, web platform and API.')}</li>
    <li>${L('Despliegue en Azure con integración continua y verificación de la versión publicada.', 'Deployment on Azure with continuous integration and verification of the published version.')}</li>
    <li>${L('Código abierto en la organización DiNNo-team.', 'Open source code in the DiNNo-team organisation.')}</li></ul></div>
   <div><h3>${L('Alcance comercial previsto', 'Planned commercial scope')}</h3><ul>
    <li>${L('Piloto planificado en la zona de la Calle 72 de Bogotá, con la meta de vincular entre 15 y 20 restaurantes en los primeros seis meses.', 'A pilot planned for Bogotá’s Calle 72 district, aiming to onboard 15 to 20 restaurants in the first six months.')}</li>
    <li>${L('Modelo de ingresos por comensal que realiza check-in.', 'Revenue model based on diners who check in.')}</li></ul></div>
  </div>
 </div>
 <p class="dx-source">${L('Cifras de pruebas y cobertura según los README de cada repositorio, noviembre de 2026.', 'Test and coverage figures from each repository’s README, November 2026.')}</p>
</section>`;
    }

    /* ======================================================= */
    /* 08 · DOCUMENTS                                           */
    /* ======================================================= */
    const DOCS = window.DINNO_DOCS || { categories: [], items: [] };
    const fmtIcon = f => f === 'PDF' ? 'doc' : f === 'PPTX' ? 'slides' : 'image';
    const viewUrl = u => { const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(u || ''); return m ? `https://drive.google.com/file/d/${m[1]}/preview` : u; };
    const dlUrl = u => { const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(u || ''); return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : u; };
    const safeUrl = u => typeof u === 'string' && /^(https:\/\/|assets\/dinno\/docs\/)/.test(u) ? u : null;
    function docsHTML() {
      const any = DOCS.items.some(d => safeUrl(d.url));
      return `<section class="dx-chapter" id="case-docs" aria-labelledby="dx-h-docs">
 <div class="dx-kicker dx-reveal">08 · ${L('Documentación', 'Documents')}</div>
 <h2 id="dx-h-docs" class="dx-reveal">${L('Documentación del proyecto.', 'Project documentation.')}</h2>
 <p class="dx-lead dx-reveal">${L('Documentos originales del análisis, la arquitectura y la estrategia de DiNNo, organizados para quienes quieran profundizar en el proyecto.', 'Original documents covering DiNNo’s analysis, architecture and strategy, organised for anyone who wants to go deeper.')}</p>
 <div class="dx-lib dx-wide">${DOCS.categories.map(cat => {
        const items = DOCS.items.filter(d => d.category === cat.id); if (!items.length) return '';
        return `<div class="dx-lib-cat dx-reveal" data-cat="${cat.id}"><h3>${es ? cat.es : cat.en}<span>${items.length}</span></h3><div class="dx-lib-grid">${items.map(d => {
          const [t, desc] = es ? d.es : d.en, u = safeUrl(d.url);
          const meta = [d.format, d.pages ? `${d.pages} ${d.format === 'PPTX' ? L('diapositivas', 'slides') : L('páginas', 'pages')}` : null].filter(Boolean).join(' · ');
          return `<article class="dx-doc${u ? '' : ' is-pending'}"><div class="dx-doc-cover">${svgIcon(fmtIcon(d.format))}<span>${d.format}</span></div><div class="dx-doc-body"><h4>${esc(t)}</h4><p>${esc(desc)}</p><div class="dx-doc-foot"><small>${meta}</small>${u ? `<div class="dx-doc-act"><button type="button" class="dx-btn" data-doc-view="${esc(d.id)}">${svgIcon('eye')}${L('Ver', 'View')}</button><a class="dx-btn" href="${esc(dlUrl(u))}" target="_blank" rel="noopener noreferrer" download>${svgIcon('download')}${L('Descargar', 'Download')}</a></div>` : `<span class="dx-doc-req">${L('Disponible bajo solicitud', 'Available on request')}</span>`}</div></div></article>`;
        }).join('')}</div></div>`;
      }).join('')}</div>
 ${any ? '' : `<p class="dx-lib-note dx-reveal">${L('Los documentos completos están disponibles para procesos de selección y revisiones técnicas. Puedes solicitarlos a través del formulario de contacto.', 'The full documents are available for hiring processes and technical reviews. You can request them through the contact section.')} <a class="dx-btn" href="#contact" data-dx-contact>${L('Ir a contacto', 'Go to contact')}</a></p>`}
 <div class="dx-links">${['backend', 'frontend', 'mobile'].map(r => `<a class="dx-btn" href="${GH}${r}" target="_blank" rel="noopener noreferrer">${svgIcon('external')}DiNNo-team/${r}</a>`).join('')}<button type="button" class="dx-btn" data-back>‹ ${L('Volver a proyectos', 'Back to projects')}</button></div>
 <dialog class="dx-viewer" aria-labelledby="dx-viewer-t"><div class="dx-viewer-bar"><b id="dx-viewer-t"></b><a class="dx-btn" target="_blank" rel="noopener noreferrer">${svgIcon('external')}${L('Abrir en una pestaña', 'Open in a new tab')}</a><button type="button" class="dx-icon" data-viewer-close aria-label="${L('Cerrar', 'Close')}">${svgIcon('close')}</button></div><iframe title="" loading="lazy"></iframe></dialog>
</section>`;
    }

    /* ======================================================= */
    /* Behaviour                                                */
    /* ======================================================= */
    const root = document.createElement('div');
    root.className = 'dx';
    root.innerHTML = problemHTML() + walkHTML() + demoHTML() + archHTML() + challengesHTML() + contributionHTML() + outcomeHTML() + docsHTML();
    (toc || view.lastElementChild).after(root);

    let walkScroll = null;
    initWalk();
    initDemo();
    initArch();
    initChallenges();
    initDocs();
    initCounters();
    initNav();

    function initWalk() {
      const sec = root.querySelector('#case-walk'), stage = sec.querySelector('.dx-stage'), video = stage.querySelector('video'), canvas = stage.querySelector('.dx-canvas'), spots = stage.querySelector('.dx-spots'), tip = stage.querySelector('.dx-tip'), playBtn = stage.querySelector('.dx-playbtn'), pauseBtn = stage.querySelector('[data-walk=pause]');
      const steps = [...sec.querySelectorAll('.dx-step')], segs = [...sec.querySelectorAll('.dx-progress button')], count = sec.querySelector('.dx-count'), title = sec.querySelector('.dx-stage-title');
      const small = () => innerWidth < 760 || (navigator.connection && navigator.connection.saveData);
      let cur = -1, visible = false, userPaused = false, lockUntil = 0;
      function src(i) { const id = STEPS[i].id; return BASE + 'clips/' + id + (small() ? '-sm' : '') + '.mp4'; }
      function tryPlay() { if (!visible || userPaused || R()) { playBtn.hidden = !(visible && (userPaused || R())); return; } const pr = video.play(); playBtn.hidden = true; if (pr && pr.catch) pr.catch(() => { playBtn.hidden = false; }); }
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
      on(pauseBtn, 'click', () => setPaused(!userPaused && !video.paused));
      const goTo = i => { lockUntil = performance.now() + 900; select(i); const el = steps[cur]; const top = el.getBoundingClientRect().top + scrollY - (innerWidth < 860 ? stage.getBoundingClientRect().height + (parseFloat(getComputedStyle(root).getPropertyValue('--dx-top')) || 84) + 16 : innerHeight * .3); scrollTo({ top, behavior: R() ? 'auto' : 'smooth' }); };
      on(stage.querySelector('[data-walk=prev]'), 'click', () => goTo(cur - 1));
      on(stage.querySelector('[data-walk=next]'), 'click', () => goTo(cur + 1));
      on(sec.querySelector('.dx-progress'), 'click', e => { const b = e.target.closest('[data-go]'); if (b) goTo(+b.dataset.go); });
      on(stage, 'keydown', e => { if (e.target.closest('select,input')) return; if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); } else if (e.key === 'Escape' && canvas.style.transform) { e.stopPropagation(); zoom(null); } });
      const io = new IntersectionObserver(es2 => { for (const en of es2) { visible = en.isIntersecting && en.intersectionRatio > .35; if (visible) { video.preload = 'metadata'; tryPlay(); } else video.pause(); } }, { threshold: [0, .35, .6] });
      io.observe(stage); cleanups.push(() => io.disconnect());
      on(document, 'visibilitychange', () => { if (document.hidden) video.pause(); else tryPlay(); });
      on(reduce, 'change', () => { if (R()) { video.pause(); playBtn.hidden = !visible; } else tryPlay(); });
      function onScroll() {
        if (performance.now() < lockUntil) return;
        const narrow = innerWidth < 860, line = narrow ? stage.getBoundingClientRect().bottom + 40 : innerHeight * .55;
        let next = 0; steps.forEach((el, k) => { if (el.getBoundingClientRect().top < line) next = k; }); select(next, true);
      }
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
      const sec = root.querySelector('#case-architecture'), arch = sec.querySelector('.dx-arch'), mountEl = sec.querySelector('.dx-svgmount'), panel = sec.querySelector('.dx-panel'), tools = sec.querySelector('.dx-arch-tools'), legend = sec.querySelector('.dx-legend'), scope = sec.querySelector('.dx-scope'), box = sec.querySelector('.dx-svgbox');
      let D, mode, svg, vb, sel = null, anim = 0, expanded = false;
      const NS = 'http://www.w3.org/2000/svg';
      const pick = v => (v && typeof v === 'object' && !Array.isArray(v) && (v.dep || v.ref || v.dep === '' || v.ref === '')) ? v[mode] : v;
      const visibleNode = n => !n.only || n.only === mode;
      const ctr = n => [n.x + n.w / 2, n.y + n.h / 2];
      const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
      const icon = (k, x, y, s) => `<g class="ic" transform="translate(${x} ${y}) scale(${s / 24})"><path d="${ICON[k]}"/></g>`;
      function nodeSVG(n, idx) {
        const cls = 'n ' + (n.c || ''), cx = n.x + n.w / 2, t = arr(pick(n.t)), s = arr(pick(n.s)), d = arr(pick(n.d)), pills = arr(pick(n.pills));
        const style = `--i:${idx}${n.tint ? ';--tint:' + n.tint : ''}`;
        let g = '';
        const rx = n.c === 'person' ? 22 : n.c === 'tbl' ? 4 : n.c === 'mod' || n.c === 'bar' ? 10 : 14;
        g += `<rect class="body" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}"/>`;
        if (n.head) g += `<circle class="head" cx="${cx}" cy="${n.y - 20}" r="17"/>`;
        if (n.cont) {
          g += icon(n.ic, n.x + 18, n.y + 16, 30) + `<text class="t big" x="${n.x + 58}" y="${n.y + 34}">${esc(t[0])}</text><text class="s" x="${n.x + 58}" y="${n.y + 51}">${esc(s[0])}</text>`;
        } else if (n.rows) {
          g += `<rect class="hdr" x="${n.x}" y="${n.y}" width="${n.w}" height="30" rx="4"/><text class="t" x="${cx}" y="${n.y + 20}" text-anchor="middle">${esc(t[0])}</text>`;
          n.rows.forEach(([k, r], j) => { g += `<text class="row ${k}" x="${n.x + 14}" y="${n.y + 30 + 18 * j + 14}">${esc(r)}</text>`; });
        } else if (n.center) {
          const lines = t.length + s.length + d.length;
          let y;
          if (n.ic) { const sz = n.icBig ? 34 : 28; g += icon(n.ic, cx - sz / 2, n.y + (n.icBig ? 12 : 12), sz); y = n.y + 12 + sz + 20; }
          else if (n.big) y = n.y + n.h / 2 - (lines * 18) / 2 - 6;
          else y = n.y + n.h / 2 - ((t.length * 19 + s.length * 16 + d.length * 16) / 2) + 14 - (pills.length ? 12 : 0);
          t.forEach(x => { g += `<text class="t${n.big ? ' huge' : ''}" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 30 : 17; });
          s.forEach(x => { g += `<text class="s tag" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 30 : 16; });
          d.forEach(x => { g += `<text class="s${n.big ? ' lg' : ''}" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 21 : 15; });
          if (pills.length) { const pw = pills.length > 1 ? 130 : 280, gap = 22, tot = pills.length * pw + (pills.length - 1) * gap; let px = cx - tot / 2; const py = n.y + n.h - 32; pills.forEach(x => { g += `<rect class="pill" x="${px}" y="${py}" width="${pw}" height="22" rx="7"/><text class="s" x="${px + pw / 2}" y="${py + 15}" text-anchor="middle">${esc(x)}</text>`; px += pw + gap; }); }
        } else {
          let y = n.y + 22;
          if (n.k) { g += `<text class="k" x="${n.x + 14}" y="${y}">${esc(n.k)}</text>`; y += 20; }
          g += `<text class="t" x="${n.x + 14}" y="${y}">${esc(t[0])}</text>`; y += 17;
          s.forEach(x => { if (x) { g += `<text class="s" x="${n.x + 14}" y="${y}">${esc(x)}</text>`; y += 15; } });
          if (n.sub) n.sub.forEach((x, j) => { g += `<text class="s sub" x="${n.x + 14}" y="${y + 8 + j * 15}">${esc(x)}</text>`; });
        }
        const inf = pick(n.i);
        return `<g class="${cls} reveal" style="${style}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(t.join(' '))}${inf ? ': ' + esc(inf.p) : ''}"><title>${esc(inf ? inf.h + ' — ' + inf.p : t.join(' '))}</title>${g}</g>`;
      }
      function cardPos(p0, p1, txt) {
        const dx = Math.sign(p1[0] - p0[0]), dy = Math.sign(p1[1] - p0[1]);
        if (dy === 0) return `<text class="card" x="${p0[0] + dx * 8}" y="${p0[1] - 7}" text-anchor="${dx > 0 ? 'start' : 'end'}">${txt}</text>`;
        return `<text class="card" x="${p0[0] + 7}" y="${p0[1] + dy * 16 + (dy > 0 ? 2 : 8)}">${txt}</text>`;
      }
      function edgeSVG(e, k) {
        const d = 'M' + e.p.map(q => q.join(',')).join(' L');
        const mk = D.erd ? '' : ` marker-end="url(#dx-ar)"${e.both ? ' marker-start="url(#dx-ar)"' : ''}`;
        let h = `<g class="e${e.ev ? ' ev' : ''}${D.erd ? ' rel' : ''}" data-e="${k}" data-a="${e.a}" data-b="${e.b}"><path class="halo" d="${d}"/><path class="ln" d="${d}"${mk}/>`;
        const n = e.p.length, ls = arr(e.l);
        if (ls.length) {
          let lx, ly, an = 'middle';
          if (e.lp) { [lx, ly] = e.lp; an = e.lp[2] || 'middle'; }
          else { lx = (e.p[0][0] + e.p[n - 1][0]) / 2; ly = e.p[0][1] - 10 - (ls.length - 1) * 14; }
          ls.forEach((x, j) => { h += `<text class="lb" x="${lx}" y="${ly + j * 14}" text-anchor="${an}">${esc(x)}</text>`; });
        }
        if (e.pr) h += `<text class="lb pr" x="${(e.p[0][0] + e.p[n - 1][0]) / 2}" y="${e.p[0][1] + 20}" text-anchor="middle">${esc(e.pr)}</text>`;
        if (e.ca) h += cardPos(e.p[0], e.p[1], e.ca);
        if (e.cb) h += cardPos(e.p[n - 1], e.p[n - 2], e.cb);
        if (e.dot) h += `<circle class="jn" cx="${e.dot[0]}" cy="${e.dot[1]}" r="4"/>`;
        return h + '</g>';
      }
      function render() {
        cancelAnimationFrame(anim); clearTimeout(anim); sel = null;
        const nodes = (D.nodes || []).filter(visibleNode);
        vb = D.vb.slice();
        let h = `<svg class="dx-svg${expanded ? ' is-expanded' : ''}" xmlns="${NS}" viewBox="${vb.join(' ')}" style="--vbw:${D.vb[2]}" role="group" aria-label="${esc(D.name)}"><defs><marker id="dx-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>`;
        if (D.seq) h += seqSVG();
        else {
          (D.groups || []).forEach(([x, y, w, hh, t, c]) => { h += `<rect class="grp ${c || ''}" x="${x}" y="${y}" width="${w}" height="${hh}" rx="18"/><text class="grp-t" x="${x + 16}" y="${y + 22}">${esc(pick(t))}</text>`; });
          const cont = nodes.filter(n => n.cont), rest = nodes.filter(n => !n.cont);
          cont.forEach((n, i) => { h += nodeSVG(n, i); });
          D.edges.forEach((e, k) => { if (e.only && e.only !== mode) return; h += edgeSVG(e, k); });
          rest.forEach((n, i) => { h += nodeSVG(n, i + cont.length); });
        }
        h += `<circle class="dot" r="7" cx="-50" cy="-50" aria-hidden="true"/></svg>`;
        mountEl.innerHTML = h; svg = mountEl.querySelector('svg');
        mountEl.style.setProperty('--minw', (D.vb[2] > 1100 ? 980 : 780) + 'px');
        let t = '';
        if (D.modes) t += `<div class="dx-seg" role="group" aria-label="${L('Vista', 'View')}">${D.modes.map(([k, n]) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div>`;
        if (D.expand) t += `<button type="button" class="dx-btn" data-expand aria-pressed="${expanded}">${expanded ? L('Contraer módulos', 'Collapse modules') : L('Expandir módulos', 'Expand modules')}</button>`;
        tools.innerHTML = t;
        const LG = { line: '<i></i>', ev: '<i class="d"></i>', both: '<i class="bi"></i>', ext: '<i class="b"></i>', person: '<i class="sw person"></i>', focus: '<i class="sw focus"></i>', extsys: '<i class="sw extsys"></i>', pk: '<i class="sw pk"></i>', fk: '<i class="sw fk"></i>', rel: '<i class="rel">1 · N</i>' };
        legend.innerHTML = (D.legend || []).map(([k, n]) => `<span>${LG[k] || ''}${esc(n)}</span>`).join('');
        scope.innerHTML = D.note ? esc(D.note(mode)) : '';
        showInfo(null);
      }
      function seqSVG() {
        const lanes = D.lanes, steps = D.seqs[mode], X = {}; const w = 1000 / lanes.length;
        let h = ''; lanes.forEach(([id, n], i) => { const x = w * i + w / 2; X[id] = x; h += `<g class="n lane-h reveal" style="--i:${i}"><rect class="body" x="${x - 70}" y="14" width="140" height="40" rx="12"/><text class="lane-t" x="${x}" y="39" text-anchor="middle">${esc(n)}</text></g><line class="lane" x1="${x}" x2="${x}" y1="56" y2="590"/>`; });
        const gap = Math.min(58, 520 / steps.length);
        steps.forEach(([a, b, lab, , ev], k) => { const y = 92 + k * gap; let d; if (a === b) { d = `M${X[a]},${y - 10} h46 v22 h-40`; } else { const dir = X[b] > X[a] ? 1 : -1; d = `M${X[a] + dir * 4},${y} L${X[b] - dir * 6},${y}`; } const tx = a === b ? X[a] + 54 : (X[a] + X[b]) / 2, anchor = a === b ? 'start' : 'middle'; h += `<g class="msg${ev ? ' ev' : ''} reveal" style="--i:${k + 3}" data-m="${k}" tabindex="0" role="button" aria-label="${k + 1}. ${esc(lab)}"><path d="${d}" marker-end="url(#dx-ar)"/><text x="${tx}" y="${y - 7}" text-anchor="${anchor}">${k + 1}. ${esc(lab)}</text><rect x="${Math.min(X[a], X[b]) - 8}" y="${y - 22}" width="${Math.max(Math.abs(X[b] - X[a]), 60) + 16}" height="30" fill="transparent"/></g>`; });
        return h;
      }
      function showInfo(id) {
        let html;
        if (D.seq && id != null) { const [, , lab, det] = D.seqs[mode][id]; html = `<small>${L('Paso', 'Step')} ${id + 1}</small><h3>${esc(lab)}</h3><p>${esc(det || '')}</p>`; }
        else if (id != null) { const n = D.nodes.find(n => n.id === id), x = pick(n.i); html = `<small>${esc(n.rows ? L('Tabla', 'Table') : L('Componente', 'Component'))}</small><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p>${x.li && x.li.length ? `<ul>${x.li.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}`; }
        else html = `<small>${esc(D.name)}</small><h3>${esc(D.intro.h)}</h3><p>${esc(D.intro.p)}</p>`;
        const flows = D.seq ? [{ n: L('Reproducir escenario', 'Play scenario') }] : (D.flows || []);
        html += `<div class="dx-play-row">${flows.map((f, i) => `<button type="button" class="dx-btn" data-flow="${i}">▶ ${esc(f.n)}</button>`).join('')}${id != null ? `<button type="button" class="dx-btn" data-clear>${L('Ver todo', 'Show all')}</button>` : ''}</div>`;
        panel.innerHTML = html;
      }
      function focusNode(id) {
        sel = id; svg.classList.toggle('has-focus', id != null);
        if (D.seq) { svg.querySelectorAll('.msg').forEach(m => { const hit = id != null && +m.dataset.m === id; m.classList.toggle('is-hi', hit); m.classList.toggle('is-off', id != null && !hit); }); showInfo(id); return; }
        const rel = new Set(id ? [id] : []);
        svg.querySelectorAll('.e').forEach(e => { const hit = id && (e.dataset.a === id || e.dataset.b === id); e.classList.toggle('is-hi', !!hit); if (hit) { rel.add(e.dataset.a); rel.add(e.dataset.b); } });
        if (id === 'ca') svg.querySelectorAll('.n.mod,.n.bar').forEach(n => rel.add(n.dataset.node));
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', rel.has(n.dataset.node) || (n.classList.contains('cont') && id != null && (n.dataset.node === id || [...rel].some(r => D.nodes.find(x => x.id === r && (x.c === 'mod' || x.c === 'bar')))))); n.classList.toggle('is-sel', n.dataset.node === id); });
        showInfo(id);
      }
      /* Flow animation follows the routed edges, so the dot never cuts across nodes. */
      function flowPolyline(path) {
        const nodes = Object.fromEntries(D.nodes.filter(visibleNode).map(n => [n.id, n]));
        const pts = []; const marks = [];
        for (let j = 0; j < path.length - 1; j++) {
          const a = path[j], b = path[j + 1];
          let e = D.edges.find(x => x.a === a && x.b === b && (!x.only || x.only === mode)), seg;
          if (e) seg = e.p.slice(); else { e = D.edges.find(x => x.a === b && x.b === a && (!x.only || x.only === mode)); seg = e ? e.p.slice().reverse() : [ctr(nodes[a]), ctr(nodes[b])]; }
          if (pts.length && seg.length && (pts[pts.length - 1][0] !== seg[0][0] || pts[pts.length - 1][1] !== seg[0][1])) pts.push(seg[0]);
          marks.push([pts.length, a]); seg.forEach(q => pts.push(q)); marks.push([pts.length - 1, b]);
        }
        return { pts, marks };
      }
      function playFlow(i) {
        cancelAnimationFrame(anim); clearTimeout(anim);
        const dot = svg.querySelector('.dot');
        if (D.seq) { const steps = D.seqs[mode]; let k = 0; const tick = () => { focusNode(k); if (++k < steps.length) anim = setTimeout(tick, R() ? 1600 : 1100); }; tick(); return; }
        const f = D.flows[i], ids = new Set(f.path);
        svg.classList.add('has-focus');
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', ids.has(n.dataset.node) || n.classList.contains('cont')); n.classList.remove('is-sel'); });
        svg.querySelectorAll('.e').forEach(e => { let hit = false; for (let j = 0; j < f.path.length - 1; j++) { const a = f.path[j], b = f.path[j + 1]; if ((e.dataset.a === a && e.dataset.b === b) || (e.dataset.a === b && e.dataset.b === a)) hit = true; } e.classList.toggle('is-hi', hit); });
        showInfo(null); panel.querySelector('h3').textContent = f.n; panel.querySelector('p').textContent = [...new Set(f.path)].map(id => { const n = D.nodes.find(x => x.id === id); return n ? arr(pick(n.t)).join(' ') : id; }).join(' → ');
        if (R()) return;
        const { pts, marks } = flowPolyline(f.path), lens = [0];
        for (let j = 1; j < pts.length; j++) lens.push(lens[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
        const total = lens[lens.length - 1] || 1, dur = Math.max(1600, total * 2.2), t0 = performance.now();
        const frame = now => {
          const p = (now - t0) / dur; if (p >= 1) { dot.setAttribute('cx', -50); svg.querySelectorAll('.n.is-sel').forEach(n => n.classList.remove('is-sel')); return; }
          const L0 = p * total; let j = 1; while (j < lens.length - 1 && lens[j] < L0) j++;
          const seg = (lens[j] - lens[j - 1]) || 1, u = (L0 - lens[j - 1]) / seg, x = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * u, y = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * u;
          dot.setAttribute('cx', x); dot.setAttribute('cy', y);
          let cur = f.path[0]; for (const [ix, id] of marks) if (ix <= j - 1 + u) cur = id;
          svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-sel', n.dataset.node === cur));
          anim = requestAnimationFrame(frame);
        };
        anim = requestAnimationFrame(frame);
      }
      function setVB() { svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); box.classList.toggle('is-zoomed', vb[2] < D.vb[2] - 1); }
      function zoomBy(f) { const [x, y, w, h] = vb, nw = Math.min(D.vb[2], Math.max(D.vb[2] / 3.5, w * f)), nh = nw * h / w; vb = [x + (w - nw) / 2, y + (h - nh) / 2, nw, nh]; clampVB(); setVB(); }
      function clampVB() { vb[0] = Math.max(D.vb[0] - 40, Math.min(vb[0], D.vb[0] + D.vb[2] - vb[2] + 40)); vb[1] = Math.max(D.vb[1] - 40, Math.min(vb[1], D.vb[1] + D.vb[3] - vb[3] + 40)); }
      function open(i) {
        D = DIAGRAMS[i]; mode = D.modes ? D.modes[0][0] : null; expanded = false;
        sec.querySelectorAll('[data-diagram]').forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
        box.setAttribute('aria-labelledby', 'dx-tab-' + D.id);
        render();
      }
      function setFull(onOff) {
        arch.classList.toggle('is-full', onOff);
        document.documentElement.classList.toggle('dx-noscroll', onOff);
        const b = sec.querySelector('[data-zoom=full]'); b.setAttribute('aria-pressed', String(onOff)); b.setAttribute('aria-label', onOff ? L('Salir de pantalla completa', 'Exit full screen') : L('Pantalla completa', 'Full screen'));
      }
      on(sec.querySelector('.dx-tabs'), 'click', e => { const b = e.target.closest('[data-diagram]'); if (b) open(+b.dataset.diagram); });
      on(sec.querySelector('.dx-tabs'), 'keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); const tabs = [...sec.querySelectorAll('[data-diagram]')], k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'), n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; open(n); tabs[n].focus(); });
      on(tools, 'click', e => { const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; render(); return; } if (e.target.closest('[data-expand]')) { expanded = !expanded; svg.classList.toggle('is-expanded', expanded); const b = tools.querySelector('[data-expand]'); b.setAttribute('aria-pressed', String(expanded)); b.textContent = expanded ? L('Contraer módulos', 'Collapse modules') : L('Expandir módulos', 'Expand modules'); } });
      on(panel, 'click', e => { const f = e.target.closest('[data-flow]'); if (f) playFlow(+f.dataset.flow); if (e.target.closest('[data-clear]')) { cancelAnimationFrame(anim); clearTimeout(anim); focusNode(null); } });
      const nodeOf = e => e.target.closest('[data-node],[data-m]');
      const idOf = g => g.dataset.node != null ? g.dataset.node : +g.dataset.m;
      on(mountEl, 'click', e => { if (drag.moved) return; const g = nodeOf(e); cancelAnimationFrame(anim); clearTimeout(anim); if (!g) { focusNode(null); return; } const id = idOf(g); focusNode(sel === id ? null : id); });
      on(mountEl, 'keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = nodeOf(e); if (!g) return; e.preventDefault(); const id = idOf(g); focusNode(sel === id ? null : id); });
      on(mountEl, 'pointerover', e => { if (sel != null || e.pointerType !== 'mouse' || D.seq) return; const g = nodeOf(e); if (!g) return; const id = g.dataset.node; svg.classList.add('has-focus'); const rel = new Set([id]); svg.querySelectorAll('.e').forEach(x => { const hit = x.dataset.a === id || x.dataset.b === id; x.classList.toggle('is-hi', hit); if (hit) { rel.add(x.dataset.a); rel.add(x.dataset.b); } }); svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-rel', rel.has(n.dataset.node) || n.classList.contains('cont'))); });
      on(mountEl, 'pointerout', e => { if (sel != null || e.pointerType !== 'mouse') return; if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-node]')) return; svg.classList.remove('has-focus'); svg.querySelectorAll('.is-hi').forEach(x => x.classList.remove('is-hi')); });
      on(sec.querySelector('.dx-zoom'), 'click', e => { const b = e.target.closest('[data-zoom]'); if (!b) return; const z = b.dataset.zoom; if (z === 'full') { setFull(!arch.classList.contains('is-full')); return; } if (z === 'reset') { vb = D.vb.slice(); setVB(); } else zoomBy(z === 'in' ? .75 : 1.33); });
      on(window, 'keydown', e => { if (e.key === 'Escape' && arch.classList.contains('is-full')) { e.stopImmediatePropagation(); e.preventDefault(); setFull(false); sec.querySelector('[data-zoom=full]').focus(); } }, true);
      const drag = { on: false, moved: false };
      on(mountEl, 'pointerdown', e => { if (vb[2] >= D.vb[2] - 1) { drag.moved = false; return; } drag.on = true; drag.moved = false; drag.x = e.clientX; drag.y = e.clientY; drag.vb = vb.slice(); svg.classList.add('is-drag'); });
      on(window, 'pointermove', e => { if (!drag.on) return; const r = svg.getBoundingClientRect(), k = vb[2] / r.width, dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; vb[0] = drag.vb[0] - dx * k; vb[1] = drag.vb[1] - dy * k; clampVB(); setVB(); });
      on(window, 'pointerup', () => { if (drag.on) { drag.on = false; svg && svg.classList.remove('is-drag'); setTimeout(() => { drag.moved = false; }, 0); } });
      cleanups.push(() => { cancelAnimationFrame(anim); clearTimeout(anim); setFull(false); });
      open(0);
    }

    function initChallenges() {
      const sec = root.querySelector('#case-engineering'), detail = sec.querySelector('#dx-ch-detail'), tabs = [...sec.querySelectorAll('[data-ch]')];
      function show(i, focus) { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); detail.setAttribute('aria-labelledby', 'dx-cht-' + i); detail.innerHTML = chDetail(i); initSim(detail); if (focus) tabs[i].focus(); if (!R() && detail.animate) detail.animate([{ opacity: .4, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }); }
      on(sec.querySelector('.dx-ch-list'), 'click', e => { const b = e.target.closest('[data-ch]'); if (b) show(+b.dataset.ch); });
      on(sec.querySelector('.dx-ch-list'), 'keydown', e => { const k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'); let n = null; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (k + 1) % tabs.length; if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (k - 1 + tabs.length) % tabs.length; if (n != null) { e.preventDefault(); show(n, true); } });
      show(1);
    }

    function initDocs() {
      const sec = root.querySelector('#case-docs'), dlg = sec.querySelector('.dx-viewer'), frame = dlg.querySelector('iframe'), ttl = dlg.querySelector('#dx-viewer-t'), ext = dlg.querySelector('.dx-viewer-bar a');
      on(sec, 'click', e => {
        const v = e.target.closest('[data-doc-view]');
        if (v) { const d = DOCS.items.find(x => x.id === v.dataset.docView), u = d && safeUrl(d.url); if (!u) return; const t = (es ? d.es : d.en)[0]; ttl.textContent = t; frame.title = t; frame.src = viewUrl(u); ext.href = u; if (dlg.showModal) dlg.showModal(); else window.open(u, '_blank', 'noopener'); return; }
        if (e.target.closest('[data-viewer-close]')) dlg.close();
        const c = e.target.closest('[data-dx-contact]');
        if (c) { e.preventDefault(); location.hash = '#contact'; }
      });
      on(dlg, 'close', () => { frame.src = 'about:blank'; });
      on(dlg, 'click', e => { if (e.target === dlg) dlg.close(); });
      cleanups.push(() => { if (dlg.open) dlg.close(); });
    }

    function initCounters() {
      const sec = root.querySelector('#case-outcome'), els = [...sec.querySelectorAll('[data-count]')], fills = [...sec.querySelectorAll('.fill,.dx-stack span')];
      if (R()) return;
      fills.forEach(f => f.style.setProperty('--grow', '0'));
      const fmt = (v, dec, suf) => v.toLocaleString(es ? 'es-CO' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (suf || '');
      const io = new IntersectionObserver(ents => { for (const en of ents) { if (!en.isIntersecting) continue; io.unobserve(en.target);
        if (en.target.classList.contains('dx-metrics')) els.forEach(el => { const to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', t0 = performance.now(); const fr = now => { const p = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, dec, suf); if (p < 1) requestAnimationFrame(fr); }; requestAnimationFrame(fr); });
        else en.target.querySelectorAll('.fill,.dx-stack span').forEach(f => f.style.setProperty('--grow', '1')); } }, { threshold: .35 });
      ['.dx-metrics', '.dx-bars', '.dx-scope-grid'].forEach(s => io.observe(sec.querySelector(s)));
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
        if (walkScroll) walkScroll();
      }
      const measure = () => { if (toc) root.style.setProperty('--dx-top', (toc.offsetHeight + 22) + 'px'); };
      measure(); on(window, 'resize', measure);
      const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      on(window, 'scroll', schedule, { passive: true }); on(window, 'resize', schedule); on(reduce, 'change', schedule);
      update();
    }

    return function cleanup() { cleanups.splice(0).forEach(fn => { try { fn(); } catch (_) { } }); };
  }

  window.DinnoCase = { mount };
})();
