/* LogiFlow case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/logiflow/';
  window.CaseSpecs = window.CaseSpecs || {};

  window.CaseSpecs.logiflow = {
    base: BASE,
    cls: 'ck-lf',

    hero: K => `<img src="${BASE}lf-hero.webp" width="1600" height="836" alt="${K.L('Consola de despacho de LogiFlow: dos vehículos en línea sobre el mapa de Bogotá con sus rutas recalculadas y el registro de eventos en tiempo real', 'LogiFlow dispatch console: two vehicles online on the map of Bogotá with their recalculated routes and the real-time event log')}" fetchpriority="high" decoding="async">`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Recorrido', 'Walkthrough')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['realtime', L('Tiempo real', 'Real time')],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L } = K;
      return [problem(), walk(), demo(), arch(), realtime(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const hops = [['ev', L('Evento de tráfico', 'Traffic event')], ['n8n', 'n8n'], ['gw', 'Gateway'], ['opt', 'Optimizer · VROOM'], ['rd', 'Redis'], ['rt', 'Socket.io'], ['app', L('Consola y conductor', 'Console and driver')]];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Cuando cambia el tráfico, la ruta tiene que cambiar en segundos para todos.', 'When traffic changes, the route has to change within seconds for everyone.')}</h2>
   <p class="ck-lead ck-reveal">${L('En la logística de última milla, un cierre vial o un trancón invalidan la ruta planeada. El despachador y el conductor necesitan ver el mismo estado de la flota, y el recálculo no puede depender de que alguien lo pida a mano.', 'In last-mile logistics, a road closure or a jam makes the planned route useless. The dispatcher and the driver need to see the same fleet state, and recalculating cannot depend on someone asking for it.')}</p>
   <p class="ck-quote ck-reveal">${L('Del evento a la ruta nueva en el teléfono del conductor, en menos de cuatro segundos.', 'From the event to the new route on the driver’s phone, in under four seconds.')}</p>
  </div>
  <figure class="lf-hops ck-reveal" aria-label="${L('Camino crítico de una reoptimización', 'Critical path of a re-optimisation')}">
   <figcaption><span class="lf-dot" aria-hidden="true"></span>${L('Camino crítico', 'Critical path')}</figcaption>
   <ol>${hops.map(([k, t], i) => `<li class="lf-hop-${k}"><span>${String(i + 1).padStart(2, '0')}</span>${t}</li>`).join('')}</ol>
   <p>${L('Meta del proyecto: P95 ≤ 4 s', 'Project target: P95 ≤ 4 s')}</p>
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto del curso de Arquitecturas de Software de la Escuela Colombiana de Ingeniería (2026), desarrollado por un equipo de <strong>cuatro integrantes</strong> en diez sprints de Scrum.', 'A Software Architecture course project at Escuela Colombiana de Ingeniería (2026), developed by a team of <strong>four</strong> over ten Scrum sprints.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Construir una plataforma de gestión de flotas en la que un evento externo recalcule las rutas y el cambio llegue a la consola y a la app del conductor, cumpliendo metas de rendimiento, disponibilidad, seguridad y mantenibilidad.', 'Build a fleet management platform where an external event recalculates the routes and the change reaches the console and the driver app, meeting performance, availability, security and maintainability targets.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Construí el servicio en tiempo real que conecta el backend con los clientes (Socket.io, adaptador de Redis, salas, heartbeat y JWT en el handshake) y la consola de despacho en Angular, y participé en la experiencia de la app del conductor y en el despliegue del frontend.', 'I built the real-time service that connects the backend with the clients (Socket.io, the Redis adapter, rooms, heartbeat and JWT at the handshake) and the Angular dispatch console, and took part in the driver app experience and the frontend deployment.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('La plataforma quedó desplegada en Azure con el flujo completo funcionando. En pruebas de carga sobre producción sostuvo un <strong>P95 de 2,81 s con 50 usuarios concurrentes</strong> y 20,98 transacciones por segundo, y el canal en tiempo real rechaza todas las conexiones sin token.', 'The platform was deployed on Azure with the full flow working. In load tests against production it held a <strong>P95 of 2.81 s with 50 concurrent users</strong> and 20.98 transactions per second, and the real-time channel rejects every connection without a token.')}</p></div>
 </div>`);
      }

      /* ---------------- 02 · Walkthrough ---------------- */
      function walk() {
        const WEB = L('Consola web · Angular', 'Web console · Angular'), MOB = L('App del conductor · Ionic', 'Driver app · Ionic');
        const steps = [
          { id: 'consola', actor: WEB, t: L('La consola se conecta al canal en tiempo real', 'The console connects to the real-time channel'),
            d: L('Al iniciar sesión, la consola de despacho abre una conexión Socket.io con el JWT en el handshake y se une a la sala de la flota. Hasta que un vehículo reporta, la lista queda en espera.', 'After sign-in, the dispatch console opens a Socket.io connection with the JWT in the handshake and joins the fleet room. Until a vehicle reports, the list waits.'),
            stack: ['Socket.io', 'JWT', 'Google Maps'], spots: [[91, 7, 'Connected', L('Estado de la conexión WebSocket.', 'WebSocket connection status.')], [12, 21, L('Indicadores', 'Indicators'), L('En línea, offline y rutas del día.', 'Online, offline and today’s routes.')], [10, 33, L('Vehículos', 'Vehicles'), L('Vacío hasta la primera posición.', 'Empty until the first position.')], [11, 45, 'Room joined: fleet', L('El servidor confirma la sala.', 'The server confirms the room.')]] },
          { id: 'conductor', actor: MOB, t: L('El conductor inicia sesión y ve su ruta', 'The driver signs in and sees the route'),
            d: L('La app del conductor inicia sesión contra el gateway, se une a la sala de su vehículo y muestra sobre el mapa oscuro las paradas que tiene asignadas.', 'The driver app signs in through the gateway, joins its vehicle’s room and shows the assigned stops on the dark map.'),
            stack: ['Ionic', 'Capacitor', 'vehicle:<id>'], spots: [[60, 8, L('Paradas', 'Stops'), L('Paradas asignadas al vehículo.', 'Stops assigned to the vehicle.')], [42, 80, L('Ruta asignada', 'Route assigned'), L('Estado y avance de la ruta.', 'Route status and progress.')], [42, 89, 'Start', L('Empieza el recorrido.', 'Starts the trip.')], [60, 72, L('Recentrar', 'Recentre'), L('Sigue la posición del vehículo.', 'Follows the vehicle’s position.')]] },
          { id: 'gps', actor: WEB, t: L('Posiciones GPS en vivo', 'Live GPS positions'),
            d: L('Cada posición que envía el vehículo llega al servicio en tiempo real, que actualiza su heartbeat, guarda la última posición en Redis y la reenvía a la sala de la flota. Un vehículo que vuelve a reportar aparece como reconectado.', 'Every position the vehicle sends reaches the real-time service, which updates its heartbeat, caches the latest position in Redis and forwards it to the fleet room. A vehicle that reports again shows up as reconnected.'),
            stack: ['vehicle:position', 'Redis'], spots: [[5, 35, 'ABC-123', L('Latitud, longitud y velocidad.', 'Latitude, longitude and speed.')], [11, 57, L('Eventos en tiempo real', 'Real-time events'), L('Cada posición recibida.', 'Every position received.')], [9.5, 73, L('Reconectado', 'Reconnected'), L('vehicle:online al volver a reportar.', 'vehicle:online when it reports again.')], [60, 68, L('Marcador', 'Marker'), L('Se mueve con cada posición.', 'Moves with every position.')]] },
          { id: 'flota', actor: WEB, t: L('La flota completa en el mapa', 'The whole fleet on the map'),
            d: L('Con dos vehículos en línea, la consola intercala sus posiciones en el registro y mueve cada marcador por separado. Los indicadores superiores se recalculan con cada evento.', 'With two vehicles online, the console interleaves their positions in the log and moves each marker separately. The indicators at the top update with every event.'),
            stack: ['fleet'], spots: [[4, 21, L('2 en línea', '2 online'), L('Vehículos que reportan.', 'Vehicles reporting.')], [5, 48, 'DEF-456', L('Segundo vehículo.', 'Second vehicle.')], [72, 35, 'ABC-123', L('Al norte de la ciudad.', 'In the north of the city.')], [55, 77, 'DEF-456', L('Al sur de la ciudad.', 'In the south of the city.')], [10, 75, L('Registro', 'Log'), L('Posiciones intercaladas.', 'Interleaved positions.')]] },
          { id: 'reruta', actor: L('Backend · reoptimización', 'Backend · re-optimisation'), t: L('Un evento de tráfico recalcula las rutas', 'A traffic event recalculates the routes'),
            d: L('El evento entra por el webhook de n8n; el gateway pide la optimización por gRPC, el optimizador consulta VROOM y el predictor de congestión, guarda el resultado en Redis y la consola recibe route:update con la polilínea de cada vehículo.', 'The event comes in through the n8n webhook; the gateway asks for the optimisation over gRPC, the optimiser queries VROOM and the congestion predictor, stores the result in Redis and the console receives route:update with each vehicle’s polyline.'),
            stack: ['n8n', 'gRPC', 'VROOM', 'route:update'], spots: [[80, 42, L('Ruta de ABC-123', 'ABC-123’s route'), L('Seis paradas recalculadas.', 'Six stops recalculated.')], [60, 80, L('Ruta de DEF-456', 'DEF-456’s route'), L('Dibujada con los pasos recibidos.', 'Drawn from the steps received.')], [12, 82, 'route:update', L('Paradas y duración por vehículo.', 'Stops and duration per vehicle.')], [21, 21, L('Rutas hoy', 'Routes today'), L('Sube con cada ruta asignada.', 'Goes up with every route assigned.')], [94, 27, 'Fit All', L('Encuadra todas las rutas.', 'Frames every route.')]] },
          { id: 'notificacion', actor: MOB, t: L('El conductor recibe la nueva ruta', 'The driver receives the new route'),
            d: L('El mismo evento llega a la sala del vehículo: la app avisa que hay una ruta nueva, dibuja el recorrido y numera las paradas en el orden que calculó el optimizador.', 'The same event reaches the vehicle’s room: the app announces a new route, draws it and numbers the stops in the order the optimiser chose.'),
            stack: ['route:update', 'vehicle:<id>'], spots: [[45, 10, L('Nueva ruta asignada', 'New route assigned'), L('Aviso dentro de la app.', 'In-app notice.')], [51, 55, L('Vehículo', 'Vehicle'), L('Posición actual.', 'Current position.')], [41, 72, L('Paradas numeradas', 'Numbered stops'), L('Orden calculado por VROOM.', 'Order chosen by VROOM.')], [58, 80, '0/6', L('Avance de la ruta.', 'Route progress.')], [54, 93, L('Alertas', 'Alerts'), L('Contador de avisos.', 'Notice counter.')]] },
          { id: 'entrega', actor: MOB, t: L('Llegada y entrega en cada parada', 'Arrival and delivery at each stop'),
            d: L('El conductor marca la llegada y la entrega; la app emite stop:completed, la parada pasa a entregada y la siguiente queda activa. La consola recibe el mismo evento.', 'The driver marks arrival and delivery; the app emits stop:completed, the stop turns delivered and the next one becomes active. The console receives the same event.'),
            stack: ['stop:completed'], spots: [[41, 46, 'At stop', L('Estado de la parada.', 'Stop status.')], [58, 56, 'Delivered', L('Marca la parada como completada.', 'Marks the stop as completed.')], [44.5, 63, L('Parada activa', 'Active stop'), L('La que sigue en la ruta.', 'The next one on the route.')], [59, 78, L('Pendientes', 'Pending'), L('Siguientes paradas en orden.', 'Next stops in order.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido', 'Walkthrough'), L('Del despacho a la entrega, con la flota sincronizada.', 'From dispatch to delivery, with the fleet in sync.'), L('Fragmentos de la aplicación desplegada en Azure: la consola web y la app del conductor en un teléfono Android. Los puntos señalan dónde mirar.', 'Footage of the app deployed on Azure: the web console and the driver app on an Android phone. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Consola de despacho', 'Dispatch console')], [15, L('Inicio de sesión del conductor', 'Driver sign-in')], [34, L('Posiciones en vivo', 'Live positions')], [49, L('Ruta en la app', 'Route in the app')], [81, L('Flota completa', 'Whole fleet')], [94, L('Nueva ruta asignada', 'New route assigned')], [118, L('Reoptimización por tráfico', 'Traffic re-optimisation')], [136, L('Entregas', 'Deliveries')], [158, L('Seguimiento de la ruta', 'Following the route')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('La consola y el teléfono, lado a lado en el tiempo.', 'The console and the phone, side by side in time.'), L('Grabación de la plataforma desplegada, con cortes entre la consola web y la app del conductor.', 'Recording of the deployed platform, cutting between the web console and the driver app.'))}
 ${K.demo({ src: BASE + 'lf-demo.mp4', poster: BASE + 'lf-demo.webp', label: L('Demo completa de LogiFlow', 'LogiFlow full demo'), chapters: ch, note: L('Video sin audio. Se omitieron los tramos de inicio de sesión con cuentas personales y el perfil del conductor.', 'Video without sound. The sign-in segments with personal accounts and the driver profile were left out.') })}`);
      }

      /* ---------------- 04 · Architecture ---------------- */
      function arch() {
        const nodes = [
          { id: 'event', x: 40, y: 50, w: 160, h: 90, c: 'person', center: 1, ic: 'alert', t: L('Evento de tráfico', 'Traffic event'), d: 'webhook', i: { h: L('Fuente externa', 'External source'), p: L('Un incidente vial o de clima llega como webhook HTTPS. En la demo se dispara con un script reproducible.', 'A road or weather incident arrives as an HTTPS webhook. In the demo it is triggered with a reproducible script.') } },
          { id: 'admin', x: 40, y: 170, w: 160, h: 100, c: 'client', center: 1, ic: 'grid', t: L('Consola web', 'Web console'), d: ['Angular', 'Azure Storage'], i: { h: L('Consola de despacho', 'Dispatch console'), p: L('Aplicación Angular servida como sitio estático desde Azure Storage. Consume la API REST del gateway y escucha la sala fleet por WebSocket.', 'An Angular app served as a static site from Azure Storage. It uses the gateway’s REST API and listens to the fleet room over WebSocket.') } },
          { id: 'driver', x: 40, y: 380, w: 160, h: 100, c: 'client', center: 1, ic: 'phone', t: L('App del conductor', 'Driver app'), d: ['Ionic · Capacitor', 'Android'], i: { h: L('App móvil', 'Mobile app'), p: L('Envía posiciones GPS y cambios de parada, y recibe su ruta en la sala vehicle:<id>. Comparte modelos y cliente de socket con la consola en un monorepo.', 'Sends GPS positions and stop changes, and receives its route in the vehicle:<id> room. It shares models and the socket client with the console in a monorepo.') } },
          { id: 'nginx', x: 260, y: 45, w: 100, h: 445, c: 'ext', center: 1, ic: 'lock', t: 'Nginx', d: ['TLS', 'Let’s Encrypt'], i: { h: L('Entrada HTTPS', 'HTTPS ingress'), p: L('Único punto de entrada a la VM: /api va al gateway, /socket.io al servicio en tiempo real y /webhook a n8n.', 'The single entry point to the VM: /api goes to the gateway, /socket.io to the real-time service and /webhook to n8n.') } },
          { id: 'n8n', x: 400, y: 55, w: 200, h: 80, c: 'svc', center: 1, t: L('Automatización', 'Automation'), d: ['n8n · OpenClaw'], i: { h: 'n8n', p: L('Normaliza el evento, evalúa una matriz de riesgo, lo enriquece con Google Maps y lo envía al webhook del gateway con un JWT. OpenClaw despacha alertas multicanal.', 'Normalises the event, scores it on a risk matrix, enriches it with Google Maps and posts it to the gateway webhook with a JWT. OpenClaw dispatches multichannel alerts.') } },
          { id: 'gateway', x: 400, y: 165, w: 200, h: 100, c: 'svc', center: 1, t: 'Gateway', d: ['NestJS · Prisma', 'OAuth · JWT'], i: { h: L('API y orquestación', 'API and orchestration'), p: L('API REST con autenticación local y Google OAuth, rotación de refresh tokens y guardas por rol. Responde 202 al webhook y orquesta la optimización en segundo plano.', 'REST API with local and Google OAuth sign-in, refresh-token rotation and role guards. It answers the webhook with 202 and orchestrates the optimisation in the background.') } },
          { id: 'pg', x: 400, y: 295, w: 200, h: 60, c: 'ext', center: 1, t: 'PostgreSQL 16', d: L('usuarios · vehículos · paradas', 'users · vehicles · stops'), i: { h: L('Datos persistentes', 'Persistent data'), p: L('Usuarios, refresh tokens con hash, tokens de dispositivo, vehículos y paradas, a través de Prisma.', 'Users, hashed refresh tokens, device tokens, vehicles and stops, through Prisma.') } },
          { id: 'realtime', x: 400, y: 385, w: 200, h: 90, c: 'focus', center: 1, t: 'Realtime', d: ['Socket.io', L('salas · heartbeat', 'rooms · heartbeat')], i: { h: L('Servicio en tiempo real', 'Real-time service'), p: L('Valida el JWT en el handshake, organiza las salas fleet y vehicle:<id>, difunde posiciones, rutas, estados y paradas completadas, y detecta vehículos offline.', 'Validates the JWT at the handshake, organises the fleet and vehicle:<id> rooms, broadcasts positions, routes, statuses and completed stops, and detects offline vehicles.') } },
          { id: 'vroom', x: 700, y: 50, w: 220, h: 70, c: 'ext', center: 1, t: 'VROOM', d: L('solver de rutas', 'route solver'), i: { h: L('Problema de ruteo', 'Routing problem'), p: L('Motor de código abierto que resuelve el ruteo de vehículos con paradas y ventanas de tiempo.', 'An open-source engine that solves vehicle routing with stops and time windows.') } },
          { id: 'opt', x: 700, y: 175, w: 220, h: 85, c: 'svc', center: 1, t: 'Optimizer', d: ['gRPC :50051'], i: { h: L('Servicio de optimización', 'Optimisation service'), p: L('Servidor gRPC que arma la matriz de tiempos, aplica los multiplicadores de congestión, llama a VROOM y guarda la ruta en Redis.', 'A gRPC server that builds the time matrix, applies the congestion multipliers, calls VROOM and stores the route in Redis.') } },
          { id: 'ai', x: 700, y: 295, w: 220, h: 70, c: 'svc', center: 1, t: L('Predictor de congestión', 'Congestion predictor'), d: 'Python · Flask', i: { h: 'AI Predictor', p: L('Ajusta la duración según corredor y hora de salida (Autopista Norte, Calle 80, Carrera 7). El optimizador lo llama detrás de un circuit breaker.', 'Adjusts durations by corridor and departure time (Autopista Norte, Calle 80, Carrera 7). The optimiser calls it behind a circuit breaker.') } },
          { id: 'redis', x: 700, y: 490, w: 220, h: 100, c: 'ext', center: 1, ic: 'db', t: 'Redis 7', d: ['pub/sub · cache', 'route:vehicle:<id>'], i: { h: L('Estado compartido', 'Shared state'), p: L('Adaptador de Socket.io para varias instancias, caché de la última posición GPS y la ruta activa de cada vehículo.', 'Socket.io adapter for multiple instances, a cache of the latest GPS position and each vehicle’s active route.') } },
          { id: 'maps', x: 1000, y: 185, w: 210, h: 95, c: 'extsys', center: 1, ic: 'pin', t: 'Google Maps', d: 'Routes API', i: { h: L('Matriz de tiempos', 'Time matrix'), p: L('Tiempos reales entre paradas para el optimizador, con una matriz simulada como respaldo.', 'Real travel times between stops for the optimiser, with a simulated matrix as a fallback.') } },
          { id: 'oauth', x: 1000, y: 55, w: 210, h: 100, c: 'extsys', center: 1, ic: 'key', t: 'Google OAuth 2.0', d: L('inicio de sesión', 'sign-in'), i: { h: L('Identidad', 'Identity'), p: L('Inicio de sesión con Google para la consola, la app móvil y la web; una lista blanca define quién entra como administrador.', 'Google sign-in for the console, the mobile app and the web; an allow-list decides who signs in as an administrator.') } }
        ];
        const edges = [
          { a: 'event', b: 'nginx', p: [[200, 95], [260, 95]] },
          { a: 'admin', b: 'nginx', p: [[200, 220], [260, 220]] },
          { a: 'driver', b: 'nginx', p: [[200, 430], [260, 430]] },
          { a: 'nginx', b: 'n8n', p: [[360, 95], [400, 95]] },
          { a: 'nginx', b: 'gateway', p: [[360, 220], [400, 220]] },
          { a: 'nginx', b: 'realtime', p: [[360, 430], [400, 430]] },
          { a: 'n8n', b: 'gateway', p: [[500, 135], [500, 165]] },
          { a: 'gateway', b: 'pg', p: [[500, 265], [500, 295]] },
          { a: 'gateway', b: 'opt', p: [[600, 215], [700, 215]] },
          { a: 'gateway', b: 'oauth', p: [[560, 165], [560, 150], [980, 150], [980, 105], [1000, 105]] },
          { a: 'gateway', b: 'realtime', p: [[600, 250], [635, 250], [635, 415], [600, 415]] },
          { a: 'opt', b: 'vroom', p: [[810, 175], [810, 120]] },
          { a: 'opt', b: 'ai', p: [[810, 260], [810, 295]] },
          { a: 'opt', b: 'maps', p: [[920, 215], [1000, 215]] },
          { a: 'opt', b: 'redis', p: [[920, 245], [945, 245], [945, 540], [920, 540]] },
          { a: 'realtime', b: 'redis', p: [[600, 460], [670, 460], [670, 540], [700, 540]] }
        ];
        const sys = {
          id: 'system', name: L('Sistema', 'System'), vb: [0, 0, 1240, 620], minw: 1000,
          groups: [[20, 8, 200, 604, L('Clientes y eventos', 'Clients and events')], [240, 8, 725, 604, L('Azure VM · Docker Compose', 'Azure VM · Docker Compose')], [985, 8, 240, 604, L('Servicios externos', 'External services')]],
          nodes, edges,
          legend: [['line', L('Llamada o evento', 'Call or event')], ['focus', L('Mi servicio principal', 'My main service')]],
          flows: [
            { n: L('Reoptimización por tráfico', 'Traffic re-optimisation'), path: ['event', 'nginx', 'n8n', 'gateway', 'opt', 'vroom', 'opt', 'redis', 'opt', 'gateway', 'realtime', 'nginx', 'driver'] },
            { n: L('Posición GPS en vivo', 'Live GPS position'), path: ['driver', 'nginx', 'realtime', 'redis', 'realtime', 'nginx', 'admin'] },
            { n: L('Inicio de sesión', 'Sign-in'), path: ['admin', 'nginx', 'gateway', 'oauth', 'gateway', 'pg'] }
          ],
          intro: { h: L('Nueve contenedores en una VM', 'Nine containers on one VM'), p: L('El backend corre con Docker Compose en una máquina virtual de Azure detrás de Nginx; la consola web se sirve desde Azure Storage. Terraform aprovisiona la red y la VM.', 'The backend runs with Docker Compose on an Azure virtual machine behind Nginx; the web console is served from Azure Storage. Terraform provisions the network and the VM.') },
          note: () => L('Reconstruido a partir de los diagramas de componentes y de despliegue del repositorio.', 'Rebuilt from the repository’s component and deployment diagrams.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Microservicios conectados por gRPC, Redis y WebSockets.', 'Microservices connected through gRPC, Redis and WebSockets.'), L('Selecciona un servicio para ver qué hace o reproduce un flujo.', 'Select a service to see what it does, or play a flow.'))}
 ${K.arch([sys])}`);
      }

      /* ---------------- 05 · Real-time channel ---------------- */
      function realtime() {
        const E = events(L);
        return K.section('realtime', `${K.head('realtime', L('Canal en tiempo real', 'Real-time channel'), L('Un contrato de eventos compartido por la consola y la app.', 'One event contract shared by the console and the app.'), L('Elige un evento para ver quién lo emite, a qué salas llega y qué hace el servicio con él.', 'Pick an event to see who emits it, which rooms it reaches and what the service does with it.'))}
 <div class="lf-rt ck-reveal" data-lf-rt>
  <div class="lf-ev-list" role="group" aria-label="${L('Eventos de Socket.io', 'Socket.io events')}">${E.map((e, i) => `<button type="button" data-lf-ev="${i}" aria-pressed="${i ? 'false' : 'true'}"><code>${e.n}</code><small>${e.from}</small></button>`).join('')}</div>
  <div class="lf-ev-panel" aria-live="polite" data-lf-evpanel></div>
 </div>
 <div class="lf-hb ck-reveal">
  <h3>${L('Detección de vehículos sin señal', 'Detecting vehicles without signal')}</h3>
  <div class="lf-hb-track" role="img" aria-label="${L('Línea de tiempo: la última posición llega en el segundo 0, el servicio revisa periódicamente y a los 15 segundos sin señal marca el vehículo como offline', 'Timeline: the last position arrives at second 0, the service checks periodically and after 15 seconds without signal marks the vehicle offline')}">
   <span class="lf-hb-bar"></span><span class="lf-hb-lim"></span>
   <span class="lf-hb-m is-start" style="left:0%"><b>0 s</b>${L('última posición', 'last position')}</span>
   <span class="lf-hb-m is-off" style="left:75%"><b>15 s</b>vehicle:offline</span>
   <span class="lf-hb-m is-end" style="left:100%"><b>+</b>${L('vuelve: vehicle:online', 'returns: vehicle:online')}</span>
  </div>
  <p class="lf-cap">${L('Cada posición actualiza un mapa en memoria con la hora del último reporte. Un temporizador revisa ese mapa cada pocos segundos: si pasan 15 s sin señal, emite vehicle:offline a la flota; con la siguiente posición emite vehicle:online. La consola cambia el color del marcador en ambos casos.', 'Every position updates an in-memory map with the time of the last report. A timer checks that map every few seconds: after 15 s without signal it emits vehicle:offline to the fleet; with the next position it emits vehicle:online. The console changes the marker colour in both cases.')}</p>
 </div>`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const LD = load();
        const att = [
          [L('Rendimiento', 'Performance'), L('P95 ≤ 4 s y ≥ 20 TPS', 'P95 ≤ 4 s and ≥ 20 TPS'), L('2,81 s y 20,98 TPS con 50 usuarios', '2.81 s and 20.98 TPS with 50 users'), 'ok'],
          [L('Mantenibilidad', 'Maintainability'), L('Cobertura ≥ 80 %', 'Coverage ≥ 80%'), L('83,36 % backend (70 pruebas) · 80,49 % frontend (109)', '83.36% backend (70 tests) · 80.49% frontend (109)'), 'ok'],
          [L('Seguridad', 'Security'), L('Sin acceso anónimo ni entre roles', 'No anonymous or cross-role access'), L('100 % de conexiones sin token rechazadas, en menos de 5 ms', '100% of tokenless connections rejected, in under 5 ms'), 'ok'],
          [L('Disponibilidad', 'Availability'), '99,7 %', L('99,79 % calculado con los SLA de Azure; 96,83 % estimado para todo el sistema', '99.79% calculated from Azure SLAs; 96.83% estimated for the whole system'), 'calc']
        ];
        const lim = [
          L('Todo el backend corre en una sola VM: con 100 usuarios concurrentes la CPU se satura y fallan más de la mitad de las transacciones.', 'The whole backend runs on a single VM: with 100 concurrent users the CPU saturates and more than half of the transactions fail.'),
          L('Redis es un punto crítico sin réplica, y n8n guarda su estado en SQLite.', 'Redis is a critical point without a replica, and n8n stores its state in SQLite.'),
          L('Las pruebas de extremo a extremo entre la consola y la app siguen siendo manuales.', 'End-to-end tests between the console and the app are still manual.'),
          L('Si el JWT expira durante la sesión, el cliente tiene que reconectarse.', 'If the JWT expires during the session, the client has to reconnect.')
        ];
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('Medido contra producción, con el punto de quiebre a la vista.', 'Measured against production, with the breaking point in view.'), L('Pruebas de carga con JMeter sobre el backend desplegado en Azure: inicio de sesión y webhook que dispara todo el flujo, cuatro escenarios de cinco minutos.', 'JMeter load tests against the backend deployed on Azure: sign-in plus the webhook that triggers the whole flow, four five-minute scenarios.'))}
 ${K.metrics([[2.81, 2, ' s', L('P95 con 50 usuarios concurrentes; la meta era 4 s', 'P95 with 50 concurrent users; the target was 4 s'), 'JMeter'], [20.98, 2, '', L('transacciones por segundo en el punto óptimo, unas 1.259 por minuto', 'transactions per second at the optimal point, about 1,259 per minute'), 'JMeter'], [83, 0, '%', L('cobertura del backend con 70 pruebas; 80 % en el frontend con 109', 'backend coverage with 70 tests; 80% on the frontend with 109'), L('Pruebas', 'Tests')], [10, 0, '', L('sprints de Scrum y 245 puntos de historia', 'Scrum sprints and 245 story points'), 'Scrum']])}
 <div class="lf-load ck-reveal" data-lf-load>
  <div class="lf-load-head"><h3>${L('Explorador de carga', 'Load explorer')}</h3>
   <div class="lf-load-pick" role="group" aria-label="${L('Usuarios concurrentes', 'Concurrent users')}">${LD.map((d, i) => `<button type="button" class="ck-chip" data-lf-u="${i}" aria-pressed="${i === 2 ? 'true' : 'false'}">${d.u} ${L('usuarios', 'users')}</button>`).join('')}</div></div>
  <div class="lf-load-body">
   <div class="lf-bars" aria-hidden="true">${LD.map((d, i) => `<div class="lf-bar${d.err > 1 ? ' is-bad' : ''}" data-lf-bar="${i}"><span style="height:${Math.min(100, d.p95 / 60)}%"></span><b>${d.u}</b></div>`).join('')}<i class="lf-target" style="bottom:calc(26px + (100% - 26px) * ${(4000 / 6000).toFixed(4)})"><em>${L('meta 4 s', '4 s target')}</em></i></div>
   <dl class="lf-load-panel" aria-live="polite" data-lf-loadpanel></dl>
  </div>
  <p class="lf-cap">${L('Altura de cada barra: P95 en milisegundos. La línea marca la meta de 4 segundos.', 'Bar height: P95 in milliseconds. The line marks the 4-second target.')}</p>
 </div>
 <div class="lf-res">
  <div class="lf-att ck-reveal"><h3>${L('Atributos de calidad', 'Quality attributes')}</h3>
   <table><thead><tr><th scope="col">${L('Atributo', 'Attribute')}</th><th scope="col">${L('Meta', 'Target')}</th><th scope="col">${L('Resultado', 'Result')}</th></tr></thead>
   <tbody>${att.map(([a, t, r, k]) => `<tr><th scope="row">${a}</th><td>${t}</td><td><span class="lf-st st-${k}">${k === 'ok' ? L('Medido', 'Measured') : L('Calculado', 'Calculated')}</span> ${r}</td></tr>`).join('')}</tbody></table>
   <p class="lf-cap">${L('La disponibilidad es un cálculo en serie a partir de los SLA publicados de Blob Storage, IP pública y la VM, no una medición de tiempo en línea.', 'Availability is a series calculation from the published SLAs of Blob Storage, the public IP and the VM, not a measurement of uptime.')}</p></div>
  <div class="lf-lim ck-reveal"><h3>${L('Limitaciones documentadas', 'Documented limitations')}</h3><ul>${lim.map(x => `<li>${x}</li>`).join('')}</ul>
   <p class="lf-cap">${L('Trabajo futuro propuesto: balanceador de carga, PostgreSQL administrado, Redis en clúster, trazas con OpenTelemetry y pruebas E2E automatizadas.', 'Proposed future work: a load balancer, managed PostgreSQL, clustered Redis, tracing with OpenTelemetry and automated E2E tests.')}</p></div>
 </div>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Autenticar la conexión, no cada mensaje', 'Authenticate the connection, not each message'), heads,
            p: L('Cada vehículo envía posiciones cada pocos segundos. Validar un token en cada mensaje sumaba latencia y código repetido en todos los manejadores.', 'Every vehicle sends positions every few seconds. Validating a token on each message added latency and repeated code in every handler.'),
            d: L('Un middleware de Socket.io valida el JWT una sola vez durante el handshake con el mismo secreto del gateway y adjunta el usuario y el rol al socket. Las pruebas cubren el rechazo de conexiones sin token o con un token inválido.', 'A Socket.io middleware validates the JWT once during the handshake with the gateway’s secret and attaches the user and role to the socket. Tests cover rejecting connections with no token or an invalid one.'),
            w: L('La conexión persistente y cifrada es la frontera de confianza.', 'The persistent, encrypted connection is the trust boundary.') },
          { who: 'mine', t: L('Salas por audiencia', 'Rooms by audience'), heads,
            p: L('El despachador necesita toda la flota y el conductor solo su vehículo. Difundir todo a todos expone datos y gasta ancho de banda móvil.', 'The dispatcher needs the whole fleet and the driver only their vehicle. Broadcasting everything to everyone exposes data and wastes mobile bandwidth.'),
            d: L('Dos tipos de sala: fleet para la consola y vehicle:<id> para cada conductor. Cada evento se emite a las dos, así la consola ve todo y cada teléfono solo lo suyo.', 'Two kinds of room: fleet for the console and vehicle:<id> for each driver. Every event goes to both, so the console sees everything and each phone only its own.'),
            w: L('El diseño de salas también es control de acceso.', 'Room design is also access control.') },
          { who: 'mine', t: L('Vehículos que se desconectan sin avisar', 'Vehicles that drop without notice'), heads,
            p: L('Un teléfono que pierde señal no siempre cierra el socket, y la consola seguía mostrándolo en línea.', 'A phone that loses signal does not always close the socket, and the console kept showing it online.'),
            d: L('Un mapa en memoria guarda la hora del último reporte y un revisor periódico marca offline a los 15 s sin señal; la siguiente posición lo devuelve a online. Se probó con temporizadores simulados en Jest.', 'An in-memory map keeps the time of the last report and a periodic checker marks a vehicle offline after 15 s without signal; the next position brings it back online. It was tested with fake timers in Jest.'),
            w: L('En tiempo real, el silencio también es un evento.', 'In real time, silence is an event too.') },
          { who: 'mine', t: L('La ruta viaja completa hasta el cliente', 'The route travels complete to the client'), heads,
            p: L('Para dibujar la ruta, la consola tenía que pedir los detalles al gateway después de cada actualización.', 'To draw the route, the console had to ask the gateway for the details after every update.'),
            d: L('route:update incluye los pasos con latitud y longitud, y la consola dibuja la polilínea directamente con Google Maps.', 'route:update carries the steps with latitude and longitude, and the console draws the polyline directly with Google Maps.'),
            w: L('Un evento bien diseñado ahorra una petición.', 'A well-designed event saves a request.') },
          { who: 'shared', t: L('Redis Pub/Sub entre gateway y tiempo real', 'Redis Pub/Sub between gateway and real time'), heads,
            p: L('Una llamada HTTP directa del gateway al servicio en tiempo real solo llega a una instancia, y deja de funcionar al escalar.', 'A direct HTTP call from the gateway to the real-time service only reaches one instance, and stops working once it scales.'),
            d: L('Redis Pub/Sub, a través del adaptador de Socket.io, reparte cada evento entre todas las instancias suscritas.', 'Redis Pub/Sub, through the Socket.io adapter, spreads every event across all subscribed instances.'),
            w: L('A cambio, Redis se vuelve un punto crítico que hay que replicar.', 'In exchange, Redis becomes a critical point that needs replication.') },
          { who: 'shared', t: L('Un monorepo con contratos compartidos', 'A monorepo with shared contracts'), heads,
            p: L('La consola y la app consumen los mismos endpoints y eventos; con tipos duplicados, un cambio en el backend rompe uno de los dos en ejecución.', 'The console and the app use the same endpoints and events; with duplicated types, a backend change breaks one of them at runtime.'),
            d: L('Un monorepo con librerías compartidas de modelos, socket, autenticación y mapas: las interfaces se definen una vez y el compilador detecta los cambios de contrato.', 'A monorepo with shared model, socket, auth and map libraries: interfaces are defined once and the compiler catches contract changes.'),
            w: L('El tipo compartido es la documentación que no se desactualiza.', 'A shared type is documentation that does not go stale.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Tiempo real sin perder control.', 'Real time without losing control.'), L('Decisiones tomadas en el servicio en tiempo real y en la arquitectura acordada con el equipo.', 'Decisions made in the real-time service and in the architecture agreed with the team.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['bolt', L('Servicio en tiempo real', 'Real-time service'), L('Servidor Socket.io con Express y adaptador de Redis, salas fleet y vehicle, difusión de posiciones, estados, rutas y paradas completadas, y detección offline/online.', 'Socket.io server with Express and the Redis adapter, fleet and vehicle rooms, broadcasting of positions, statuses, routes and completed stops, and offline/online detection.'), ['Socket.io', 'Redis', 'Node.js']],
          ['lock', L('Seguridad del canal y acceso', 'Channel security and access'), L('Validación del JWT en el handshake, guardas por rol y redirección en Angular, y el enrutamiento de Google OAuth para la consola, la app y la web.', 'JWT validation at the handshake, role guards and redirection in Angular, and Google OAuth routing for the console, the app and the web.'), ['JWT', 'OAuth 2.0']],
          ['grid', L('Consola de despacho', 'Dispatch console'), L('Mapa oscuro centrado en Bogotá, marcadores y polilíneas, servicio de socket con observables, lista de vehículos, registro de eventos, estados de carga, vacío y error con reconexión.', 'A dark map centred on Bogotá, markers and polylines, a socket service with observables, the vehicle list, the event log, and loading, empty and error states with reconnection.'), ['Angular', 'Google Maps']],
          ['phone', L('Experiencia del conductor', 'Driver experience'), L('Mejoras en la app móvil: mapa oscuro, navegación en cuatro pestañas, perfil del vehículo, direcciones reales, cierre de paradas y seguimiento del mapa, con un sistema de diseño común a la web.', 'Improvements to the mobile app: dark map, four-tab navigation, vehicle profile, real addresses, stop completion and map following, with a design system shared with the web.'), ['Ionic', 'Capacitor']],
          ['check', L('Pruebas del tiempo real', 'Real-time tests'), L('Suite de Jest para salas, posiciones, estados, rutas, detección offline con temporizadores simulados y rechazo de conexiones no autorizadas, más un simulador de vehículos.', 'A Jest suite for rooms, positions, statuses, routes, offline detection with fake timers and rejection of unauthorised connections, plus a vehicle simulator.'), ['Jest']],
          ['cloud', L('Despliegue y documentación', 'Deployment and documentation'), L('CI/CD del frontend hacia Azure, configuración de entornos de producción y el documento de arquitectura de la segunda entrega con los resultados de carga.', 'Frontend CI/CD to Azure, production environment configuration and the second-release architecture document with the load results.'), ['Azure', 'GitHub Actions']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Me encargué del tiempo real de punta a punta: del servicio Socket.io a lo que ven la consola y el conductor.', 'I owned real time end to end: from the Socket.io service to what the console and the driver see.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('El gateway, el optimizador con VROOM, el predictor de congestión, la automatización con n8n y la infraestructura con Terraform los construyeron los demás integrantes. Las decisiones de arquitectura, la planeación de los sprints, las pruebas de carga, el artículo y la presentación fueron trabajo conjunto de los cuatro.', 'The gateway, the VROOM optimiser, the congestion predictor, the n8n automation and the Terraform infrastructure were built by the other team members. The architecture decisions, sprint planning, load tests, paper and presentation were joint work by the four of us.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Documentación del proyecto.', 'Project documentation.'), '')}
 ${K.docs(window.LF_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Andersson Sánchez', 'Cristian Pedraza', 'Juan Sebastián Ortega'])}
 ${K.links([['https://github.com/Logiflow-Gavilanes-ECI', L('Organización en GitHub', 'GitHub organisation')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L } = K;
      const back = root.querySelector('[data-back]');
      if (back) K.on(back, 'click', () => { const b = document.querySelector('#case .cs-back'); if (b) b.click(); else location.hash = '#work'; });

      /* Real-time events */
      const rt = root.querySelector('[data-lf-rt]');
      if (rt) {
        const E = events(L), btns = [...rt.querySelectorAll('[data-lf-ev]')], panel = rt.querySelector('[data-lf-evpanel]');
        const show = i => {
          const e = E[i];
          btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
          panel.innerHTML = `<span class="lf-kick">${e.from} → ${e.to}</span><h3><code>${e.n}</code></h3><p>${e.d}</p><dl><div><dt>${L('Salas', 'Rooms')}</dt><dd>${e.rooms.map(r => `<code>${r}</code>`).join(' ')}</dd></div><div><dt>${L('Datos', 'Payload')}</dt><dd>${e.data.map(r => `<code>${r}</code>`).join(' ')}</dd></div></dl>`;
        };
        btns.forEach((b, i) => K.on(b, 'click', () => show(i)));
        show(0);
      }

      /* Load explorer */
      const ld = root.querySelector('[data-lf-load]');
      if (ld) {
        const D = load(), btns = [...ld.querySelectorAll('[data-lf-u]')], bars = [...ld.querySelectorAll('[data-lf-bar]')], panel = ld.querySelector('[data-lf-loadpanel]');
        const n = (v, d) => K.num ? K.num(v, d) : v.toFixed(d);
        const show = i => {
          const d = D[i];
          btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
          bars.forEach((b, k) => b.classList.toggle('is-on', k === i));
          panel.innerHTML = `<div><dt>${L('Usuarios concurrentes', 'Concurrent users')}</dt><dd>${d.u}</dd></div><div><dt>TPS</dt><dd>${n(d.tps, 2)}${d.u === 100 ? ' *' : ''}</dd></div><div><dt>P95</dt><dd>${n(d.p95, 0)} ms</dd></div><div><dt>${L('Errores', 'Errors')}</dt><dd>${K.pct(d.err, 2)}</dd></div><div class="lf-diag lf-diag-${d.k}"><dt>${L('Diagnóstico', 'Diagnosis')}</dt><dd>${d.s}</dd></div>${d.u === 100 ? `<p>${L('* TPS efectivo, descontando las transacciones fallidas.', '* Effective TPS, excluding failed transactions.')}</p>` : ''}`;
        };
        btns.forEach((b, i) => K.on(b, 'click', () => show(i)));
        show(2);
      }

      function load() {
        return [
          { u: 10, tps: 19.91, p95: 674, err: 0, k: 'ok', s: L('Saludable', 'Healthy') },
          { u: 25, tps: 21.10, p95: 1546, err: 0, k: 'ok', s: L('Saludable', 'Healthy') },
          { u: 50, tps: 20.98, p95: 2812, err: 0.02, k: 'best', s: L('Óptimo estable', 'Stable optimum') },
          { u: 100, tps: 9.69, p95: 5245, err: 51.82, k: 'bad', s: L('Punto de quiebre: la VM se satura', 'Breaking point: the VM saturates') }
        ];
      }
    }
  };

  function load() {
    return [
      { u: 10, p95: 674, err: 0 }, { u: 25, p95: 1546, err: 0 }, { u: 50, p95: 2812, err: 0.02 }, { u: 100, p95: 5245, err: 51.82 }
    ];
  }

  function events(L) {
    const DRV = L('App del conductor', 'Driver app'), CON = L('Consola', 'Console'), SRV = 'Realtime', GW = 'Gateway', BOTH = L('Consola y conductor', 'Console and driver');
    return [
      { n: 'join:fleet', from: CON, to: SRV, rooms: ['fleet'], data: ['—'], d: L('La consola pide entrar a la sala de la flota y el servidor responde con joined. Desde ahí recibe todos los eventos de todos los vehículos.', 'The console asks to join the fleet room and the server replies with joined. From then on it receives every event from every vehicle.') },
      { n: 'join:vehicle', from: DRV, to: SRV, rooms: ['vehicle:<id>'], data: ['vehicleId'], d: L('La app del conductor entra a la sala de su vehículo, donde solo llegan su ruta, sus estados y sus paradas.', 'The driver app joins its vehicle’s room, where only its route, statuses and stops arrive.') },
      { n: 'vehicle:position', from: DRV, to: BOTH, rooms: ['fleet', 'vehicle:<id>'], data: ['vehicleId', 'lat', 'lng', 'speed'], d: L('El servicio valida la posición, actualiza el heartbeat, guarda la última posición en Redis y la reenvía. Si el vehículo estaba offline, emite antes vehicle:online.', 'The service validates the position, updates the heartbeat, caches the latest position in Redis and forwards it. If the vehicle was offline, it emits vehicle:online first.') },
      { n: 'route:update', from: GW, to: BOTH, rooms: ['fleet', 'vehicle:<id>'], data: ['stops', 'polyline', 'estimatedTime', 'totalDistance', 'eventType'], d: L('Cuando el optimizador termina, el gateway envía las rutas nuevas. El servicio normaliza cada paso con su dirección, latitud y longitud y lo emite por vehículo.', 'When the optimiser finishes, the gateway sends the new routes. The service normalises each step with its address, latitude and longitude and emits it per vehicle.') },
      { n: 'vehicle:status', from: DRV, to: BOTH, rooms: ['fleet', 'vehicle:<id>'], data: ['vehicleId', 'status', 'stopId'], d: L('Salida, llegada y entrega, validadas contra una lista de estados permitidos. El último estado queda en Redis para que una consola que se reconecta vea la situación actual.', 'Departure, arrival and delivery, checked against a list of allowed statuses. The latest status is kept in Redis so a console that reconnects sees the current situation.') },
      { n: 'stop:completed', from: DRV, to: BOTH, rooms: ['fleet', 'vehicle:<id>'], data: ['stopId', 'completedAt', 'vehicleId'], d: L('El conductor cierra una parada. El servicio descarta los mensajes sin identificador o sin hora y agrega la hora de emisión.', 'The driver closes a stop. The service drops messages without an id or a time and adds the emission time.') },
      { n: 'vehicle:offline', from: SRV, to: CON, rooms: ['fleet'], data: ['vehicleId'], d: L('Lo emite el propio servicio cuando un vehículo pasa 15 s sin reportar. La consola cambia el marcador y el contador de offline.', 'Emitted by the service itself when a vehicle goes 15 s without reporting. The console changes the marker and the offline counter.') }
    ];
  }
})();
