# Web de Carlector

Páginas públicas de Carlector en https://carlector.goworkspain.com: portada, política de privacidad, términos de uso, normas de la comunidad, borrar la cuenta y soporte, en español y en inglés. La app enlaza a `/legal/privacy`, `/legal/terms` y `/legal/community-guidelines`, y Google Play pide `/legal/delete-account`.

## Cómo cambiar un texto

1. Edita el Markdown en `src/content/es/` y su traducción en `src/content/en/`.
2. Si cambia el contenido de un documento legal, cambia la fecha de `VERSION` en `src/build.mjs` y sube `LEGAL_CURRENT_VERSION` en la API, para que todos acepten la versión nueva.
3. Genera la web con `node src/build.mjs`. No necesita instalar nada.
4. Haz commit y push. GitHub Pages publica la carpeta `docs/` de la rama `main`.

## Notas

- `docs/CNAME` fija el dominio `carlector.goworkspain.com`. En el DNS de goworkspain.com hay un registro CNAME `carlector` que apunta a `goworkspain.github.io`; si el dominio cambia de proveedor, hay que copiarlo.
- Las fuentes Orbitron y Barlow van incluidas con su licencia (SIL Open Font License) en `src/assets/fonts/`. La web no carga nada de terceros: ni fuentes de Google, ni analítica, ni cookies.
- Los textos legales vienen del documento «Borradores legales de Carlector». Si se cambian aquí, hay que cambiarlos también allí.
