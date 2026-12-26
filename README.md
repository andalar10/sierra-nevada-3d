# Sierra Nevada 3D

Visor 3D de pistas con bajada en primera persona. La app está en `index.html` (Three.js incluido en `vendor/`, con la versión fija), sin compilación. Es una PWA: `manifest.webmanifest`, `sw.js` e `icons/`.

- Web: https://sierra-nevada-3d-mu.vercel.app (Vercel; cada push a `main` despliega).
- Local: `python3 -m http.server` y abrir http://localhost:8000
- Historial en `CHANGELOG.md`; comprobaciones en `REGRESION.md`; revisiones de diseño y seguridad en `REVISIONES.md`.

Datos reales: pistas © colaboradores de OpenStreetMap (ODbL); relieve Terrain Tiles. No usar para orientarse en la montaña.
- Las cabeceras de seguridad están en `vercel.json`. Si la app necesita conectar con otro servidor, hay que añadirlo a `connect-src`; si no, el navegador lo bloquea.
