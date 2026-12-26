# Comprobaciones antes de publicar un cambio

## Funciones clave (deben seguir en index.html)
buildTrack, sample, buildHeights, groundAlt, buildTerrainMesh, buildPisteMeshes, buildLabels,
buildPanel, applyFilters, selectPiste, startRide, stepRide, setMult, setPaused, updateHud,
drawMini, finishRide, leaveRide, goMenu, loadSchema, loadReal, downloadHeights, downloadOSM,
normalizeOSM, trackFromPath, restoreData, buildTrees, lightTrees, setLight, bakeTerrainLight,
buildArch, covered, liftType, buildLifts, moveChairs, buildBuildings, findCrossings, buildGuides,
updateOrient, updateRideLabels, buildRefs, enterTrack, findJunctions, optionsFrom, liftRoutes, updateChoice, takeOption,
enterLift, stepLift, updateLiftCamera, finishRide, endRoute, noiseTexture, buildBackdrop, groomed, setQuality, placeSun,
updateSkis, setVignette, updateTrail, toggleSound, planRoute, buildPlan, drawPlan, startPlan, armPlan, setView, fit2d, frame2d, overview2d,
ico, conIcono, syncDialogs, moveFocus, avisoCarga, falloCarga

## Prueba manual
- [ ] La app se puede instalar; tras abrirla una vez, carga también en modo avión.
- [ ] Después de publicar un cambio, al abrirla con conexión aparece la versión nueva.
- [ ] El menú carga sin errores en consola.
- [ ] Filtros, buscador, puntos de referencia, etiquetas y remontes responden.
- [ ] Elegir pista muestra la ficha; "Bajar pista" inicia la bajada.
- [ ] Pausa, 1x/2x/5x/10x, cámara y salir funcionan.
- [ ] El resumen permite repetir, cambiar de pista y volver al menú.
- [ ] "Datos del mapa": descargar, importar, guardar paquete y modelo esquemático.
- [ ] Cambiar la luz y ocultar/mostrar árboles.
- [ ] Mapa 2D: desplazar, ampliar, elegir pista (lista y clic), bajar y volver al mapa.
- [ ] La app arranca con datos reales; El Águila ronda 6,2 km y 1.152 m de desnivel.
- [ ] En la bajada se ven remontes, edificios, carteles de cruce, rótulos y el minimapa con contexto.
- [ ] En un cruce se puede cambiar de pista; al final se puede coger un remonte, llegar arriba y seguir; el resumen lista los tramos.
- [ ] Calidad alta y ligera cambian sin errores; en la bajada se ven los esquís; el sonido se activa y desactiva.
- [ ] El planificador encuentra una ruta, la dibuja en el mapa y la recorre hasta el destino; respeta la dificultad máxima.
- [ ] En la bajada en primera persona la cámara va baja, los esquís pisan la nieve y a gran velocidad hay vibración y viñeta; con la cámara de dron se ven las huellas.
- [ ] A 390×844, 844×390, 820×1180, 1440×900 y 1920×1080: sin desplazamiento horizontal y, en la bajada, sin paneles que se tapen (también con un cruce a la vista).
- [ ] Solo con flechas, Intro y Escape: menú, ajustes, filtros, lista, ficha, bajada, controles, planificador y resumen. Cada diálogo recibe el foco y lo devuelve al cerrarse.
- [ ] Sin conexión y sin caché aparece «Reintentar». Importar un archivo que no es válido mantiene el mapa.
- [ ] Con las cabeceras de `vercel.json`, la consola no muestra bloqueos de contenido y «Datos del mapa» sigue descargando relieve y pistas.
