/* UrbanStyle case study, built on the shared case kit (assets/case-kit). */
(function () {
  'use strict';
  const BASE = 'assets/urbanstyle/';
  window.CaseSpecs = window.CaseSpecs || {};

  /* Weekly units per series (2023-02-26 to 2023-12-31) from outputs/task_b/export/predictions.csv:
     a = actual, l = LSTM, m = moving average. Indices 0-27 train, 28-35 validation, 36-43 test, 44 next week. */
  const SERIES = {
    'Clothing-Male': { a: [5,15,12,19,11,11,3,12,11,14,18,8,15,8,14,12,3,0,6,4,1,4,5,13,11,2,7,15,0,6,0,11,11,9,8,3,10,7,8,13,8,8,1,1,null], l: [6.84,6.36,6.56,6.6,6.93,6.85,6.66,6.06,6.15,6.25,6.49,6.98,6.61,6.78,6.45,6.54,6.61,5.98,5.43,5.4,5.25,5.06,5.21,5.28,5.9,6.21,5.78,5.82,6.25,5.58,5.65,5.22,5.58,6.02,6.09,6.16,5.72,5.9,5.85,5.88,6.3,6.17,6.11,5.59,5.16], m: [11.25,11,12.12,12.62,12.88,13.12,12.5,11.62,11,11.75,11.62,12.38,11,11.5,11.12,12.5,12.5,11.5,9.75,8.25,7.75,6,5.5,4.38,4.5,5.5,5.75,5.88,7.25,7.12,7.38,6.75,6.5,6.5,7.38,7.5,6,7.25,7.38,8.38,8.62,8.25,8.12,7.25,7] },
    'Clothing-Female': { a: [7,15,16,8,11,13,12,14,16,2,4,6,21,9,3,4,20,7,2,10,11,4,4,17,0,5,16,11,9,3,14,9,3,9,10,8,13,4,11,2,6,2,10,11,null], l: [7.65,7.75,8.24,8.55,8.48,8.51,8.54,8.51,8.64,8.78,8.25,7.97,7.86,8.4,8.44,8.13,7.96,8.39,8.26,7.96,8.16,8.16,7.95,7.87,8.33,7.83,7.82,8.32,8.3,8.37,8.08,8.28,8.25,7.94,8.11,8.14,8.12,8.39,8.1,8.22,7.89,7.81,7.64,7.86,8.15], m: [6.12,5.38,6.25,7.75,8.25,8.62,9.88,10.5,12,13.12,11.5,10,9.75,11,10.5,9.38,8.12,8.62,9.25,9,9.5,8.25,7.62,7.75,9.38,6.88,6.62,8.38,8.5,8.25,8.12,9.38,8.38,8.75,9.25,8.5,8.12,8.62,8.75,8.38,7.5,7.88,7,7,7.38] },
    'Beauty-Male': { a: [6,0,0,10,5,1,6,6,7,7,10,2,6,1,6,8,15,11,9,8,0,11,4,10,4,6,19,3,4,8,1,11,8,5,17,12,6,9,9,1,8,6,3,6,null], l: [8.39,8.25,7.64,7.19,7.58,7.56,7.37,7.61,7.6,7.73,7.88,8.1,7.73,7.74,7.39,7.46,7.75,8.3,8.5,8.46,8.35,7.65,7.95,7.71,7.96,7.86,7.76,8.55,8.07,7.87,7.99,7.39,7.89,8.01,7.83,8.54,8.59,8.3,8.35,8.21,7.66,7.83,7.77,7.52,7.68], m: [6.88,6.38,6,5.62,6.5,6.88,5.62,4.88,4.25,4.38,5.25,6.5,5.5,5.62,5.62,5.62,5.88,6.88,7.38,7.25,8,7.25,8.5,8.25,8.5,7.12,6.5,7.75,7.12,7.62,7.25,6.88,7,7.5,7.38,7.12,8.25,8.5,8.62,9.62,8.38,8.38,8.5,6.75,6] },
    'Beauty-Female': { a: [16,12,0,14,4,2,8,14,14,8,5,11,12,9,8,9,4,7,1,14,4,11,20,0,0,14,4,9,0,11,2,8,10,0,7,11,6,9,10,7,10,5,11,13,null], l: [6.1,6.71,6.83,6.24,6.69,6.25,5.85,6.16,6.52,6.89,6.81,6.5,6.58,6.69,6.66,6.62,6.58,6.22,6.21,5.82,6.37,6.18,6.45,7.2,6.39,5.92,6.43,6.01,6.31,5.93,6.2,5.93,6.08,6.42,5.85,6.06,6.36,6.22,6.45,6.58,6.42,6.57,6.32,6.5,6.78], m: [8,9.62,9.38,8.38,8.38,8.12,7.25,7.75,8.75,8.5,8,8.62,8.25,9.25,10.12,10.12,9.5,8.25,8.12,7.62,8,7,7.25,8.75,7.62,7.12,8,8.38,7.75,7.25,7.25,5,6,7.25,5.5,5.88,6.12,6.88,6.62,7.62,7.5,7.5,8.12,8.62,8.88] },
    'Electronics-Male': { a: [4,2,2,5,6,10,13,3,2,14,11,21,10,8,5,5,15,4,6,11,3,10,5,0,7,11,3,8,4,4,7,18,15,10,3,13,8,14,3,11,13,9,5,2,null], l: [8.97,8.59,8.22,7.98,7.96,8.13,8.54,8.99,8.62,8.28,8.79,8.87,9.63,9.56,9.22,8.84,8.43,8.93,8.6,8.55,8.85,8.37,8.67,8.52,7.98,8.24,8.56,8.31,8.57,8.36,8.16,8.35,9.07,9.43,9.38,8.88,9.02,8.82,9.12,8.75,8.86,9.13,8.97,8.77,8.32], m: [8,7.75,6.62,6.38,6.38,5.75,6,6.62,5.62,5.38,6.88,8,10,10.5,10.25,9.25,9.5,11.12,9.88,9.25,8,7.12,7.38,7.38,6.75,5.75,6.62,6.25,5.88,6,5.25,5.5,7.75,8.75,8.62,8.62,9.25,9.75,11,10.5,9.62,9.38,9.25,9.5,8.12] },
    'Electronics-Female': { a: [9,4,0,10,0,7,1,5,5,8,5,12,12,2,14,0,11,10,5,2,9,8,9,15,20,13,11,2,14,4,13,15,12,12,3,12,2,8,6,8,18,9,17,12,null], l: [8.99,9.03,8.55,8.29,8.78,8.3,8.56,8.37,8.37,8.53,8.73,8.75,9.18,9.45,8.94,9.43,8.73,9,9.26,8.91,8.69,8.86,8.91,9.08,9.62,10.15,10.12,9.98,9.23,9.42,8.99,9.3,9.76,9.72,9.83,9.21,9.35,8.81,8.85,8.88,8.89,9.67,9.56,9.98,9.96], m: [8.12,8.38,8.75,7.75,8,6.25,4.12,4.25,4.5,4,4.5,5.12,5.38,6.88,6.25,7.88,7.25,8,8.25,8.25,7,6.62,7.38,6.75,8.62,9.75,10.12,10.88,10.88,11.5,11,11.5,11.5,10.5,10.38,9.38,10.62,9.12,9.62,8.75,7.88,8.62,8.25,10,10] }
  };
  /* Test-set MAE and RMSE per series (outputs/task_b/metrics/metrics.csv); hist = historical mean on train + validation. */
  const MET = {
    'Clothing-Male': [[3.485, 4.004], [2.969, 4.002], [3.261, 4.369], [3.5, 4.444]],
    'Clothing-Female': [[3.95, 4.228], [4.062, 4.368], [3.875, 4.323], [5.875, 6.452]],
    'Beauty-Male': [[2.453, 3.32], [2.594, 3.815], [2.216, 2.783], [4.0, 4.743]],
    'Beauty-Female': [[2.93, 3.536], [2.312, 2.651], [2.403, 2.709], [3.5, 3.841]],
    'Electronics-Male': [[3.697, 4.319], [3.688, 4.606], [3.682, 4.211], [5.375, 6.031]],
    'Electronics-Female': [[3.892, 5.08], [4.422, 5.837], [4.0, 5.398], [6.5, 7.194]],
    GLOBAL: [[3.401, 4.121], [3.341, 4.32], [3.24, 4.077], [4.792, 5.579]]
  };
  /* cGAN control per garment and the auxiliary CNN on real test images (outputs/task_d/evaluation/summary.json). */
  const GAN = [
    ['Camiseta', 'T-shirt', 93.2, 89.0], ['Pantalón', 'Trouser', 99.4, 98.9], ['Suéter', 'Pullover', 93.6, 87.7], ['Vestido', 'Dress', 93.0, 92.8], ['Abrigo', 'Coat', 74.4, 86.0],
    ['Sandalia', 'Sandal', 95.4, 97.6], ['Camisa', 'Shirt', 68.5, 67.0], ['Tenis', 'Sneaker', 96.5, 96.5], ['Bolso', 'Bag', 98.3, 98.2], ['Botín', 'Ankle boot', 97.0, 97.1]
  ];

  window.CaseSpecs.urbanstyle = {
    base: BASE,
    cls: 'ck-us',

    hero: K => `<img src="${BASE}us-hero.webp" width="1280" height="800" alt="${K.L('Menú principal de UrbanStyle con las cuatro tareas: rutas de clientes, pronóstico de demanda, precios dinámicos e imágenes promocionales', 'UrbanStyle main menu with the four tasks: customer routes, demand forecasting, dynamic pricing and promotional images')}" fetchpriority="high" decoding="async">`,

    chapters: ({ L }) => [
      ['problem', L('Contexto', 'Context')], ['walk', L('Recorrido', 'Walkthrough')], ['demo', 'Demo'],
      ['architecture', L('Arquitectura', 'Architecture')], ['forecast', L('Pronóstico', 'Forecast')],
      ['results', L('Resultados', 'Results')], ['engineering', L('Ingeniería', 'Engineering')],
      ['contribution', L('Contribución', 'Contribution')], ['docs', L('Documentos', 'Documents')], ['team', L('Equipo', 'Team')]
    ],

    build(K) {
      const { L } = K;
      return [problem(), walk(), demo(), arch(), forecast(), results(), engineering(), contribution(), docs(), team()].join('\n');

      /* ---------------- 01 · Context ---------------- */
      function problem() {
        const T = [
          ['A', L('Rutas en la tienda', 'Routes in the store'), L('¿Por dónde caminan los clientes y dónde se congestiona?', 'Where do customers walk, and where does it get crowded?'), 'BFS · A*'],
          ['B', L('Pronóstico de ventas', 'Sales forecast'), L('¿Cuánto se venderá la próxima semana?', 'How much will sell next week?'), 'LSTM'],
          ['C', L('Precios dinámicos', 'Dynamic pricing'), L('¿Qué precio maximiza el ingreso?', 'Which price maximises revenue?'), 'DQN · PPO'],
          ['D', L('Imágenes con GAN', 'Images with GANs'), L('¿Cómo crear imágenes promocionales nuevas?', 'How to create new promotional images?'), 'DCGAN · cGAN']
        ];
        return K.section('problem', `<div class="ck-kicker ck-reveal">01 · ${L('El reto', 'The challenge')}</div>
 <div class="ck-problem">
  <div>
   <h2 id="ck-h-problem" class="ck-reveal">${L('Una tienda de moda, cuatro problemas del negocio, cuatro técnicas de IA.', 'One fashion store, four business problems, four AI techniques.')}</h2>
   <p class="ck-lead ck-reveal">${L('El proyecto final del curso pedía resolver cuatro problemas de una tienda ficticia con técnicas distintas y reunirlos en una sola aplicación de escritorio. Todo debía partir de datos reales: 1.000 compras de 2023 del Retail Sales Dataset y las prendas de Fashion-MNIST.', 'The course’s final project asked us to solve four problems of a fictional store with different techniques and bring them together in a single desktop app. Everything had to start from real data: 1,000 purchases from 2023 in the Retail Sales Dataset and the garments in Fashion-MNIST.')}</p>
   <p class="ck-quote ck-reveal">${L('Cada resultado se mide contra una línea base honesta, y la aplicación abre sin entrenar nada.', 'Every result is measured against an honest baseline, and the app opens without training anything.')}</p>
  </div>
  <figure class="us-tasks ck-reveal" aria-label="${L('Las cuatro tareas', 'The four tasks')}">
   <figcaption>${L('Cuatro tareas, una aplicación', 'Four tasks, one app')}</figcaption>
   ${T.map(t => `<div><b>${t[0]}</b><span><strong>${t[1]}</strong><small>${t[2]}</small></span><em>${t[3]}</em></div>`).join('')}
  </figure>
 </div>
 <div class="ck-star ck-reveal">
  <div><b>${L('Situación', 'Situation')}</b><p>${L('Proyecto final de Inteligencia Artificial y Análisis de Datos (AIDA) en la Escuela Colombiana de Ingeniería, 2026, desarrollado en <strong>equipo de dos</strong> con un reparto de tareas acordado desde el plan de trabajo.', 'Final project for Artificial Intelligence and Data Analysis (AIDA) at Escuela Colombiana de Ingeniería, 2026, built by a <strong>team of two</strong> with a task split agreed in the work plan.')}</p></div>
  <div><b>${L('Tarea', 'Task')}</b><p>${L('Quedé a cargo del pronóstico de demanda con LSTM, de las imágenes promocionales con GAN y de la aplicación Pygame que reúne las cuatro tareas.', 'I was in charge of demand forecasting with an LSTM, promotional images with GANs and the Pygame application that brings the four tasks together.')}</p></div>
  <div><b>${L('Acción', 'Action')}</b><p>${L('Construí seis series semanales con división temporal, elegí la LSTM con validación y la comparé con tres líneas base; entrené una DCGAN y una cGAN y las evalué con una CNN auxiliar; diseñé el menú, el sistema de interfaz común y la base de pruebas.', 'I built six weekly series with a time-based split, chose the LSTM with validation and compared it with three baselines; trained a DCGAN and a cGAN and evaluated them with an auxiliary CNN; designed the menu, the shared interface system and the test suite.')}</p></div>
  <div><b>${L('Resultado', 'Result')}</b><p>${L('La LSTM supera con claridad al pronóstico ingenuo y empata con los promedios, porque las series son casi ruido alrededor de un nivel. El <strong>90,9 %</strong> de las imágenes de la cGAN es de la prenda pedida, casi lo mismo que la CNN acierta con prendas reales. La aplicación pasa 112 pruebas automáticas.', 'The LSTM clearly beats the naive forecast and ties with the averages, because the series are almost noise around a level. <strong>90.9%</strong> of the cGAN images are the requested garment, almost as often as the CNN is right on real garments. The app passes 112 automated tests.')}</p></div>
 </div>`);
      }

      /* ---------------- 02 · Walkthrough ---------------- */
      function walk() {
        const steps = [
          { id: 'rutas', actor: L('Tarea A · Rutas', 'Task A · Routes'), t: L('Cada cliente es una compra real del dataset', 'Every customer is a real purchase from the dataset'),
            d: L('La tienda es una grilla de 16 × 10 celdas. Cada cliente entra, va a la sección de su compra, paga y sale, con rutas planeadas por BFS o A*. Las capas muestran el calor por celda, las rutas y los nodos que explora cada búsqueda.', 'The store is a 16 × 10 grid. Each customer enters, walks to the section of their purchase, pays and leaves, along routes planned with BFS or A*. The layers show the heat per cell, the routes and the nodes each search explores.'),
            stack: ['BFS', 'A*', L('equipo', 'team')], spots: [[5, 55, L('Zona de alto tráfico', 'High-traffic zone'), L('El 10 % de celdas más visitadas.', 'The top 10% most visited cells.')], [80, 26, L('Algoritmo', 'Algorithm'), L('BFS o A* con heurística Manhattan.', 'BFS or A* with a Manhattan heuristic.')], [84, 66, L('Capas', 'Layers'), L('Calor, rutas y búsqueda.', 'Heat, routes and search.')], [86, 80, L('Nodos expandidos', 'Expanded nodes'), L('A* explora una fracción de BFS.', 'A* explores a fraction of BFS.')]] },
          { id: 'pronostico', actor: L('Tarea B · Pronóstico', 'Task B · Forecast'), t: L('Ventas reales frente al pronóstico', 'Actual sales against the forecast'),
            d: L('Cada una de las seis series muestra las unidades semanales, la predicción de la LSTM y las líneas base, la zona de prueba y el pronóstico de la próxima semana con su banda de error.', 'Each of the six series shows the weekly units, the LSTM prediction and the baselines, the test window and next week’s forecast with its error band.'),
            stack: ['PyTorch', 'LSTM'], spots: [[33, 52, L('Real y LSTM', 'Actual and LSTM'), L('Barras reales, línea de la LSTM.', 'Actual bars, LSTM line.')], [45, 32, L('Zona de prueba', 'Test window'), L('Las últimas 8 semanas.', 'The last 8 weeks.')], [57, 65, L('Próxima semana', 'Next week'), L('Pronóstico con banda de error.', 'Forecast with an error band.')], [86, 48, L('Error en prueba', 'Test error'), L('MAE y RMSE por modelo.', 'MAE and RMSE per model.')], [50, 90, L('Las seis series', 'The six series'), L('Se cambia con las flechas.', 'Switch with the arrow keys.')]] },
          { id: 'precios', actor: L('Tarea C · Precios', 'Task C · Pricing'), t: L('El agente fija el precio día a día', 'The agent sets the price day by day'),
            d: L('Un agente de aprendizaje por refuerzo sube o baja el precio según el segmento de clientes del día. La gráfica compara en vivo su ingreso acumulado con el mejor precio fijo y con el techo teórico.', 'A reinforcement learning agent raises or lowers the price according to the day’s customer segment. The chart compares its running revenue live with the best fixed price and the theoretical ceiling.'),
            stack: ['DQN', 'PPO', L('equipo', 'team')], spots: [[30, 36, L('Ingreso acumulado', 'Running revenue'), L('Agente, precio fijo y oráculo.', 'Agent, fixed price and oracle.')], [30, 72, L('Precio del agente', 'Agent’s price'), L('Frente al óptimo del segmento.', 'Against the segment’s optimum.')], [86, 36, L('Productos', 'Products'), L('Uno o tres a la vez.', 'One or three at once.')], [86, 76, L('Día en curso', 'Current day'), L('Segmento, precio e ingresos.', 'Segment, price and revenue.')]] },
          { id: 'dcgan', actor: L('Tarea D · DCGAN', 'Task D · DCGAN'), t: L('Prendas nuevas a partir de ruido', 'New garments from noise'),
            d: L('La DCGAN convierte 64 números aleatorios en una prenda de 28 × 28. La misma semilla produce siempre las mismas imágenes, y la interpolación muestra cómo cambia la prenda al moverse de una semilla a otra.', 'The DCGAN turns 64 random numbers into a 28 × 28 garment. The same seed always produces the same images, and the interpolation shows how the garment changes when moving from one seed to another.'),
            stack: ['PyTorch', 'DCGAN'], spots: [[35, 50, L('Prendas generadas', 'Generated garments'), L('Etiquetadas por la CNN auxiliar.', 'Labelled by the auxiliary CNN.')], [93, 40, L('Semilla', 'Seed'), L('Misma semilla, mismas imágenes.', 'Same seed, same images.')], [14, 22, L('Interpolación', 'Interpolation'), L('De una semilla a la siguiente.', 'From one seed to the next.')], [84, 86, L('Evidencia', 'Evidence'), L('Cubre las 10 clases.', 'Covers all 10 classes.')]] },
          { id: 'cgan', actor: L('Tarea D · cGAN', 'Task D · cGAN'), t: L('Pedir la prenda que queremos', 'Ask for the garment we want'),
            d: L('La GAN condicional recibe la clase junto al ruido. Al elegir una prenda, las quince imágenes cambian y la CNN auxiliar marca en dorado las que no coinciden con lo pedido.', 'The conditional GAN receives the class along with the noise. Picking a garment changes all fifteen images, and the auxiliary CNN marks in gold the ones that do not match the request.'),
            stack: ['PyTorch', 'cGAN'], spots: [[82, 28, 'cGAN', L('Modelo condicional.', 'Conditional model.')], [80, 66, L('Prenda pedida', 'Requested garment'), L('Diez clases de Fashion-MNIST.', 'Ten Fashion-MNIST classes.')], [60, 64, L('No coincide', 'Mismatch'), L('En dorado, otra prenda.', 'In gold, another garment.')], [77, 85, L('Control', 'Control'), L('Porcentaje de la clase pedida.', 'Share of the requested class.')]] },
          { id: 'poster', actor: L('Tarea D · Póster', 'Task D · Poster'), t: L('Un póster con prendas que nadie dibujó', 'A poster with garments nobody drew'),
            d: L('La cGAN genera diez prendas, una por clase, y la aplicación compone un póster de campaña que declara de forma visible que las imágenes fueron generadas por IA.', 'The cGAN generates ten garments, one per class, and the app composes a campaign poster that states visibly that the images were generated by AI.'),
            stack: ['cGAN', 'Pygame'], spots: [[45, 17, L('Titular', 'Headline'), L('Composición editorial de la marca.', 'The brand’s editorial layout.')], [41, 44, L('Prenda principal', 'Lead garment'), L('Ampliada desde 28 × 28.', 'Upscaled from 28 × 28.')], [47, 80, L('Aviso de IA', 'AI notice'), L('Prendas generadas por IA.', 'Garments generated by AI.')]] }
        ];
        return K.section('walk', `${K.head('walk', L('Recorrido', 'Walkthrough'), L('Las cuatro tareas dentro de la aplicación.', 'The four tasks inside the app.'), L('Fragmentos de la aplicación de escritorio en funcionamiento, con los modelos entrenados del repositorio. Los puntos señalan dónde mirar.', 'Footage of the desktop app running with the trained models from the repository. The dots point to where to look.'))}
 ${K.walk({ steps })}`, 'ck-walk');
      }

      /* ---------------- 03 · Demo ---------------- */
      function demo() {
        const ch = [[0, L('Menú', 'Menu')], [6, L('Rutas y congestión', 'Routes and congestion')], [19, L('Pronóstico de demanda', 'Demand forecast')], [32, L('Precios dinámicos', 'Dynamic pricing')], [46, 'DCGAN'], [57, 'cGAN'], [69, L('Póster', 'Poster')]];
        return K.section('demo', `${K.head('demo', 'Demo', L('Del menú al póster, en poco más de un minuto.', 'From the menu to the poster, in just over a minute.'), L('Recorrido continuo por las cuatro pantallas de la aplicación.', 'A continuous run through the app’s four screens.'))}
 ${K.demo({ src: BASE + 'us-demo.mp4', poster: BASE + 'us-demo.webp', label: L('Demo completa de UrbanStyle', 'UrbanStyle full demo'), chapters: ch, note: L('Video sin audio, grabado desde la aplicación en Python con los modelos ya entrenados.', 'Video without sound, recorded from the Python app with the already trained models.') })}`);
      }

      /* ---------------- 04 · Architecture ---------------- */
      function arch() {
        const nodes = [
          { id: 'csv', x: 35, y: 50, w: 160, h: 80, c: 'extsys', center: 1, ic: 'receipt', t: 'Retail Sales', d: L('CSV · 1.000 compras', 'CSV · 1,000 purchases'), i: { h: L('Dataset de ventas', 'Sales dataset'), p: L('1.000 compras de 2023 con fecha, género, edad, categoría, cantidad y precio. El CSV original nunca se modifica.', '1,000 purchases from 2023 with date, gender, age, category, quantity and price. The original CSV is never modified.') } },
          { id: 'data', x: 35, y: 165, w: 160, h: 110, c: 'svc', center: 1, ic: 'filter', t: 'common/data.py', d: [L('valida', 'validates'), L('series semanales', 'weekly series')], i: { h: L('Datos compartidos', 'Shared data'), p: L('Carga y valida el CSV, arma la tabla semanal de las seis series y calcula las estadísticas de precio y segmentos que usan las tareas B y C. Cada cliente simulado de la Tarea A también es una fila de este CSV.', 'Loads and validates the CSV, builds the weekly table of the six series and computes the price and segment statistics used by tasks B and C. Every simulated customer in Task A is also a row of this CSV.') } },
          { id: 'fmnist', x: 35, y: 330, w: 160, h: 90, c: 'extsys', center: 1, ic: 'image', t: 'Fashion-MNIST', d: L('70.000 prendas 28×28', '70,000 garments 28×28'), i: { h: L('Imágenes de prendas', 'Garment images'), p: L('Diez clases de ropa y calzado en escala de grises. Se descarga con torchvision la primera vez.', 'Ten classes of clothing and footwear in greyscale. Downloaded with torchvision the first time.') } },
          { id: 'search', x: 255, y: 50, w: 210, h: 85, c: 'svc', center: 1, ic: 'pin', t: L('A · Búsqueda', 'A · Search'), d: L('BFS · A* en vivo', 'BFS · A* live'), i: { h: L('Rutas sin entrenamiento', 'Routes without training'), p: L('La Tarea A no tiene modelo: la búsqueda y la simulación de clientes corren en vivo dentro de la pantalla.', 'Task A has no model: the search and the customer simulation run live inside the screen.') } },
          { id: 'trainB', x: 255, y: 150, w: 210, h: 80, c: 'svc', center: 1, ic: 'chart', t: L('B · LSTM', 'B · LSTM'), d: 'PyTorch · train.py', i: { h: L('Pronóstico de demanda', 'Demand forecasting'), p: L('Seis LSTM de 361 parámetros, una por serie, con dropout y early stopping. Entrenan en unos 3 segundos en CPU.', 'Six 361-parameter LSTMs, one per series, with dropout and early stopping. They train in about 3 seconds on CPU.') } },
          { id: 'trainC', x: 255, y: 245, w: 210, h: 80, c: 'svc', center: 1, ic: 'target', t: L('C · DQN y PPO', 'C · DQN and PPO'), d: 'stable-baselines3', i: { h: L('Precios dinámicos', 'Dynamic pricing'), p: L('Entorno Gymnasium propio, revisado con check_env antes de entrenar DQN, PPO y PPO para tres productos.', 'A custom Gymnasium environment, checked with check_env before training DQN, PPO and PPO for three products.') } },
          { id: 'trainD', x: 255, y: 340, w: 210, h: 80, c: 'svc', center: 1, ic: 'spark', t: L('D · DCGAN y cGAN', 'D · DCGAN and cGAN'), d: L('PyTorch · 20 épocas', 'PyTorch · 20 epochs'), i: { h: L('Imágenes promocionales', 'Promotional images'), p: L('Dos generadores entrenados en CPU, más una CNN auxiliar que solo sirve para evaluarlos.', 'Two generators trained on CPU, plus an auxiliary CNN used only to evaluate them.') } },
          { id: 'models', x: 525, y: 160, w: 190, h: 150, c: 'focus', center: 1, ic: 'box', t: 'models/', d: [L('0,02 a 1,7 MB', '0.02 to 1.7 MB'), L('con su configuración', 'with their config')], i: { h: L('Modelos entrenados una vez', 'Models trained once'), p: L('Cada tarea entrena con su train.py, con semilla 42, y guarda el modelo final aquí. Las métricas y figuras quedan en outputs/.', 'Each task trains with its train.py, seed 42, and stores the final model here. Metrics and figures go to outputs/.') } },
          { id: 'screens', x: 775, y: 50, w: 230, h: 150, c: 'client', center: 1, ic: 'grid', t: L('Cuatro pantallas', 'Four screens'), d: ['Pygame', L('solo cargan modelos', 'only load models')], i: { h: L('Pantallas de las tareas', 'Task screens'), p: L('Comparten una plantilla y un sistema de interfaz común: tema, tipografías, botones, deslizadores y escala según la pantalla.', 'They share a template and a common interface system: theme, typefaces, buttons, sliders and scaling to the display.') } },
          { id: 'menu', x: 775, y: 250, w: 230, h: 80, c: 'person', center: 1, ic: 'user', t: 'main.py', d: L('menú principal', 'main menu'), i: { h: L('Punto de entrada', 'Entry point'), p: L('Se clona, se instala y se abre sin entrenar y sin GPU. Las teclas A a D abren cada tarea.', 'Clone, install and open it without training and without a GPU. Keys A to D open each task.') } }
        ];
        const edges = [
          { a: 'csv', b: 'data', p: [[115, 130], [115, 165]] },
          { a: 'data', b: 'search', p: [[195, 180], [225, 180], [225, 92], [255, 92]] },
          { a: 'data', b: 'trainB', p: [[195, 200], [255, 200]] },
          { a: 'data', b: 'trainC', p: [[195, 250], [225, 250], [225, 285], [255, 285]] },
          { a: 'fmnist', b: 'trainD', p: [[195, 380], [255, 380]] },
          { a: 'trainB', b: 'models', p: [[465, 190], [525, 190]] },
          { a: 'trainC', b: 'models', p: [[465, 285], [525, 285]] },
          { a: 'trainD', b: 'models', p: [[465, 380], [620, 380], [620, 310]] },
          { a: 'search', b: 'screens', p: [[465, 92], [775, 92]] },
          { a: 'models', b: 'screens', p: [[715, 175], [775, 175]] },
          { a: 'menu', b: 'screens', p: [[890, 250], [890, 200]] }
        ];
        const sys = {
          id: 'system', name: L('Aplicación', 'Application'), vb: [0, 0, 1040, 450], minw: 880,
          groups: [[20, 8, 190, 430, L('Datos', 'Data')], [240, 8, 240, 430, L('Entrenamiento · una vez', 'Training · once')], [510, 8, 220, 430, L('Artefactos', 'Artifacts')], [760, 8, 260, 430, L('Aplicación · Pygame', 'App · Pygame')]],
          nodes, edges,
          legend: [['line', L('Datos o modelo que pasa a la siguiente etapa', 'Data or model passed to the next stage')], ['focus', L('Modelos guardados', 'Saved models')]],
          flows: [
            { n: L('Pronóstico (B)', 'Forecast (B)'), path: ['csv', 'data', 'trainB', 'models', 'screens'] },
            { n: L('Imágenes (D)', 'Images (D)'), path: ['fmnist', 'trainD', 'models', 'screens'] },
            { n: L('Rutas (A)', 'Routes (A)'), path: ['csv', 'data', 'search', 'screens'] },
            { n: L('Abrir la app', 'Open the app'), path: ['menu', 'screens', 'models'] }
          ],
          intro: { h: L('La aplicación no entrena nada', 'The app trains nothing'), p: L('Cada tarea entrena una vez y guarda su modelo; el menú y las pantallas solo lo cargan. Así la aplicación abre en cualquier equipo con CPU, y las 112 pruebas corren sin el CSV, sin GPU y sin entrenar.', 'Each task trains once and stores its model; the menu and the screens only load it. That way the app opens on any CPU machine, and the 112 tests run without the CSV, without a GPU and without training.') },
          note: () => L('Reconstruido a partir de la estructura del repositorio y de la diapositiva de arquitectura de la presentación final.', 'Rebuilt from the repository structure and the architecture slide in the final presentation.')
        };
        return K.section('architecture', `${K.head('architecture', L('Arquitectura', 'Architecture'), L('Entrenar una vez, cargar siempre.', 'Train once, load every time.'), L('Selecciona un componente para ver qué hace o reproduce un flujo.', 'Select a component to see what it does, or play a flow.'))}
 ${K.arch([sys])}`);
      }

      /* ---------------- 05 · Forecast explorer ---------------- */
      function forecast() {
        const names = Object.keys(SERIES);
        return K.section('forecast', `${K.head('forecast', L('Explorador del pronóstico', 'Forecast explorer'), L('Lo único que había para aprender era el nivel.', 'The only thing to learn was the level.'), L('Elige una serie para ver las ventas reales, la LSTM y la media móvil, y cómo se comparan en las 8 semanas de prueba.', 'Pick a series to see actual sales, the LSTM and the moving average, and how they compare over the 8 test weeks.'))}
 <div class="us-fc ck-reveal" data-us-fc>
  <div class="us-fc-pick" role="group" aria-label="${L('Serie', 'Series')}">${names.map((n, i) => `<button type="button" class="ck-chip" data-us-s="${n}" aria-pressed="${i === 0}">${n}</button>`).join('')}<button type="button" class="ck-chip" data-us-s="GLOBAL" aria-pressed="false">${L('Global', 'Global')}</button></div>
  <div class="us-fc-body">
   <figure class="us-fc-plot"><div data-us-plot></div><figcaption class="us-key"><span class="k-a">${L('Ventas reales', 'Actual sales')}</span><span class="k-l">LSTM</span><span class="k-m">${L('Media móvil', 'Moving average')}</span><span class="k-t">${L('Prueba', 'Test')}</span></figcaption></figure>
   <div class="us-fc-side" aria-live="polite" data-us-side></div>
  </div>
  <p class="us-cap">${L('Unidades por semana de 2023, desde la primera semana con 4 semanas previas. Entrenamiento: semanas 1 a 36, validación: 37 a 44, prueba: 45 a 52. El último punto es el pronóstico para la semana del 31 de diciembre. La vista global resume las 48 semanas-serie de prueba.', 'Units per week in 2023, from the first week with 4 previous weeks. Training: weeks 1 to 36, validation: 37 to 44, test: 45 to 52. The last point is the forecast for the week of 31 December. The global view summarises the 48 test series-weeks.')}</p>
 </div>`);
      }

      /* ---------------- 06 · Results ---------------- */
      function results() {
        const rows = [
          ['A', L('Rutas', 'Routes'), 'BFS · A*', L('A* encuentra rutas del mismo largo que BFS en los 2.976 pares origen-destino y expande entre el 23 % y el 55 % de sus nodos. En los tres layouts, la congestión está en el pasillo entre la caja y la salida.', 'A* finds routes as short as BFS in all 2,976 origin-destination pairs and expands between 23% and 55% of its nodes. In all three layouts, congestion sits in the aisle between the checkout and the exit.')],
          ['B', L('Pronóstico', 'Forecast'), 'LSTM', L('MAE 3,40 y RMSE 4,12 unidades por semana en prueba. Mejor que el pronóstico ingenuo (MAE 4,79; el intervalo bootstrap de la diferencia no toca el cero) y empatada con la media móvil y la media histórica.', 'MAE 3.40 and RMSE 4.12 units per week on test. Better than the naive forecast (MAE 4.79; the bootstrap interval of the difference does not touch zero) and tied with the moving average and the historical mean.')],
          ['C', L('Precios', 'Pricing'), 'DQN · PPO', L('Sobre el mejor precio fijo, en 200 episodios de 60 días con los mismos clientes: DQN +11,9 % y PPO +10,7 %, frente a un techo de +12,4 %. Con tres productos, PPO +7,4 % (techo +8,3 %).', 'Over the best fixed price, across 200 sixty-day episodes with the same customers: DQN +11.9% and PPO +10.7%, against a ceiling of +12.4%. With three products, PPO +7.4% (ceiling +8.3%).')],
          ['D', L('Imágenes', 'Images'), 'DCGAN · cGAN', L('La DCGAN cubre las 10 clases (entre 7,7 % y 13,4 % de las muestras cada una). El 90,9 % de las imágenes de la cGAN es de la clase pedida. FID-CNN: cGAN 10,4 y DCGAN 47,9; ninguna muestra es copia del entrenamiento.', 'The DCGAN covers all 10 classes (between 7.7% and 13.4% of samples each). 90.9% of the cGAN images are the requested class. FID-CNN: cGAN 10.4 and DCGAN 47.9; no sample copies the training set.')]
        ];
        const lim = [
          L('Las series semanales tienen autocorrelación cercana a cero: no hay dinámica temporal que una LSTM pueda explotar, y un promedio rinde igual.', 'The weekly series have near-zero autocorrelation: there is no temporal dynamic an LSTM can exploit, and an average does just as well.'),
          L('La reacción de los clientes al precio en la Tarea C es un supuesto de simulación; las escalas salen del dataset. La ganancia del agente vale dentro de ese modelo de demanda.', 'How customers react to price in Task C is a simulation assumption; the scales come from the dataset. The agent’s gain holds within that demand model.'),
          L('Las prendas generadas son de 28 × 28 en escala de grises; el póster las amplía y sirve como prueba de concepto, no como material de campaña final.', 'The generated garments are 28 × 28 greyscale; the poster upscales them and works as a proof of concept, not as final campaign material.'),
          L('El dataset tiene 1.000 compras de un solo año, lo que limita cualquier pronóstico más allá del nivel medio de cada segmento.', 'The dataset holds 1,000 purchases from a single year, which limits any forecast beyond each segment’s average level.')
        ];
        return K.section('results', `${K.head('results', L('Resultados', 'Results'), L('Cada técnica, contra su línea base.', 'Each technique, against its baseline.'), L('Métricas de las evaluaciones del repositorio, con las mismas semanas, episodios o muestras para todos los modelos comparados.', 'Metrics from the repository’s evaluations, with the same weeks, episodes or samples for every model compared.'))}
 ${K.metrics([[3.40, 2, '', L('MAE de la LSTM en prueba, en unidades por semana (ingenua: 4,79)', 'LSTM test MAE, in units per week (naive: 4.79)'), L('Tarea B', 'Task B')], [90.9, 1, ' %', L('de las imágenes de la cGAN son de la prenda pedida', 'of cGAN images are the requested garment'), L('Tarea D', 'Task D')], [11.9, 1, ' %', L('más ingreso con DQN que con el mejor precio fijo, en la simulación', 'more revenue with DQN than with the best fixed price, in simulation'), L('Tarea C', 'Task C')], [112, 0, '', L('pruebas automáticas que corren sin datos, GPU ni entrenamiento', 'automated tests that run without data, GPU or training'), 'pytest']])}
 <div class="us-tbl ck-reveal"><h3>${L('Resultados por tarea', 'Results per task')}</h3>
  <table><thead><tr><th scope="col">${L('Tarea', 'Task')}</th><th scope="col">${L('Técnica', 'Technique')}</th><th scope="col">${L('Resultado', 'Result')}</th></tr></thead>
  <tbody>${rows.map(r => `<tr><th scope="row"><b>${r[0]}</b> ${r[1]}</th><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>
 <div class="us-res">
  <div class="us-gan ck-reveal"><h3>${L('Control de la cGAN por prenda', 'cGAN control per garment')}</h3>
   <p class="us-cap">${L('Porcentaje de imágenes que la CNN auxiliar reconoce como la prenda pedida, frente a lo que la misma CNN acierta con prendas reales.', 'Share of images the auxiliary CNN recognises as the requested garment, against how often the same CNN is right on real garments.')}</p>
   <ul class="us-bars">${GAN.map(g => `<li><span>${L(g[0], g[1])}</span><div class="us-trk" role="img" aria-label="${L(g[0], g[1])}: cGAN ${K.pct(g[2], 1)}, ${L('CNN en reales', 'CNN on real')} ${K.pct(g[3], 1)}"><i class="g" style="width:${g[2]}%"></i><i class="r" style="left:${g[3]}%"></i></div><b>${K.pct(g[2], 1)}</b></li>`).join('')}</ul>
   <p class="us-key"><span class="k-l">cGAN</span><span class="k-r">${L('CNN en prendas reales', 'CNN on real garments')}</span></p></div>
  <div class="us-lim ck-reveal"><h3>${L('Limitaciones', 'Limitations')}</h3><ul>${lim.map(x => `<li>${x}</li>`).join('')}</ul></div>
 </div>`);
      }

      /* ---------------- 07 · Engineering ---------------- */
      function engineering() {
        const heads = [L('Dificultad', 'Difficulty'), L('Cómo se abordó', 'How it was handled'), L('Aprendizaje', 'Lesson')];
        const CH = [
          { who: 'mine', t: L('Dividir por tiempo, no al azar', 'Split by time, not at random'), heads,
            p: L('Con series de tiempo, una partición aleatoria deja que el modelo vea semanas posteriores a las que debe predecir, y las métricas salen mejores de lo que son.', 'With time series, a random split lets the model see weeks after the ones it must predict, and the metrics look better than they are.'),
            d: L('Semanas 1 a 36 para entrenar, 37 a 44 para validar y 45 a 52 para probar. Ventanas deslizantes de 4 semanas y un escalador ajustado solo con entrenamiento.', 'Weeks 1 to 36 for training, 37 to 44 for validation and 45 to 52 for testing. Sliding 4-week windows and a scaler fitted on training data only.'),
            w: L('La validación tiene que respetar la flecha del tiempo.', 'Validation has to respect the arrow of time.') },
          { who: 'mine', t: L('Una LSTM pequeña por serie', 'One small LSTM per series'), heads,
            p: L('Con 52 semanas por serie, una red grande memoriza el ruido. Tampoco era evidente si convenía un modelo por serie o uno compartido.', 'With 52 weeks per series, a large network memorises the noise. It was not obvious either whether one model per series or a shared one would work better.'),
            d: L('Se compararon 80 configuraciones con 3 semillas usando solo validación. Ganó una LSTM de 8 unidades ocultas y 361 parámetros por serie (MAE 3,83 frente a 3,97 de la compartida).', '80 configurations with 3 seeds were compared using validation only. A 361-parameter LSTM with 8 hidden units per series won (MAE 3.83 against 3.97 for the shared one).'),
            w: L('El tamaño del modelo lo decide la cantidad de datos.', 'The amount of data decides the size of the model.') },
          { who: 'mine', t: L('Reportar el empate', 'Report the tie'), heads,
            p: L('La LSTM no superó a la media móvil ni a la media histórica. Presentar solo su MAE hubiera ocultado lo que los datos decían.', 'The LSTM did not beat the moving average or the historical mean. Showing only its MAE would have hidden what the data said.'),
            d: L('Tres líneas base en las mismas semanas de prueba, intervalos bootstrap del 95 % para cada diferencia y una autocorrelación semanal cercana a cero que explica el resultado. La recomendación fue planear inventario con el nivel medio de cada segmento.', 'Three baselines on the same test weeks, 95% bootstrap intervals for each difference and a near-zero weekly autocorrelation that explains the result. The recommendation was to plan inventory with each segment’s average level.'),
            w: L('Un resultado negativo bien medido también es un resultado.', 'A well-measured negative result is still a result.') },
          { who: 'mine', t: L('Medir las GAN, no solo mirarlas', 'Measure the GANs, not just look at them'), heads,
            p: L('Una grilla de imágenes bonitas no dice si la red repite siempre la misma prenda, si obedece la clase pedida o si copia el entrenamiento.', 'A grid of nice images does not say whether the network repeats the same garment, obeys the requested class or copies the training set.'),
            d: L('Una CNN auxiliar entrenada solo para evaluar mide la cobertura de clases y el control de la cGAN; se sumaron FID-CNN, diversidad por pares, vecino más cercano contra el entrenamiento y 5 semillas adicionales.', 'An auxiliary CNN trained only for evaluation measures class coverage and cGAN control; FID-CNN, pairwise diversity, nearest neighbour against the training set and 5 extra seeds were added.'),
            w: L('Un modelo generativo también necesita métricas.', 'A generative model needs metrics too.') },
          { who: 'shared', t: L('La aplicación no entrena', 'The app does not train'), heads,
            p: L('Si la aplicación entrenara al abrir, tardaría minutos, dependería del equipo y podría mostrar resultados distintos en cada ejecución.', 'If the app trained on launch, it would take minutes, depend on the machine and could show different results on every run.'),
            d: L('Cada tarea tiene su train.py con semilla fija y guarda el modelo final en models/. Las pantallas solo lo cargan, y las pruebas usan datos sintéticos.', 'Each task has its train.py with a fixed seed and stores the final model in models/. The screens only load it, and the tests use synthetic data.'),
            w: L('Separar entrenamiento y uso hace reproducible la demo.', 'Separating training from use makes the demo reproducible.') }
        ];
        return K.section('engineering', `${K.head('engineering', L('Decisiones de ingeniería', 'Engineering decisions'), L('Rigor antes que adornos.', 'Rigour before polish.'), L('Decisiones tomadas en el pronóstico y las GAN, y en la arquitectura de la aplicación acordada en equipo.', 'Decisions made in the forecasting and GAN tasks, and in the app architecture agreed as a team.'))}
 ${K.decisions(CH)}`);
      }

      /* ---------------- 08 · Contribution ---------------- */
      function contribution() {
        const AREAS = [
          ['chart', L('Pronóstico de demanda', 'Demand forecasting'), L('Las seis series semanales, la división temporal, la LSTM con su búsqueda de hiperparámetros, las líneas base, el bootstrap, la exportación a CSV y la pantalla de la Tarea B.', 'The six weekly series, the time-based split, the LSTM with its hyperparameter search, the baselines, the bootstrap, the CSV export and the Task B screen.'), ['PyTorch', 'LSTM', 'pandas']],
          ['spark', L('Imágenes con GAN', 'Images with GANs'), L('DCGAN y cGAN, la CNN auxiliar, las métricas de evaluación, la prueba con varias semillas, el póster promocional y la pantalla de la Tarea D.', 'DCGAN and cGAN, the auxiliary CNN, the evaluation metrics, the multi-seed check, the promotional poster and the Task D screen.'), ['PyTorch', 'DCGAN', 'cGAN']],
          ['grid', L('Aplicación Pygame', 'Pygame application'), L('El menú principal, la plantilla de pantalla y el sistema de interfaz común: tema editorial, tipografías, componentes y escalado según la pantalla.', 'The main menu, the screen template and the common interface system: editorial theme, typefaces, components and scaling to the display.'), ['Pygame', 'UI']],
          ['db', L('Datos compartidos', 'Shared data'), L('La carga y validación del CSV y la tabla semanal que comparten el pronóstico y los precios dinámicos.', 'Loading and validating the CSV and the weekly table shared by forecasting and dynamic pricing.'), ['pandas', 'NumPy']],
          ['check', L('Pruebas', 'Tests'), L('La estructura de pruebas con pytest y las pruebas de datos, pronóstico, GAN, menú y plantilla, pensadas para correr sin el CSV ni GPU.', 'The pytest structure and the tests for data, forecasting, GANs, menu and template, designed to run without the CSV or a GPU.'), ['pytest']]
        ];
        return K.section('contribution', `${K.head('contribution', L('Mi contribución', 'My contribution'), L('Áreas de responsabilidad.', 'Areas of responsibility.'), L('Las tareas B y D y la aplicación que reúne las cuatro quedaron a mi cargo.', 'Tasks B and D and the app that brings all four together were mine.'))}
 ${K.areas(AREAS)}
 <div class="ck-collab ck-reveal"><h3>${L('Trabajo en equipo', 'Teamwork')}</h3><p>${L('Las tareas de rutas (BFS y A*) y de precios dinámicos (DQN y PPO) estuvieron a cargo de mi compañero. El plan de trabajo, la integración, el informe y la presentación los hicimos entre los dos.', 'The routes task (BFS and A*) and the dynamic pricing task (DQN and PPO) were my teammate’s. The work plan, the integration, the report and the presentation were done by the two of us.')}</p></div>`);
      }

      function docs() {
        return K.section('docs', `${K.head('docs', L('Documentación', 'Documents'), L('Documentación del proyecto.', 'Project documentation.'), '')}
 ${K.docs(window.US_DOCS || { categories: [], items: [] })}`);
      }

      function team() {
        return K.section('team', `${K.head('team', L('Equipo', 'Team'), L('Equipo.', 'Team.'), '')}
 ${K.team(['Elizabeth Correa', 'Juan Sebastián Ortega'])}
 ${K.links([['https://github.com/Eliza-05/urbanstyle-aida', L('Repositorio en GitHub', 'GitHub repository')]])}`, 'ck-teamsec');
      }
    },

    init(root, K) {
      const { L } = K;
      const fc = root.querySelector('[data-us-fc]');
      if (!fc) return;
      const btns = [...fc.querySelectorAll('[data-us-s]')], plot = fc.querySelector('[data-us-plot]'), side = fc.querySelector('[data-us-side]');
      const MODELS = [['LSTM', 'LSTM'], [L('Media móvil', 'Moving average'), 'Moving average'], [L('Media histórica', 'Historical mean'), 'Historical mean'], [L('Ingenua', 'Naive'), 'Naive']];
      const W = 640, H = 260, P = { l: 34, r: 12, t: 14, b: 26 };
      const svgFor = s => {
        const n = s.a.length, top = Math.max(20, ...s.a.filter(v => v != null)), x = i => P.l + i * (W - P.l - P.r) / (n - 1), y = v => P.t + (1 - v / top) * (H - P.t - P.b);
        const line = arr => arr.map((v, i) => v == null ? '' : `${i && arr[i - 1] != null ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
        const bw = (W - P.l - P.r) / n * .62;
        const grid = [0, 5, 10, 15, 20].filter(v => v <= top).map(v => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
        const bars = s.a.map((v, i) => v == null ? '' : `<rect x="${(x(i) - bw / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" class="${i >= 36 ? 'bt' : 'ba'}"/>`).join('');
        const nx = s.l[n - 1];
        return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Ventas semanales reales y pronósticos de la serie', 'Weekly actual sales and forecasts for the series')}"><rect x="${(x(36) - bw).toFixed(1)}" y="${P.t}" width="${(x(43) - x(36) + bw * 2).toFixed(1)}" height="${H - P.t - P.b}" class="tz"/>${grid}${bars}<path d="${line(s.m.slice(0, n - 1))}" class="lm"/><path d="${line(s.l.slice(0, n - 1))}" class="ll"/><path d="M${x(n - 2).toFixed(1)} ${y(s.l[n - 2]).toFixed(1)}L${x(n - 1).toFixed(1)} ${y(nx).toFixed(1)}" class="ll dash"/><circle cx="${x(n - 1).toFixed(1)}" cy="${y(nx).toFixed(1)}" r="5" class="nx"/><text x="${(x(n - 1) - 8).toFixed(1)}" y="${(y(nx) - 14).toFixed(1)}" text-anchor="end" class="nl">${K.num(nx, 1)}</text>${['Mar', 'Jun', 'Sep', 'Dic'].map((m, k) => `<text x="${x([1, 14, 27, 40][k]).toFixed(1)}" y="${H - 6}" text-anchor="middle">${k === 3 ? L('Dic', 'Dec') : m}</text>`).join('')}</svg>`;
      };
      const show = id => {
        btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.usS === id)));
        const m = MET[id], best = Math.min(...m.map(r => r[0])), s = SERIES[id];
        plot.innerHTML = s ? svgFor(s) : `<div class="us-glob">${m.map((r, i) => `<div class="${i === 0 ? 'is-l' : ''}"><span>${MODELS[i][0]}</span><div class="us-trk"><i style="width:${(r[0] / 5 * 100).toFixed(1)}%"></i></div><b>${K.num(r[0], 2)}</b></div>`).join('')}<p>${L('MAE en las 48 semanas-serie de prueba (menor es mejor).', 'MAE over the 48 test series-weeks (lower is better).')}</p></div>`;
        plot.closest('figure').classList.toggle('is-glob', !s);
        side.innerHTML = `<h3>${id === 'GLOBAL' ? L('Las seis series', 'All six series') : id}</h3>${s ? `<p class="us-next"><small>${L('Próxima semana · LSTM', 'Next week · LSTM')}</small><b>${K.num(s.l[s.l.length - 1], 1)}</b> ${L('unidades', 'units')}</p>` : ''}<table><thead><tr><th scope="col">${L('Modelo', 'Model')}</th><th scope="col">MAE</th><th scope="col">RMSE</th></tr></thead><tbody>${m.map((r, i) => `<tr class="${i === 0 ? 'is-l' : ''}"><th scope="row">${MODELS[i][0]}</th><td${r[0] === best ? ' class="best"' : ''}>${K.num(r[0], 2)}</td><td>${K.num(r[1], 2)}</td></tr>`).join('')}</tbody></table><p class="us-cap">${L('En prueba, unidades por semana. Resaltado: el menor MAE.', 'On test, units per week. Highlighted: the lowest MAE.')}</p>`;
      };
      btns.forEach(b => K.on(b, 'click', () => show(b.dataset.usS)));
      show(btns[0].dataset.usS);
    }
  };
})();
