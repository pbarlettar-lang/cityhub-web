# cityhub.com.co — reglas para Claude

Página pública de CityHub (cocinas ocultas, locales y Virtual Hub en Barranquilla). HTML, CSS y JavaScript sin
compilar, publicada con GitHub Pages desde `main` (dominio en `CNAME`). Este repo es PÚBLICO: no escribas aquí
datos de clientes, correos, claves ni cifras internas.

## Cómo se trabaja
- Cambios en la rama que te asignen y por PR a `main`; Paolo los revisa. Nada se publica sin PR.
- Textos en español de Colombia, cortos y claros. Precios en pesos con puntos de miles (`$5.000.000`) y «+ IVA».
- Antes del PR usa la skill `revisar-celular` (casi todos entran desde el celular).
- Si algo no cuadra (un precio, un texto, un dato), avísale a Paolo en vez de «arreglarlo» a tu criterio.

## Reglas del contenido
- Precios y m² de las cocinas salen del BROCHURE, nunca de los contratos. Si no tienes el dato, pregunta.
- La disponibilidad se cambia solo en el bloque `COCINAS` / `LOCALES` al inicio de `index.html` (campo `estado`:
  «Disponible», «Ocupada» o «Disponible desde …»). Campos extra que ya existen: `promo`, `equipada`, `sinPlano`.
- El contador de visitas y clics a WhatsApp (final de `index.html`) manda datos a un Apps Script: no cambies su URL.
- `privacidad/` y `eliminar-cuenta/` las exigen las tiendas de apps: no las quites ni cambies su dirección.

## Archivos delicados
El candado de `.claude/settings.json` pide confirmación antes de tocar los archivos de `.claude/hooks/protegidos.txt`
(dominio, robots, sitemap, páginas de las tiendas). No lo desactives.
