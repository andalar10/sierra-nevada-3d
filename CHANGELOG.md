# Historial de funcionalidades

## Seguridad (2026-12-26)
- La librería 3D va dentro de la app: ya no depende de otro servidor para abrirse.
- El navegador solo permite conectar con las fuentes de datos del mapa, y otras webs no pueden incrustar la app.
- Los documentos internos dejan de publicarse en la web.
- Al importar, se rechazan los archivos de más de 30 MB.

## Diseño para móvil, tableta, ordenador y tele (2026-12-26)
- Aspecto nuevo de mapa de pistas: colores lisos, iconos propios en lugar de emojis y una sola escala de letra, espacios y botones.
- El panel empieza por planificar, buscar y la lista de pistas. La luz, la calidad, los árboles, las etiquetas, los lugares y los datos están en «Ajustes», en el botón junto a «Mapa 2D».
- Todos los botones miden al menos 44 px. En el móvil en horizontal los paneles de la bajada son más bajos y ya no se tapan.
- En la tele, letra más grande y márgenes del 5 %.
- Se puede usar entera con teclado o mando: flechas para moverse, Intro para elegir y Escape para cerrar. En la bajada, la flecha abajo entra en los controles.
- Las etiquetas del mapa ya no se tapan entre sí.
- Si la montaña no carga o el dispositivo cierra los gráficos 3D, aparece «Reintentar».
- Un archivo de datos con una dificultad desconocida se muestra como pista sin dificultad; si no se puede dibujar, se mantiene el mapa anterior.

## App instalable (2026-12-17)
- Se puede instalar en el móvil o el ordenador como una app, con icono propio y a pantalla completa (PWA).
- Funciona sin cobertura después de abrirla una vez con conexión.
- Botón «Instalar app» en el menú principal; en iPhone y iPad se muestran las instrucciones.
- Las versiones nuevas siguen llegando solas al abrirla con conexión.

## Sensación de esquiar (2026-12-02)
- Cámara a la altura de un casco, mucho más cerca de la nieve, en lugar de ir como un dron.
- Vibración de la nieve con la velocidad, compresión al cambiar la pendiente y campo de visión que se abre al ir rápido.
- Esquís más bajos, apoyados en la nieve, con cabeceo según la pendiente, giro y vibración; más nieve levantada.
- Viñeta suave a gran velocidad y huellas de los esquís con la cámara de dron.

## Imagen y planificador (2026-12-01)
- Nieve con grano y destellos, roca por píxel en laderas empinadas, surcos de pisapistas y sombras de árboles, balizas, remontes y edificios.
- Nubes y montañas lejanas alrededor del mapa (decorativas).
- Esquís, bastones, nieve que salta y sonido de viento y esquís (desactivado al empezar).
- Selector de calidad alta o ligera; en el móvil empieza en ligera.
- Planificador: origen, destino y dificultad máxima; la ruta se ve en el mapa y se recorre sola.

## Recorridos (2026-12-01)
- En los cruces se puede cambiar a otra pista o embarcar en un remonte (botones o flechas ← ↑ →), con opción «Parar en cruces».
- Al final de una pista o remonte se elige cómo seguir.
- Subida en primera persona en telesillas, telecabinas, telesquís y cintas, con «Llegar ya».
- Resumen del recorrido completo: pistas, remontes, distancia, desnivel y tiempo.

## Entorno y orientación (2026-12-01)
- Remontes con torres, cables y sillas o cabinas en movimiento, visibles también en la bajada.
- Edificios: plantas reales de OpenStreetMap si los datos descargados los incluyen; si no, casas ilustrativas en Pradollano, Borreguiles y estaciones.
- Carteles de cruce y desvío con nombre y color, y balizas de las pistas vecinas.
- Rótulos de remontes y lugares durante la bajada, rumbo, próximo cruce y referencia más cercana.
- Minimapa con pistas vecinas, remontes, lugares y norte.
- Dificultades contrastadas: Ribera del Genil y Collado a Borreguiles pasan a azul (ver CONTRASTE.md).
- La descarga de datos incluye ahora edificios, bares y restaurantes, y nombre y tipo de remontes.

## Datos reales incluidos (2026-12-01)
- La app arranca con el relieve y las pistas reales de Sierra Nevada, sin descargar nada.
- Los datos descargados o importados por el usuario tienen prioridad; el modelo esquemático sigue disponible.
- Sin recorridos duplicados cuando una pista aparece entera y además por fragmentos.
- El punto de la Laguna de las Yeguas muestra su nombre real cuando es el collado.

## Fase 3 — Entorno visual y mapa 2D/3D (2026-12-01)
- Pinos por debajo del límite del bosque, fuera de pistas y remontes (decorativos), con botón para ocultarlos.
- Tres ambientes de luz (mañana, mediodía, atardecer) con cielo, sol y sombras del relieve.
- Bajada con balizas por color de dificultad (borde derecho con punta naranja) y arcos de salida y meta.
- Mapa 2D cenital con norte arriba, curvas de nivel, escala, desplazamiento y zoom (botón o tecla M).

## Publicación (2026-12-01)
- La app se abre desde el navegador en https://sierra-nevada-3d-mu.vercel.app

## Fase 2 — Velocidad y datos reales (2026-12-01)
- Bajada a 1x, 2x, 5x y 10x (teclas 1, 2, 5, 0; espacio pausa; Esc sale).
- Carga de relieve real (Terrain Tiles) y pistas, remontes y topónimos de OpenStreetMap desde el navegador.
- Caché en el navegador, exportación e importación del paquete de datos (.json / .geojson) y vuelta al modelo esquemático.
- Buscador de pistas, remontes visibles/ocultables y atribución de las fuentes.
- Validado con datos reales el 2026-12-01.

## Fase 1 — Visor 3D y bajada en primera persona (2026-12-01)
- Terreno 3D con pistas coloreadas por dificultad y puntos de referencia.
- Panel con filtros por dificultad y sector, ficha de pista y enfoque de cámara.
- Bajada en primera persona con pausa, cámara casco/dron, minimapa por tramos y telemetría en vivo.
- Resumen final: repetir bajada, cambiar de pista o menú principal.
