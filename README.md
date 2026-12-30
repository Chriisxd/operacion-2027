# OPERACIÓN 2027

Proyecto estático en HTML, CSS y JavaScript. No necesita backend ni base de datos.

## Probar
1. Descomprime el ZIP.
2. Abre la carpeta en Visual Studio Code.
3. Ejecuta `index.html` con Live Server, o abre el archivo directamente en el navegador.

## Personalizar antes de publicar
- En `js/missions.js`, cambia `CREATOR_BIRTHDAY_DAY` por el día real del cumpleaños del creador (número del 1 al 31).
- En `index.html`, cambia el texto de la dedicatoria final y el nombre de la investigadora si deseas incluirlo.
- La misión 2 tiene tres etapas progresivas: rastreo de símbolo hueco, filtro de marca inferior y triangulación de marca superior. La cuadrícula cambia de tamaño y los símbolos se mezclan en cada etapa.
- La tercera etapa y la ubicación de la señal se generan de nuevo al reiniciar; no se puede resolver memorizando una posición fija.

## Publicar en GitHub Pages
1. Crea un repositorio público en GitHub y sube el contenido de esta carpeta (no la carpeta ZIP).
2. En Settings → Pages, selecciona Deploy from a branch.
3. Selecciona `main` y `/ (root)` y guarda.
4. Cuando GitHub Pages publique el sitio, abre la URL y genera un QR con esa dirección.
