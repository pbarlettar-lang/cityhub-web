---
name: revisar-celular
description: Revisa en vista de celular (iPhone y Android) las páginas HTML cambiadas antes de abrir un PR. Úsala después de editar cualquier .html, .css o el JavaScript de la página.
---

# Revisar en celular antes del PR

El 90% de los clientes de CityHub entra desde el celular. Antes de proponer un cambio a una página:

1. Desde la raíz del repo corre:
   `node .claude/skills/revisar-celular/captura.js index.html` (agrega otras páginas cambiadas, p. ej. `privacidad/index.html`).
2. Abre las fotos de `/tmp/revisar-celular/` con la herramienta Read y míralas de verdad: textos cortados, botones tapados,
   cosas que se salen a lo ancho, el botón de WhatsApp visible.
3. Si el script marca avisos (scroll de lado o errores de JavaScript), arréglalos antes del PR.
4. En la descripción del PR escribe una línea: «Revisado en vista de iPhone y Android».

Notas:
- Playwright ya viene instalado en el entorno de Claude en la nube; no lo instales otra vez.
- Si la página carga algo de script.google.com y la red lo bloquea, la foto muestra solo el marco: dilo en el PR, no es una falla.
