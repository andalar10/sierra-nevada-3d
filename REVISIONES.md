# Revisiones de diseño y seguridad

Estado de cada revisión y lo que queda por hacer. Se actualiza con cada cambio que resuelva un punto.

## 2026-12-26 · Diseño (UX) · corregido
Versión revisada: `c4b61e9`, la publicada. Probada a 390×844, 844×390, 820×1180, 1440×900 y 1920×1080 en un navegador de escritorio con render por software, no en dispositivos reales.

Corregido el mismo día y vuelto a probar en esos cinco tamaños. Falta probarlo en una tele y en un móvil reales.

### Crítico
- [x] Móvil en horizontal: en la bajada, el panel inferior tapa las indicaciones del minimapa (rumbo y próximo cruce).
- [x] Controles de la bajada de 33 px de alto en el móvil y 40 px en el resto; etiquetas del mapa de 25 px. El mínimo es 44 px.
- [x] Teclado y mando: al abrir, el foco pasa por 17 etiquetas del mapa antes de llegar a «Explorar la estación». Los diálogos de datos y del planificador no reciben el foco ni se cierran con Escape, y las flechas no mueven el foco por los menús.
- [x] Tele: la letra es la misma que en el ordenador (de 10 a 14 px en casi todo) y los paneles quedan a 12 px del borde.

### Visual
- [x] En el móvil, la lista de pistas queda por debajo de los ajustes de luz, árboles y calidad.
- [x] Las etiquetas del mapa se tapan entre sí en el móvil.
- [x] El menú ofrece «Cargar relieve y pistas reales» cuando ya están cargadas.
- [x] Aspecto genérico: degradado azul, paneles translúcidos con sombra, títulos en mayúsculas y emojis como iconos.

### Estados
- [x] Si la app no carga, el aviso no ofrece «Reintentar».
- [x] Si se importa un paquete con una dificultad desconocida, el mapa se queda sin pistas hasta recargar y el error sale en inglés.
- Correcto: hay pantalla de carga, aviso de lista vacía y mensajes si falla la descarga. No hay desplazamiento horizontal.

## 2026-12-26 · Seguridad · corregido
La app no tiene cuentas, base de datos propia, claves ni cookies.

### Crítico o alto
- Nada encontrado. Los nombres de un archivo importado se muestran como texto: se probó con código dentro y no se ejecuta.

### Medio
- [x] Three.js se carga desde jsDelivr sin comprobar su integridad. Conviene servirlo desde la propia app, que además evita depender de otro servidor.
- [x] Sin política de contenido (CSP) ni protección para que otra web incruste la app.

### Endurecimiento
- [x] Validar el archivo importado (tamaño, dificultades y coordenadas) antes de borrar el mapa actual.
- [x] Los `.md` del repositorio también se publican en la web (`.vercelignore`).

### Riesgo que queda
- La política de contenido admite el código escrito dentro de `index.html` (`unsafe-inline`), porque la app es un solo archivo. Limita con qué servidores se puede conectar, pero no impediría por sí sola ejecutar código inyectado; de eso protege que los nombres se muestren siempre como texto.
