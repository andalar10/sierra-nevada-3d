# Revisiones de diseño y seguridad

Estado de cada revisión y lo que queda por hacer. Se actualiza con cada cambio que resuelva un punto.

## 2026-12-26 · Diseño (UX) · diagnóstico hecho, correcciones pendientes
Versión revisada: `c4b61e9`, la publicada. Probada a 390×844, 844×390, 820×1180, 1440×900 y 1920×1080 en un navegador de escritorio con render por software, no en dispositivos reales.

### Crítico
- [ ] Móvil en horizontal: en la bajada, el panel inferior tapa las indicaciones del minimapa (rumbo y próximo cruce).
- [ ] Controles de la bajada de 33 px de alto en el móvil y 40 px en el resto; etiquetas del mapa de 25 px. El mínimo es 44 px.
- [ ] Teclado y mando: al abrir, el foco pasa por 17 etiquetas del mapa antes de llegar a «Explorar la estación». Los diálogos de datos y del planificador no reciben el foco ni se cierran con Escape, y las flechas no mueven el foco por los menús.
- [ ] Tele: la letra es la misma que en el ordenador (de 10 a 14 px en casi todo) y los paneles quedan a 12 px del borde.

### Visual
- [ ] En el móvil, la lista de pistas queda por debajo de los ajustes de luz, árboles y calidad.
- [ ] Las etiquetas del mapa se tapan entre sí en el móvil.
- [ ] El menú ofrece «Cargar relieve y pistas reales» cuando ya están cargadas.
- [ ] Aspecto genérico: degradado azul, paneles translúcidos con sombra, títulos en mayúsculas y emojis como iconos.

### Estados
- [ ] Si la app no carga, el aviso no ofrece «Reintentar».
- [ ] Si se importa un paquete con una dificultad desconocida, el mapa se queda sin pistas hasta recargar y el error sale en inglés.
- Correcto: hay pantalla de carga, aviso de lista vacía y mensajes si falla la descarga. No hay desplazamiento horizontal.

## 2026-12-26 · Seguridad · diagnóstico hecho, correcciones pendientes
La app no tiene cuentas, base de datos propia, claves ni cookies.

### Crítico o alto
- Nada encontrado. Los nombres de un archivo importado se muestran como texto: se probó con código dentro y no se ejecuta.

### Medio
- [ ] Three.js se carga desde jsDelivr sin comprobar su integridad. Conviene servirlo desde la propia app, que además evita depender de otro servidor.
- [ ] Sin política de contenido (CSP) ni protección para que otra web incruste la app.

### Endurecimiento
- [ ] Validar el archivo importado (tamaño, dificultades y coordenadas) antes de borrar el mapa actual.
- [ ] Los `.md` del repositorio también se publican en la web (`.vercelignore`).
