# Tipografías autoalojadas

Estos cuatro archivos son las fuentes variables **Fraunces** e **Inter**, en formato WOFF2 y
limitadas a los subconjuntos `latin` y `latin-ext`, que es lo que necesita un sitio en
español. Se cargan desde `../fonts.css`.

## Por qué están aquí y no se piden a Google Fonts

Cargar tipografías desde `fonts.googleapis.com` hace que el navegador de cada visitante
abra una conexión con un servidor de Google y le transmita su dirección IP junto con los
datos técnicos de la petición. En una web cualquiera es una molestia; en la web de un
despacho que asesora en protección de datos, es una contradicción que un cliente informado
detecta enseguida.

Autoalojarlas además elimina dos `preconnect` y una hoja de estilo externa bloqueante, así
que la página pinta antes.

Si alguna vez vuelven a servirse desde un CDN, hay que actualizar los apartados 5, 6 y 8 de
`privacidad.html`, que ahora afirman que el sitio no carga recursos de terceros.

## Licencia

Ambas familias se distribuyen bajo la **SIL Open Font License 1.1**, que permite el uso,
la redistribución y el alojamiento propio. Los textos completos de la licencia y sus
autores están en los repositorios oficiales:

- Fraunces — https://github.com/undercasetype/Fraunces
- Inter — https://github.com/rsms/inter

## Cómo regenerar estos archivos

1. Pedir el CSS a la API de Google Fonts con un agente de usuario moderno, para que
   devuelva WOFF2:
   `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600..700&family=Inter:wght@400..700&display=swap`
2. Quedarse solo con los bloques `@font-face` comentados como `latin` y `latin-ext`.
3. Descargar cada `.woff2` a esta carpeta.
4. Reescribir las URL de `src` a rutas relativas (`fonts/nombre.woff2`) y guardar el
   resultado en `assets/fonts.css`.

Si se añade una versión del sitio en un alfabeto distinto del latino, hay que repetir el
proceso incluyendo los subconjuntos que correspondan.
