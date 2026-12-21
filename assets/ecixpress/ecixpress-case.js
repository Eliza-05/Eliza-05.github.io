/* ECIxpress v2 case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/ecixpress/';
  window.CaseSpecs = window.CaseSpecs || {};

  window.CaseSpecs.ecixpress = {
    base: BASE,
    cls: 'ck-ex',

    hero: K => `<img src="${BASE}ex-hero.webp" width="1600" height="880" alt="${K.L('Inicio de ECIxpress para un comprador: tiendas del campus, pedido activo y código QR de bienvenida', 'ECIxpress home for a buyer: campus stores, an active order and the welcome QR code')}" fetchpriority="high" decoding="async"><div class="ck-hero-mark"><span class="ck-live" aria-hidden="true"></span><div><div class="ck-logo">${mark()}<span>ECI<b>EXPRESS</b></span></div><small>${K.L('PIDE · PAGA · RECOGE', 'ORDER · PAY · PICK UP')}</small></div></div>`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Producto', 'Product')], ['demo', 'Demo'],
      ['lifecycle', L('Pedido', 'Order')], ['architecture', L('Arquitectura', 'Architecture')],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L } = K;
      return [problem(), walk(), demo(), lifecycle(), arch(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const roles = [
          ['user', L('Comprador', 'Buyer'), L('Explora tiendas y productos, paga con su billetera, sigue el pedido y lo recoge con un código.', 'Browses stores and products, pays from a wallet, tracks the order and picks it up with a code.')],
          ['store', L('Vendedor', 'Vendor'), L('Gestiona su tienda, horarios, catálogo y pedidos, conversa con el comprador y valida la entrega.', 'Runs the store, hours, catalogue and orders, talks with the buyer and validates the handover.')],
          ['shield', L('Administrador', 'Administrator'), L('Crea tiendas, asigna roles y personal, suspende cuentas y revisa la auditoría.', 'Creates stores, assigns roles and staff, suspends accounts and reviews the audit log.')],
          ['chart', L('Analista', 'Analyst'), L('Consulta indicadores de ventas, pedidos y operación por tienda.', 'Reviews sales, order and operations indicators per store.')]
        ];
        const flow = [L('Pide', 'Order'), L('Paga', 'Pay'), L('Muestra tu QR', 'Show your QR'), L('Recoge', 'Pick up')];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Un descanso entre clases no debería irse en una fila.', 'A break between classes should not be spent in a queue.')}</h2>
   <p class="ck-lead ck-reveal">${L('En las horas pico, comprar comida o papelería en el campus de la Escuela Colombiana de Ingeniería significa esperar para pedir y otra vez para pagar. Las tiendas, por su parte, venden sin un registro centralizado de pedidos, pagos e inventario.', 'At peak hours, buying food or stationery on the Escuela Colombiana de Ingeniería campus means queuing to order and again to pay. Stores, in turn, sell without a central record of orders, payments and stock.')}</p>
   <p class="ck-quote ck-reveal">${L('Pedir con anticipación, pagar en línea y llegar solo a recoger.', 'Order ahead, pay online and show up only to pick up.')}</p>
  </div>
  <figure class="ex-flow ck-reveal" aria-label="${L('Flujo del comprador en cuatro pasos', 'The buyer flow in four steps')}">
   <figcaption>${L('El recorrido del comprador', 'The buyer’s journey')}</figcaption>
   <ol>${flow.map((f, i) => `<li><span>0${i + 1}</span><b>${f}</b></li>`).join('')}</ol>
   <small>${L('El pago queda retenido y la tienda lo recibe solo cuando entrega el pedido.', 'Payment is held, and the store only receives it once the order is handed over.')}</small>
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto del curso de Desarrollo y Operaciones de Software (2026), construido por un equipo de <strong>seis integrantes</strong> en seis sprints de una semana, del 4 de junio al 16 de julio.', 'A project for the Software Development and Operations course (2026), built by a team of <strong>six</strong> over six one-week sprints, from 4 June to 16 July.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Llevar los pedidos del campus a una plataforma distribuida que mantuviera consistentes pedido, inventario, pago y entrega entre servicios independientes.', 'Move campus ordering onto a distributed platform that kept order, stock, payment and handover consistent across independent services.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Diseñamos un API Gateway y siete microservicios con su propia base de datos, coordinados por eventos en Azure Service Bus con outbox transaccional. Trabajé en tiendas e identidad, en el servicio de entregas y en el frontend de cuenta y pedidos.', 'We designed an API Gateway and seven microservices, each with its own database, coordinated by events on Azure Service Bus with a transactional outbox. I worked on stores and identity, the fulfillment service and the account and order screens.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('Una plataforma desplegada en Azure con el flujo completo, del pedido a la entrega con QR y la devolución. La validación cubrió <strong>89 endpoints</strong> y una prueba de carga con 50 usuarios virtuales y percentil 95 de 237,5 ms.', 'A platform deployed on Azure with the full flow, from order to QR handover and returns. Validation covered <strong>89 endpoints</strong> and a load test with 50 virtual users and a 95th percentile of 237.5 ms.')}</p></div>
 </div>
 <div class="ex-roles">${roles.map(([ic, t, d]) => `<div class="ex-role ck-reveal"><span class="ex-role-ic" aria-hidden="true">${K.svgIcon(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`);
      }

      /* ---------------- 02 · Product walkthrough ---------------- */
      function walk() {
        const BU = L('Comprador', 'Buyer'), VE = L('Vendedor', 'Vendor'), AD = L('Administrador', 'Administrator');
        const steps = [
          { id: 'mapa', actor: BU, t: L('Elegir tienda en el mapa del campus', 'Choosing a store on the campus map'),
            d: L('Desde el inicio, el comprador abre el mapa 3D del campus y toca el edificio de la tienda para ver su vista previa. Las ubicaciones las fija el administrador al crear cada tienda.', 'From the home screen, the buyer opens the 3D campus map and taps a store’s building to preview it. The administrator sets each location when creating the store.'),
            stack: ['MapLibre GL', 'GeoJSON'], spots: [[47, 51, L('Edificios extruidos', 'Extruded buildings'), L('Polígonos del campus a partir de GeoJSON.', 'Campus polygons built from GeoJSON.')], [79, 23, L('Navegación', 'Navigation'), L('Zoom, giro e inclinación.', 'Zoom, rotation and tilt.')], [40, 92, L('Selección', 'Selection'), L('La tienda elegida se marca en verde.', 'The chosen store turns green.')]] },
          { id: 'menu', actor: BU, t: L('Menú con disponibilidad real', 'A menu with live availability'),
            d: L('El menú muestra precio, categoría y unidades disponibles. Si una línea no tiene stock, el carrito la rechaza en el momento.', 'The menu shows price, category and units available. If a line is out of stock, the cart rejects it on the spot.'),
            stack: ['Products', L('Inventario', 'Inventory')], spots: [[16, 27, L('Disponibilidad', 'Availability'), L('Unidades en inventario por producto.', 'Units in stock per product.')], [41, 14, L('Vista 3D', '3D view'), L('Productos con modelo interactivo.', 'Products with an interactive model.')], [70, 82, L('Agregar al carrito', 'Add to cart'), L('Cantidad y validación de stock.', 'Quantity and stock check.')]] },
          { id: 'modelo3d', actor: BU, t: L('Producto en 3D', 'Product in 3D'),
            d: L('Algunos productos tienen un modelo que se rota y se amplía antes de comprar, para ver tamaño y presentación.', 'Some products have a model that can be rotated and zoomed before buying, to see size and presentation.'),
            stack: ['model-viewer'], spots: [[48, 62, L('Modelo interactivo', 'Interactive model'), L('Arrastrar para rotar, rueda para zoom.', 'Drag to rotate, scroll to zoom.')], [40, 14, L('Ficha del producto', 'Product card'), L('Desde el mismo menú de la tienda.', 'From the store’s own menu.')]] },
          { id: 'checkout', actor: BU, t: L('Factura y hora de recogida', 'Invoice and pickup time'),
            d: L('Antes de pagar, el comprador revisa la factura y el saldo de su billetera, y elige recoger ahora o programar una franja de media hora.', 'Before paying, the buyer reviews the invoice and wallet balance, and chooses to pick up now or schedule a half-hour slot.'),
            stack: [L('Cotización síncrona', 'Synchronous quote'), 'Orders'], spots: [[55, 36, L('Productos', 'Products'), L('Precios cotizados por Products.', 'Prices quoted by Products.')], [50, 60, L('Total y saldo', 'Total and balance'), L('Se paga con la billetera ECIxpress.', 'Paid from the ECIxpress wallet.')], [66, 76, L('Programar', 'Schedule'), L('Franjas de recogida.', 'Pickup slots.')]] },
          { id: 'recarga', actor: BU, t: L('Recarga de billetera con Wompi', 'Topping up the wallet with Wompi'),
            d: L('La recarga admite Nequi, Daviplata, PSE, tarjeta, Bancolombia y QR. El saldo solo cambia cuando llega el webhook firmado de Wompi; en la grabación se usa el entorno de pruebas.', 'Top-ups support Nequi, Daviplata, PSE, card, Bancolombia and QR. The balance only changes when Wompi’s signed webhook arrives; the recording uses the sandbox.'),
            stack: ['Financial', 'Wompi'], spots: [[52, 34, L('Valor', 'Amount'), L('Montos rápidos o valor libre.', 'Quick amounts or a custom value.')], [52, 50, L('Método de pago', 'Payment method'), L('Seis medios disponibles.', 'Six methods available.')], [52, 67, L('Datos del medio', 'Method details'), L('Validados antes de enviar.', 'Validated before submitting.')]] },
          { id: 'chat', actor: VE, t: L('Pedidos de la tienda y chat', 'Store orders and chat'),
            d: L('El vendedor ve los pedidos de sus tiendas, los marca listos para retirar y conversa con cada comprador en un chat por pedido que se actualiza sin recargar.', 'The vendor sees the orders for their stores, marks them ready for pickup and talks to each buyer in a per-order chat that updates without reloading.'),
            stack: ['Socket.IO', L('Tiempo real', 'Real time')], spots: [[24, 45, L('Un chat por pedido', 'One chat per order'), L('Con mensajes del sistema, como un reembolso aprobado.', 'With system messages, such as an approved refund.')], [95, 28, L('Ver pedido', 'View order'), L('Acceso directo al detalle.', 'Shortcut to the details.')], [69, 89, L('Mensaje', 'Message'), L('Entrega en vivo al comprador.', 'Delivered live to the buyer.')]] },
          { id: 'qr', actor: BU, t: L('Código de retiro', 'Pickup code'),
            d: L('Cuando el pedido está listo, el comprador recibe un QR y un código corto para dictar. Ambos tienen vigencia; si vencen, el pedido se cancela sin reembolso.', 'When the order is ready, the buyer gets a QR code and a short code to read out. Both expire; if they do, the order is cancelled with no refund.'),
            stack: ['Fulfillment'], spots: [[20, 48, 'QR', L('Firmado y de un solo uso.', 'Signed and single-use.')], [27, 72, L('Código corto', 'Short code'), L('Para dictarlo en caja.', 'To read out at the counter.')], [38, 39, L('Vigencia', 'Validity'), L('Un proceso programado vence los códigos.', 'A scheduled job expires codes.')]] },
          { id: 'entrega', actor: VE, t: L('Validar y confirmar la entrega', 'Validating and confirming the handover'),
            d: L('En el centro de entregas, el vendedor escanea el QR o escribe el código. El servicio valida tienda, vigencia y uso previo; al confirmar, se libera el pago a la tienda.', 'In the delivery centre, the vendor scans the QR or types the code. The service checks the store, validity and prior use; on confirmation, payment is released to the store.'),
            stack: ['Fulfillment', 'Financial'], spots: [[16, 14, L('Escanear QR', 'Scan QR'), L('Con la cámara del dispositivo.', 'With the device camera.')], [11, 28, L('Código válido', 'Valid code'), L('Tienda, pedido y vencimiento.', 'Store, order and expiry.')], [45, 50, L('Confirmar entrega', 'Confirm handover'), L('Idempotente: dos clics no entregan dos veces.', 'Idempotent: two clicks never deliver twice.')], [30, 70, L('Historial', 'History'), L('Entregas registradas por tienda.', 'Recorded handovers per store.')]] },
          { id: 'devolucion', actor: BU, t: L('Devolución con evidencia', 'Returns with evidence'),
            d: L('Después de recoger, el comprador puede pedir una devolución total o parcial con motivo y fotos. La tienda la aprueba o la rechaza y el reembolso vuelve a la billetera.', 'After pickup, the buyer can request a full or partial return with a reason and photos. The store approves or rejects it, and the refund goes back to the wallet.'),
            stack: ['Orders', 'Financial'], spots: [[53, 35, L('Total o parcial', 'Full or partial'), L('Products calcula el monto.', 'Products prices the return.')], [53, 53, L('Motivo', 'Reason'), L('Visible para la tienda.', 'Visible to the store.')], [40, 65, L('Fotos', 'Photos'), L('Hasta tres, opcionales.', 'Up to three, optional.')]] },
          { id: 'tiendas', actor: AD, t: L('Crear una tienda', 'Creating a store'),
            d: L('El administrador registra el punto de venta con tipo, ubicación en el mapa del campus, logo y banner. Al crearla, Identity publica el evento para el resto de servicios.', 'The administrator registers the point of sale with its type, campus map location, logo and banner. On creation, Identity publishes the event for the other services.'),
            stack: ['Identity', L('Eventos', 'Events')], spots: [[52, 40, L('Tipo de tienda', 'Store type'), L('Cafetería, papelería o restaurante.', 'Café, stationery or restaurant.')], [63, 48, L('Ubicación', 'Location'), L('Se elige sobre el mapa.', 'Picked on the map.')], [62, 66, L('Imagen', 'Images'), L('Logo y banner de la tienda.', 'Store logo and banner.')]] },
          { id: 'horarios', actor: VE, t: L('Horarios y cierres temporales', 'Opening hours and temporary closures'),
            d: L('La tienda define su horario por día con atajos y programa cierres temporales con fechas y motivo. Al vencer un cierre, la tienda vuelve a abrir sola.', 'The store sets hours per day with shortcuts and schedules temporary closures with dates and a reason. When a closure ends, the store reopens automatically.'),
            stack: ['Identity', L('Tareas programadas', 'Scheduled jobs')], spots: [[36, 18, L('Días', 'Days'), L('Lun–Vie, fin de semana o todos.', 'Mon–Fri, weekend or every day.')], [84, 27, L('Aplicar', 'Apply'), L('A los días seleccionados.', 'To the selected days.')], [52, 86, L('Cierres temporales', 'Temporary closures'), L('Desde, hasta y motivo.', 'From, to and reason.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido del producto', 'Product walkthrough'), L('Del mapa del campus a la entrega con QR.', 'From the campus map to a QR handover.'), L('Fragmentos de la plataforma desplegada, con los roles de comprador, vendedor y administrador. Los puntos señalan dónde mirar.', 'Footage of the deployed platform, across the buyer, vendor and administrator roles. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Inicio y mapa', 'Home and map')], [12, L('Tienda y menú', 'Store and menu')], [46, L('Productos en 3D', '3D products')], [96, L('Factura y pago', 'Invoice and payment')], [132, L('Mis pedidos', 'My orders')], [184, L('Vendedor y chat', 'Vendor and chat')], [240, L('Código QR', 'QR code')], [264, L('Entrega', 'Handover')], [300, L('Calificación y devolución', 'Rating and return')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('Un pedido de principio a fin.', 'One order from start to finish.'), L('Grabación de la plataforma desplegada: el comprador pide y paga, y la tienda prepara, entrega y procesa una devolución.', 'Recording of the deployed platform: the buyer orders and pays, and the store prepares, hands over and processes a return.'))}
 ${K.demo({ src: BASE + 'ex-demo.mp4', poster: BASE + 'ex-demo.webp', label: L('Recorrido completo de ECIxpress', 'ECIxpress full tour'), chapters: ch, note: L('Video sin audio, con cuentas de prueba y pagos en el entorno de pruebas de Wompi.', 'Video without sound, using test accounts and payments in Wompi’s sandbox.') })}`);
      }

      /* ---------------- 04 · Order lifecycle ---------------- */
      function lifecycle() {
        const S = states(L);
        const X = exits(L);
        return K.section('lifecycle', `${K.head('lifecycle', L('Ciclo del pedido', 'Order lifecycle'), L('Un pedido atraviesa cuatro servicios sin una transacción distribuida.', 'An order crosses four services without a distributed transaction.'), L('Orders lleva una máquina de estados; Products, Financial y Fulfillment responden con eventos. Elige un estado o un desvío para ver quién actúa.', 'Orders runs a state machine; Products, Financial and Fulfillment respond with events. Pick a state or a detour to see who acts.'))}
 <div class="ex-life ck-reveal" data-ex-life>
  <ol class="ex-states" role="list">${S.map((s, i) => `<li><button type="button" data-ex-st="${i}" aria-pressed="${i ? 'false' : 'true'}"><span class="ex-dot" aria-hidden="true"></span><code>${s.k}</code><small>${s.n}</small></button></li>`).join('')}</ol>
  <div class="ex-life-body">
   <div class="ex-panel" aria-live="polite" data-ex-panel></div>
   <div class="ex-exits"><h3>${L('Desvíos y compensaciones', 'Detours and compensations')}</h3>
    <div class="ex-exit-list">${X.map((x, i) => `<button type="button" class="ck-chip" data-ex-x="${i}" aria-pressed="false">${x.t}</button>`).join('')}</div>
    <p class="ex-cap">${L('Estados y reglas tomados de la máquina de estados del servicio de pedidos: 13 estados en total.', 'States and rules taken from the orders service state machine: 13 states in total.')}</p>
   </div>
  </div>
 </div>`);
      }

      /* ---------------- 05 · Architecture ---------------- */
      function arch() {
        const SV = [
          ['identity', 'Identity', L('usuarios · roles · tiendas', 'users · roles · stores'), 1, L('Usuarios sincronizados con Firebase, roles y permisos, tiendas, horarios, cierres temporales, personal y auditoría.', 'Users synced from Firebase, roles and permissions, stores, hours, temporary closures, staff and audit.')],
          ['products', 'Products', L('catálogo · stock · promos', 'catalogue · stock · promos'), 0, L('Catálogo, categorías, promociones y carrito. Cotiza el carrito de forma síncrona y reserva stock por eventos.', 'Catalogue, categories, promotions and cart. Quotes the cart synchronously and reserves stock through events.')],
          ['orders', 'Orders', L('estados · chat', 'states · chat'), 0, L('Máquina de estados del pedido, devoluciones y el chat por pedido en Socket.IO.', 'The order state machine, returns and the per-order Socket.IO chat.')],
          ['financial', 'Financial', L('billetera · pagos', 'wallet · payments'), 0, L('Billetera en centavos enteros, retención y liberación de pagos, comisiones, reembolsos y recargas con Wompi.', 'Wallet in whole cents, payment hold and release, commissions, refunds and Wompi top-ups.')],
          ['fulfillment', 'Fulfillment', L('QR · entregas', 'QR · handovers'), 1, L('Genera y valida el QR y el código corto, confirma entregas de forma idempotente, vence códigos y registra auditoría.', 'Generates and validates the QR and short code, confirms handovers idempotently, expires codes and keeps an audit log.')],
          ['notifications', 'Notifications', L('push · correo · WS', 'push · email · WS'), 0, L('Avisos dentro y fuera de la plataforma a partir de los eventos del bus.', 'Notices inside and outside the platform, driven by bus events.')],
          ['reporting', 'Reporting', L('métricas · auditoría', 'metrics · audit'), 0, L('Indicadores de ventas y operación para analistas y administradores.', 'Sales and operations indicators for analysts and administrators.')]
        ];
        const nodes = [
          { id: 'fb', x: 40, y: 60, w: 180, h: 90, c: 'extsys', center: 1, ic: 'key', t: 'Firebase Auth', d: L('correo y Google', 'email and Google'), i: { h: L('Proveedor de identidad', 'Identity provider'), p: L('Registro, inicio de sesión, recuperación de contraseña y verificación de correo. El frontend obtiene el token; el gateway lo verifica.', 'Sign-up, sign-in, password reset and email verification. The frontend gets the token; the gateway verifies it.') } },
          { id: 'web', x: 40, y: 250, w: 180, h: 100, c: 'client', center: 1, ic: 'grid', t: 'Frontend', d: ['React 19 · Vite', 'Static Web Apps'], i: { h: L('SPA por roles', 'Role-based SPA'), p: L('Comprador, vendedor, administrador y analista, con rutas protegidas y sockets para saldo, pedidos y chat.', 'Buyer, vendor, administrator and analyst, with protected routes and sockets for balance, orders and chat.') } },
          { id: 'gw', x: 280, y: 250, w: 190, h: 100, c: 'svc', center: 1, ic: 'shield', t: 'API Gateway', d: [L('auth · rate limit', 'auth · rate limit'), L('proxy REST y WS', 'REST and WS proxy')], i: { h: L('Una sola puerta', 'A single door'), p: L('Verifica el token de Firebase, limita a 60 solicitudes por minuto, borra los encabezados x-user-* del cliente e inyecta los verificados con un correlation-id.', 'Verifies the Firebase token, limits requests to 60 per minute, strips client x-user-* headers and injects the verified ones with a correlation id.') } },
          { id: 'redis', x: 280, y: 60, w: 190, h: 90, c: 'ext', center: 1, ic: 'db', t: 'Redis', d: L('límites · caché 60 s', 'limits · 60 s cache'), i: { h: L('Estado compartido del gateway', 'Shared gateway state'), p: L('Contadores del rate limit y caché de identidad con TTL de 60 segundos para no consultar Identity en cada solicitud.', 'Rate-limit counters and an identity cache with a 60-second TTL, so Identity is not called on every request.') } },
          ...SV.map(([id, t, d, mine, p], k) => ({ id, x: 540, y: 50 + k * 68, w: 210, h: 56, c: mine ? 'focus' : 'svc', center: 1, t, d, i: { h: t + (mine ? L(' · trabajé aquí', ' · I worked here') : ''), p } })),
          { id: 'wompi', x: 850, y: 50, w: 200, h: 90, c: 'extsys', center: 1, ic: 'receipt', t: 'Wompi', d: L('recargas · webhook', 'top-ups · webhook'), i: { h: L('Pasarela de pagos', 'Payment gateway'), p: L('La tarjeta se tokeniza en el navegador y el saldo solo se mueve con el webhook firmado (SHA-256 sobre el cuerpo crudo).', 'Cards are tokenised in the browser and the balance only moves on the signed webhook (SHA-256 over the raw body).') } },
          { id: 'bus', x: 850, y: 240, w: 200, h: 110, c: 'svc', center: 1, ic: 'layers', t: 'Azure Service Bus', d: ['eciexpress_events', L('servicio.entidad.acción', 'service.entity.action')], i: { h: L('Un tópico compartido', 'One shared topic'), p: L('Cada servicio publica con outbox transaccional y consume con su suscripción. El sobre lleva correlationId, occurredAt e idempotencyKey; los duplicados se descartan.', 'Each service publishes through a transactional outbox and consumes through its subscription. The envelope carries correlationId, occurredAt and idempotencyKey; duplicates are discarded.') } }
        ];
        const yc = k => 50 + k * 68 + 28;
        const edges = [
          { a: 'web', b: 'fb', p: [[130, 250], [130, 150]] },
          { a: 'web', b: 'gw', p: [[220, 300], [280, 300]] },
          { a: 'gw', b: 'redis', p: [[375, 250], [375, 150]] },
          ...SV.map(([id], k) => ({ a: 'gw', b: id, p: [[470, 300], [505, 300], [505, yc(k)], [540, yc(k)]] })),
          ...SV.map(([id], k) => ({ a: id, b: 'bus', p: id === 'financial' ? [[750, yc(k) + 10], [800, yc(k) + 10], [800, 300], [850, 300]] : [[750, yc(k)], [800, yc(k)], [800, 300], [850, 300]] })),
          { a: 'financial', b: 'wompi', p: [[750, yc(3) - 12], [825, yc(3) - 12], [825, 95], [850, 95]] }
        ];
        const runtime = {
          id: 'runtime', name: L('Plataforma', 'Platform'), vb: [0, 0, 1090, 560], minw: 940,
          groups: [[520, 10, 250, 530, 'Azure Container Apps']],
          nodes, edges,
          legend: [['line', L('REST o eventos', 'REST or events')], ['focus', L('Servicios donde trabajé', 'Services I worked on')]],
          flows: [
            { n: L('Solicitud autenticada', 'Authenticated request'), path: ['fb', 'web', 'gw', 'identity'] },
            { n: L('Pedido y pago', 'Order and payment'), path: ['web', 'gw', 'orders', 'bus', 'financial', 'wompi'] },
            { n: L('Entrega confirmada', 'Confirmed handover'), path: ['fulfillment', 'bus', 'notifications'] }
          ],
          intro: { h: L('Siete servicios detrás de una puerta', 'Seven services behind one door'), p: L('El frontend solo habla con el gateway. Los servicios no comparten base de datos: consultan por REST cuando necesitan una respuesta inmediata y se coordinan por eventos para todo lo demás.', 'The frontend only talks to the gateway. Services share no database: they use REST when they need an immediate answer and coordinate through events for everything else.') },
          note: () => L('Cada servicio es NestJS con su propia base PostgreSQL, desplegado como Container App en Azure.', 'Each service is NestJS with its own PostgreSQL database, deployed as an Azure Container App.')
        };
        const deploy = {
          id: 'deploy', name: L('Despliegue', 'Deployment'), vb: [0, 0, 1200, 460], minw: 980,
          nodes: [
            { id: 'dev', x: 30, y: 180, w: 150, h: 90, c: 'person', center: 1, ic: 'user', t: L('Desarrollo', 'Developer'), d: L('push a main', 'push to main'), i: { h: L('Origen del cambio', 'Where a change starts'), p: L('Solo se despliega lo que llega a la rama principal y supera todas las fases del flujo.', 'Only what reaches the main branch and passes every stage of the workflow gets deployed.') } },
            { id: 'repo', x: 230, y: 180, w: 170, h: 90, c: 'client', center: 1, ic: 'box', t: 'GitHub', d: L('un repo por servicio', 'one repo per service'), i: { h: L('Diez repositorios', 'Ten repositories'), p: L('Gateway, siete servicios, frontend y documentación, cada uno con su propio flujo de GitHub Actions.', 'Gateway, seven services, frontend and documentation, each with its own GitHub Actions workflow.') } },
            { id: 'tf', x: 460, y: 40, w: 210, h: 80, c: 'svc', center: 1, ic: 'layers', t: 'Terraform', d: 'init · plan · apply', i: { h: L('Infraestructura como código', 'Infrastructure as code'), p: L('Un primer flujo crea los recursos de Azure: registro de contenedores, entorno de Container Apps, identidad administrada y Key Vault.', 'A first workflow creates the Azure resources: container registry, Container Apps environment, managed identity and Key Vault.') } },
            { id: 'ci', x: 460, y: 180, w: 210, h: 90, c: 'svc', center: 1, ic: 'check', t: L('Build y pruebas', 'Build and tests'), d: L('dependencias · build · tests', 'deps · build · tests'), i: { h: L('Integración continua', 'Continuous integration'), p: L('Instala dependencias, compila y ejecuta las pruebas automatizadas; si algo falla, no hay despliegue.', 'Installs dependencies, builds and runs the automated tests; if anything fails, nothing is deployed.') } },
            { id: 'cd', x: 460, y: 330, w: 210, h: 90, c: 'svc', center: 1, ic: 'cloud', t: L('Despliegue', 'Deploy'), d: L('OIDC · imagen Docker', 'OIDC · Docker image'), i: { h: L('Entrega continua', 'Continuous delivery'), p: L('Inicia sesión en Azure con OIDC, sin secretos de larga duración, construye la imagen, la publica y crea una nueva revisión.', 'Signs in to Azure with OIDC, without long-lived secrets, builds the image, pushes it and creates a new revision.') } },
            { id: 'acr', x: 730, y: 330, w: 200, h: 90, c: 'ext', center: 1, ic: 'db', t: 'Container Registry', d: L('imágenes por servicio', 'images per service'), i: { h: 'Azure Container Registry', p: L('Guarda las imágenes versionadas de cada servicio.', 'Stores the versioned images of each service.') } },
            { id: 'aca', x: 730, y: 180, w: 200, h: 90, c: 'focus', center: 1, ic: 'grid', t: 'Container Apps', d: L('gateway + 7 servicios · revisiones', 'gateway + 7 services · revisions'), i: { h: L('Entorno de ejecución', 'Runtime environment'), p: L('El gateway y los siete servicios corren como Container Apps; cada despliegue crea una revisión nueva.', 'The gateway and the seven services run as Container Apps; each deployment creates a new revision.') } },
            { id: 'mi', x: 990, y: 180, w: 180, h: 90, c: 'ext', center: 1, ic: 'key', t: 'Managed Identity', d: L('sin credenciales en código', 'no credentials in code'), i: { h: L('Identidad administrada', 'Managed identity'), p: L('Los servicios se autentican ante Azure sin contraseñas en el código ni en variables.', 'Services authenticate to Azure with no passwords in code or variables.') } },
            { id: 'kv', x: 990, y: 330, w: 180, h: 90, c: 'extsys', center: 1, ic: 'lock', t: 'Key Vault', d: L('secretos y variables', 'secrets and variables'), i: { h: 'Azure Key Vault', p: L('Secretos y variables de entorno leídos en tiempo de ejecución mediante la identidad administrada.', 'Secrets and environment variables read at runtime through the managed identity.') } }
          ],
          edges: [
            { a: 'dev', b: 'repo', p: [[180, 225], [230, 225]] },
            { a: 'repo', b: 'tf', p: [[315, 180], [315, 80], [460, 80]] },
            { a: 'repo', b: 'ci', p: [[400, 225], [460, 225]] },
            { a: 'ci', b: 'cd', p: [[565, 270], [565, 330]] },
            { a: 'cd', b: 'acr', p: [[670, 375], [730, 375]] },
            { a: 'acr', b: 'aca', p: [[830, 330], [830, 270]] },
            { a: 'tf', b: 'aca', p: [[670, 80], [830, 80], [830, 180]] },
            { a: 'aca', b: 'mi', p: [[930, 225], [990, 225]] },
            { a: 'mi', b: 'kv', p: [[1080, 270], [1080, 330]] }
          ],
          legend: [['line', L('Paso del flujo', 'Workflow step')], ['focus', L('Destino del despliegue', 'Deployment target')]],
          flows: [
            { n: L('Infraestructura', 'Infrastructure'), path: ['dev', 'repo', 'tf', 'aca'] },
            { n: L('Código de un servicio', 'A service’s code'), path: ['dev', 'repo', 'ci', 'cd', 'acr', 'aca', 'mi', 'kv'] }
          ],
          intro: { h: L('Dos flujos, un entorno', 'Two workflows, one environment'), p: L('Terraform crea la infraestructura; GitHub Actions construye, prueba y publica cada servicio como una nueva revisión.', 'Terraform creates the infrastructure; GitHub Actions builds, tests and ships each service as a new revision.') },
          note: () => L('Reconstruido a partir del diagrama de despliegue del equipo.', 'Rebuilt from the team’s deployment diagram.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Servicios independientes que se ponen de acuerdo por eventos.', 'Independent services that agree through events.'), L('Selecciona un componente para ver su responsabilidad o reproduce un flujo.', 'Select a component to see its responsibility, or play a flow.'))}
 ${K.arch([runtime, deploy])}`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const load = [[L('Duración', 'Duration'), '2 min 32 s'], [L('Usuarios virtuales', 'Virtual users'), '1 → 50 → 10'], [L('Solicitudes', 'Requests'), K.num(9864)], [L('Rendimiento', 'Throughput'), L('64,8 sol./s', '64.8 req/s')], [L('Latencia media', 'Mean latency'), L('51,78 ms', '51.78 ms')], [L('Mediana', 'Median'), L('9,65 ms', '9.65 ms')], [L('Percentil 95', '95th percentile'), L('237,51 ms', '237.51 ms')], [L('Checks exitosos', 'Checks passed'), L('95,83 %', '95.83%')]];
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('Una plataforma completa, validada como sistema.', 'A complete platform, validated as a system.'), L('Cifras del documento de calidad y del tablero del proyecto, medidas por el equipo.', 'Figures from the quality document and the project board, measured by the team.'))}
 ${K.metrics([[89, 0, '', L('endpoints evaluados en cinco rondas de integración, en los nueve componentes', 'endpoints evaluated in five integration rounds, across all nine components'), L('Integración', 'Integration')], [237.5, 1, '', L('ms de latencia en el percentil 95 con 50 usuarios virtuales concurrentes', 'ms latency at the 95th percentile with 50 concurrent virtual users'), L('Carga', 'Load')], [32, 0, '', L('historias de usuario terminadas de 32, en siete épicas, una por microservicio', 'user stories finished out of 32, in seven epics, one per microservice'), L('Alcance', 'Scope')], [0, 0, '', L('credenciales reales expuestas según Gitleaks; seis hallazgos eran ejemplos de documentación', 'real credentials exposed according to Gitleaks; six findings were documentation placeholders'), L('Seguridad', 'Security')]])}
 <div class="ex-res">
  <div class="ex-load ck-reveal"><h3>${L('Prueba de carga con k6', 'k6 load test')}</h3>
   <dl>${load.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
   <p class="ex-cap">${L('Las solicitudes fallidas llegaron al 16,7 %, por encima del umbral del 10 %. Todas vinieron del health check de Products, afectado por la conexión al bus en el entorno local; los demás endpoints respondieron al 100 %.', 'Failed requests reached 16.7%, above the 10% threshold. All of them came from the Products health check, affected by its bus connection in the local environment; every other endpoint responded 100%.')}</p>
  </div>
  <div class="ex-open ck-reveal"><h3>${L('Pendientes que quedaron documentados', 'Open items left documented')}</h3><ul>
   <li>${L('Restringir CORS en Fulfillment, Identity y Orders, que aceptaban cualquier origen en desarrollo.', 'Restrict CORS in Fulfillment, Identity and Orders, which accepted any origin in development.')}</li>
   <li>${L('Una limitación en el guard de autenticación de Identity cuando se llama sin pasar por el gateway.', 'A limitation in Identity’s auth guard when it is called without going through the gateway.')}</li>
   <li>${L('Dos subtareas de cierre: la ejecución automatizada de pruebas y un pentesting asistido por herramientas.', 'Two closing subtasks: automated test execution and a tool-assisted penetration test.')}</li></ul></div>
 </div>
 <aside class="ex-proj ck-reveal"><h3>${L('Proyección del modelo de negocio', 'Business model projection')}</h3>
  <p>${L('Escenario de la presentación final, no un resultado medido: 1.200 usuarios activos al día, comisión del 10 % a la tienda, recargo del 7,5 % en hora pico y una infraestructura en Azure estimada entre USD 565 y 637 al mes.', 'A scenario from the final presentation, not a measured result: 1,200 daily active users, a 10% store commission, a 7.5% peak-hour surcharge and Azure infrastructure estimated at USD 565–637 per month.')}</p></aside>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Una entrega no puede confirmarse dos veces', 'A handover cannot be confirmed twice'), heads,
            p: L('Un doble clic, un reintento de red o un evento repetido podían marcar dos veces la misma entrega y liberar dos veces el pago.', 'A double click, a network retry or a repeated event could confirm the same handover twice and release the payment twice.'),
            d: L('La confirmación es idempotente: si el pedido ya fue entregado, devuelve la entrega existente. Cada acción sensible queda en un registro de auditoría de solo escritura.', 'Confirmation is idempotent: if the order was already delivered, it returns the existing handover. Every sensitive action is written to an append-only audit log.'),
            w: L('En un sistema con reintentos, toda operación con dinero debe poder repetirse sin efectos.', 'In a system with retries, every operation involving money must be safe to repeat.') },
          { who: 'shared', t: L('El cambio de estado y su evento, juntos', 'A state change and its event, together'), heads,
            p: L('Si el servicio guarda el cambio y el bus no está disponible, el resto del sistema nunca se entera; si publica primero y la base falla, se entera de algo que no pasó.', 'If a service saves the change and the bus is down, the rest of the system never hears of it; if it publishes first and the database fails, it hears of something that never happened.'),
            d: L('El evento se inserta en una tabla outbox dentro de la misma transacción y un worker lo publica con reintentos. Implementé el outbox de Fulfillment y la propagación del correlationId en Identity.', 'The event is inserted into an outbox table in the same transaction and a worker publishes it with retries. I implemented Fulfillment’s outbox and correlationId propagation in Identity.'),
            w: L('La consistencia eventual funciona cuando nada se pierde en el camino.', 'Eventual consistency works when nothing is lost along the way.') },
          { who: 'shared', t: L('Validar el QR sin preguntarle a Orders', 'Validating the QR without asking Orders'), heads,
            p: L('Validar cada código consultando el servicio de pedidos acoplaba la entrega a su disponibilidad, justo en el momento de mayor afluencia.', 'Validating each code by calling the orders service tied handovers to its availability, right at the busiest moment.'),
            d: L('Fulfillment mantiene proyecciones locales de pedidos y personal construidas a partir de eventos, y responde errores tipificados como tienda equivocada, código vencido o ya utilizado.', 'Fulfillment keeps local projections of orders and staff built from events, and returns typed errors such as wrong store, expired code or already used.'),
            w: L('Un servicio que decide con sus propios datos sigue funcionando cuando los demás tardan.', 'A service that decides with its own data keeps working when the others are slow.') },
          { who: 'mine', t: L('Cambiar de ORM a mitad del proyecto', 'Switching ORM mid-project'), heads,
            p: L('Fulfillment empezó con Prisma mientras el resto del equipo estandarizaba TypeORM, lo que duplicaba convenciones de migraciones y repositorios.', 'Fulfillment started on Prisma while the rest of the team standardised on TypeORM, which duplicated migration and repository conventions.'),
            d: L('Migré el servicio a TypeORM con una migración base protegida para esquemas existentes, enums compartidos y repositorios reescritos, manteniendo synchronize desactivado.', 'I migrated the service to TypeORM with a baseline migration guarded for existing schemas, shared enums and rewritten repositories, keeping synchronize off.'),
            w: L('Alinearse pronto con el estándar del equipo cuesta menos que mantener dos.', 'Aligning early with the team’s standard costs less than maintaining two.') },
          { who: 'mine', t: L('Cierres temporales que se levantan solos', 'Temporary closures that end on their own'), heads,
            p: L('Una tienda cerrada por unos días no debía depender de que alguien recordara volver a abrirla.', 'A store closed for a few days should not depend on someone remembering to reopen it.'),
            d: L('Los cierres se programan con fechas y motivo; una tarea revisa los vencidos, reabre la tienda y publica el evento para que catálogo y notificaciones se actualicen.', 'Closures are scheduled with dates and a reason; a job checks expired ones, reopens the store and publishes the event so catalogue and notifications update.'),
            w: L('Si una regla de negocio tiene fecha de fin, el sistema debe hacerla cumplir.', 'If a business rule has an end date, the system should enforce it.') },
          { who: 'team', t: L('Confiar en el gateway', 'Trusting the gateway'), heads,
            p: L('Validar el JWT de Firebase en cada servicio repetía lógica y sumaba latencia en cada solicitud.', 'Validating the Firebase JWT in every service repeated logic and added latency to every request.'),
            d: L('El gateway verifica el token e inyecta x-user-id, x-user-role y x-correlation-id; los servicios leen esos encabezados. A cambio, la red interna debe estar aislada.', 'The gateway verifies the token and injects x-user-id, x-user-role and x-correlation-id; services read those headers. In exchange, the internal network must be isolated.'),
            w: L('Cada atajo de arquitectura tiene un costo que conviene escribir junto a la decisión.', 'Every architectural shortcut has a cost worth writing down next to the decision.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Consistencia entre servicios que fallan por separado.', 'Consistency across services that fail independently.'), L('Decisiones tomadas en los servicios donde trabajé y en la arquitectura que definimos como equipo.', 'Decisions made in the services I worked on and in the architecture we defined as a team.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['store', L('Tiendas, horarios y cierres', 'Stores, hours and closures'), L('Gestión de tiendas en Identity: creación y edición, horarios por día, cierres temporales con vencimiento programado, personal de la tienda y validación de quién puede operarla.', 'Store management in Identity: creation and editing, daily hours, temporary closures with scheduled expiry, store staff and checks on who may operate it.'), ['NestJS', 'Prisma']],
          ['user', L('Sesiones e identidad', 'Sessions and identity'), L('Sesiones de usuario, actualización de teléfono, motivo en los cambios de estado de cuentas y el sobre de eventos con correlationId.', 'User sessions, phone updates, a reason on account status changes and the event envelope with correlationId.'), ['Firebase', 'Outbox']],
          ['check', L('Servicio de entregas', 'Fulfillment service'), L('Base del servicio, entregas (confirmación, manual y fallida), confirmación idempotente, auditoría, endpoint del QR y proyección de pedidos.', 'Service foundation, handovers (confirmed, manual and failed), idempotent confirmation, audit, the QR endpoint and the order projection.'), ['NestJS', 'TypeORM']],
          ['layers', L('Mensajería confiable', 'Reliable messaging'), L('Outbox transaccional con worker y reintentos con espera creciente en Fulfillment, y la migración del servicio de Prisma a TypeORM.', 'A transactional outbox with a worker and backoff retries in Fulfillment, and the service’s migration from Prisma to TypeORM.'), ['Azure Service Bus']],
          ['key', L('Cuenta del usuario', 'User account'), L('Recuperación de contraseña y verificación de correo, registro con teléfono, y las secciones de perfil, pagos y seguridad.', 'Password reset and email verification, sign-up with phone, and the profile, payments and security sections.'), ['React', 'TypeScript']],
          ['grid', L('Pedidos y operación', 'Orders and operations'), L('Páginas de pedidos del comprador y del vendedor, modo vendedor en tiendas, rol de supervisor con asignación masiva de roles y el flujo de CI del frontend.', 'Buyer and vendor order pages, vendor mode in stores, a supervisor role with bulk role assignment and the frontend CI workflow.'), ['React', 'GitHub Actions']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Como desarrolladora full stack, repartí con Sebastián Ortega el frontend y los servicios de Identity, Fulfillment y Orders.', 'As a full-stack developer, I shared the frontend and the Identity, Fulfillment and Orders services with Sebastián Ortega.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('El gateway, la mensajería y el mantenimiento general de los servicios estuvieron a cargo principalmente de Sebastián Velásquez; la IA, los modelos 3D y el catálogo, de Esteban Aguilera; y la interfaz, de Marlio Charry junto a nosotros. La arquitectura, las convenciones de eventos y la documentación se definieron en conjunto, con planeación semanal y revisión del tutor.', 'The gateway, messaging and general service maintenance were led mainly by Sebastián Velásquez; the AI, 3D models and catalogue by Esteban Aguilera; and the interface by Marlio Charry together with us. The architecture, event conventions and documentation were defined together, with weekly planning and tutor reviews.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Documentación del proyecto.', 'Project documentation.'), '')}
 ${K.docs(window.EX_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Esteban Aguilera', 'Sebastián Ortega', 'Sebastián Velásquez', 'Marlio Charry', 'Alison Valderrama'])}
 ${K.links([['https://github.com/ECIEXPRESSV2', L('Organización en GitHub', 'GitHub organisation')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L } = K;
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });

      const life = root.querySelector('[data-ex-life]');
      if (!life) return;
      const S = states(L), X = exits(L);
      const panel = life.querySelector('[data-ex-panel]');
      const stBtns = [...life.querySelectorAll('[data-ex-st]')], xBtns = [...life.querySelectorAll('[data-ex-x]')];
      const actorL = L('Actúa', 'Acts'), evL = L('Eventos', 'Events');
      function showState(i) {
        const s = S[i];
        stBtns.forEach((b, k) => { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); b.parentNode.classList.toggle('is-done', k < i); b.parentNode.classList.remove('is-x'); });
        xBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
        panel.className = 'ex-panel';
        panel.innerHTML = `<span class="ex-kick">${L('Estado', 'State')} ${i + 1} / ${S.length}</span><h3><code>${s.k}</code> ${s.n}</h3><p>${s.d}</p><dl><div><dt>${actorL}</dt><dd>${s.who}</dd></div>${s.ev.length ? `<div><dt>${evL}</dt><dd>${s.ev.map(e => `<code>${e}</code>`).join(' ')}</dd></div>` : ''}</dl>`;
      }
      function showExit(j) {
        const x = X[j];
        stBtns.forEach((b, k) => { b.setAttribute('aria-pressed', 'false'); b.parentNode.classList.toggle('is-done', k < x.from); b.parentNode.classList.toggle('is-x', k === x.from); });
        xBtns.forEach((b, k) => b.setAttribute('aria-pressed', k === j ? 'true' : 'false'));
        panel.className = 'ex-panel is-x';
        panel.innerHTML = `<span class="ex-kick">${L('Desde', 'From')} <code>${S[x.from].k}</code> → <code>${x.to}</code></span><h3>${x.t}</h3><p>${x.d}</p><dl><div><dt>${L('Reembolso', 'Refund')}</dt><dd>${x.r}</dd></div>${x.ev ? `<div><dt>${evL}</dt><dd>${x.ev.map(e => `<code>${e}</code>`).join(' ')}</dd></div>` : ''}</dl>`;
      }
      stBtns.forEach((b, i) => K.on(b, 'click', () => showState(i)));
      xBtns.forEach((b, j) => K.on(b, 'click', () => showExit(j)));
      showState(0);
    }
  };

  function states(L) {
    return [
      { k: 'DRAFT', n: L('Carrito', 'Cart'), who: 'Orders · Products', ev: ['order.cart.created', 'products.cart.priced'], d: L('El comprador arma el carrito. Products cotiza cada línea de forma síncrona con precio, promociones y stock disponible.', 'The buyer builds the cart. Products quotes each line synchronously with price, promotions and available stock.') },
      { k: 'CREATED', n: L('Pedido creado', 'Order created'), who: 'Orders · Products', ev: ['order.order.created', 'product.inventory.reservation_confirmed'], d: L('El pedido se crea con una clave de idempotencia, para que un reintento no genere un pedido duplicado, y Products reserva el stock por eventos.', 'The order is created with an idempotency key, so a retry never creates a duplicate, and Products reserves the stock through events.') },
      { k: 'PENDING_PAYMENT', n: L('Esperando pago', 'Awaiting payment'), who: 'Financial', ev: ['financial.payment.processed'], d: L('Financial debita la billetera, pero deja el monto retenido: la tienda todavía no recibe nada.', 'Financial debits the wallet but keeps the amount on hold: the store receives nothing yet.') },
      { k: 'PAYMENT_APPROVED', n: L('Pago aprobado', 'Payment approved'), who: 'Orders', ev: ['order.payment.processed'], d: L('Orders registra el pago aprobado y avanza el pedido.', 'Orders records the approved payment and moves the order forward.') },
      { k: 'CONFIRMED', n: L('Confirmado', 'Confirmed'), who: 'Orders · Fulfillment', ev: ['order.order.confirmed', 'fulfillment.qr.generated'], d: L('Con el pedido confirmado, Fulfillment genera el QR y el código corto con su vigencia.', 'With the order confirmed, Fulfillment generates the QR and short code with their validity.') },
      { k: 'IN_PREPARATION', n: L('En preparación', 'Being prepared'), who: L('Vendedor', 'Vendor'), ev: [], d: L('La tienda prepara el pedido. Comprador y vendedor pueden conversar en el chat del pedido.', 'The store prepares the order. Buyer and vendor can talk in the order chat.') },
      { k: 'READY_FOR_PICKUP', n: L('Listo para retirar', 'Ready for pickup'), who: 'Orders · Notifications', ev: ['order.order.ready_for_pickup', 'fulfillment.qr.expiring_soon'], d: L('El comprador recibe el aviso y el código queda activo. Desde aquí ya no puede cancelar: la tienda ya preparó el pedido.', 'The buyer is notified and the code becomes active. From here they can no longer cancel: the store has already prepared the order.') },
      { k: 'DELIVERED', n: L('Entregado', 'Delivered'), who: 'Fulfillment · Financial', ev: ['fulfillment.delivery.confirmed', 'financial.payment.released'], d: L('La tienda valida el código y confirma la entrega. Solo entonces Financial libera el pago, descontando la comisión de la plataforma.', 'The store validates the code and confirms the handover. Only then does Financial release the payment, minus the platform commission.') }
    ];
  }

  function exits(L) {
    return [
      { t: L('Sin stock', 'Out of stock'), from: 1, to: 'FAILED', r: L('No aplica: aún no hay pago.', 'Not applicable: nothing has been paid.'), ev: ['product.inventory.reservation_rejected'], d: L('Si una línea no se puede reservar, Products lo informa y el pedido no avanza.', 'If a line cannot be reserved, Products reports it and the order does not move forward.') },
      { t: L('Pago fallido', 'Payment failed'), from: 2, to: 'FAILED', r: L('No aplica; la reserva de stock se compensa.', 'Not applicable; the stock reservation is compensated.'), ev: ['financial.payment.failed'], d: L('Si el débito falla, el pedido falla y el inventario reservado se libera.', 'If the debit fails, the order fails and the reserved stock is released.') },
      { t: L('Cancelación del comprador', 'Buyer cancels'), from: 4, to: 'CANCELLED', r: L('50 % del valor de los productos; el recargo de hora pico no se devuelve.', '50% of the product value; the peak-hour surcharge is not refunded.'), ev: ['order.order.cancelled'], d: L('El comprador puede cancelar antes de que el pedido esté listo. El reembolso parcial es automático.', 'The buyer can cancel before the order is ready. The partial refund is automatic.') },
      { t: L('QR vencido', 'QR expired'), from: 6, to: 'CANCELLED', r: L('Sin reembolso.', 'No refund.'), ev: ['fulfillment.qr.expired', 'order.order.cancelled'], d: L('Si nadie recoge el pedido antes de que venza el código, Fulfillment lo informa y Orders cancela el pedido.', 'If nobody collects the order before the code expires, Fulfillment reports it and Orders cancels the order.') },
      { t: L('Devolución', 'Return'), from: 7, to: 'RETURNED · PARTIALLY_RETURNED', r: L('Total o parcial, de vuelta a la billetera si la tienda aprueba.', 'Full or partial, back to the wallet if the store approves.'), ev: ['order.return.requested', 'financial.refund.issued'], d: L('Tras la entrega, el pedido pasa a RETURN_PENDING_APPROVAL hasta que la tienda revisa la evidencia y decide.', 'After handover, the order moves to RETURN_PENDING_APPROVAL until the store reviews the evidence and decides.') }
    ];
  }

  function mark() {
    return `<svg class="ex-mark" viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="exg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDDF65"/><stop offset=".5" stop-color="#FFCC4D"/><stop offset="1" stop-color="#FFB44D"/></linearGradient></defs><rect width="36" height="36" rx="10" fill="url(#exg)"/><path d="M9 11l7 7-7 7M18 11l7 7-7 7" fill="none" stroke="#78350F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
})();
