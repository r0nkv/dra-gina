# Propuesta digital · Dra. Gina

Página estática en HTML, CSS y JavaScript. No requiere instalación ni compilación.

## Verla en tu computador

Abre `index.html` con doble clic. Necesitas internet para ver las fotografías de portada y la tipografía.

Para verla en tu celular, conectado al mismo wifi, ejecuta dentro de esta carpeta:

    py -m http.server 8000 --bind 0.0.0.0

Luego abre `http://IP-DE-TU-COMPUTADOR:8000` en el teléfono (la IP aparece al ejecutar `ipconfig`).

## Editar lo principal

Todo está al inicio de `script.js`, en `CONFIG`:

- `whatsappPropuesta`: tu número, solo dígitos y con código de país (`'56912345678'`). Mientras esté vacío, el botón abre WhatsApp con el mensaje escrito y deja elegir el contacto.
- `consulta.horario`: horario de ejemplo que usa el asistente.
- `catalogo`: nombres, grupos y descripciones.

Los precios están en `index.html`, sección `inversion`. Si cambias la administración mensual, cambia también `administracion` en `CONFIG`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `dra-gina`.
2. Sube el contenido de esta carpeta (incluida `assets`), con `index.html` en la raíz.
3. Entra a **Settings > Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En unos minutos quedará en `https://TU-USUARIO.github.io/dra-gina/`.

La página pide a los buscadores que no la indexen, pero cualquiera que tenga el enlace puede verla, con los precios incluidos.

## Qué es demostración

El formulario, el asistente, la muestra de página, la ficha de mapa, la publicación y el anuncio son ejemplos. No envían, guardan ni reservan nada.

## Imágenes

Las fotografías de ambiente se cargan desde Unsplash y son referenciales. El retrato proviene del material entregado de la consulta.
