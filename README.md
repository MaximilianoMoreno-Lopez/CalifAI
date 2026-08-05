# CALIFAI, web corporativa

Sitio web estático de **CALIFAI CONSULTING, S.L.U.**, un grupo de consultoría con sede en
Córdoba. CALIFAI es la casa común y agrupa cuatro marcas especializadas, cada una con su
propia página.

| Marca | Qué resuelve | Página |
|---|---|---|
| Avanta | Asesoría para ONG y tercer sector (contabilidad, nóminas, fiscal, justificación) | `avanta.html` |
| Séneca | Movilidad Erasmus+ y proyectos europeos | `seneca.html` |
| Axioma | Inteligencia artificial y automatización | `axioma.html` |
| Olea | Sostenibilidad, ESG y financiación verde | `olea.html` |

Hecho con HTML, CSS y un poco de JavaScript. Sin build, sin npm, sin frameworks.

## Producción

```
https://maximilianomoreno-lopez.github.io/CalifAI/
```

Esa capitalización es la buena, `CalifAI` con la C y la A mayúsculas. GitHub Pages
distingue mayúsculas y minúsculas en la ruta.

Como el sitio cuelga del subdirectorio `/CalifAI/`, **todos los enlaces internos deben ser
relativos** (`avanta.html`, `assets/logo-califai.svg`, `styles.css`). Cualquier ruta que
empiece por `/` rompe la navegación y las imágenes. Las únicas URL absolutas del proyecto
son las de `canonical`, `og:url` y `sitemap.xml`, que sí llevan el dominio completo.

## Estructura

```
index.html          Portada. Secciones ancladas: hero, franja de capacidades, marcas,
                    por qué CALIFAI, cómo trabajamos, nosotros y contacto.
avanta.html         Página de la marca Avanta (asesoría para ONG y tercer sector).
seneca.html         Página de la marca Séneca (movilidad europea).
axioma.html         Página de la marca Axioma (IA y automatización).
olea.html           Página de la marca Olea (sostenibilidad y ESG).
aviso-legal.html    Aviso legal (LSSI). Lleva noindex.
privacidad.html     Política de privacidad (RGPD y LOPDGDD). Lleva noindex.
404.html            Página de error de GitHub Pages, con enlaces a la portada y a las marcas.
robots.txt          Permite el rastreo completo y apunta al sitemap.
sitemap.xml         Las cinco URL indexables. Quedan fuera aviso-legal.html, privacidad.html
                    y 404.html, las tres con noindex.
styles.css          Estilos (variables de marca, mobile-first).
script.js           Menú móvil, animación de entrada y año del pie.
assets/             Logos SVG, marcas de cada submarca y og-image.png.
califai-brief.md    Brief de marca y de contenidos.
.nojekyll           Evita el procesado Jekyll en GitHub Pages.
```

Ojo, **`README.md` y `califai-brief.md` se sirven públicamente** junto al resto del sitio
en GitHub Pages. Todo lo que se escriba aquí es accesible desde internet, así que nada de
datos personales ni de información que no quieras publicar.

## Publicar en GitHub Pages

1. Sube el repo a GitHub.
2. En **Settings, Pages, Build and deployment**, elige Source = *Deploy from a branch*,
   Branch = `main`, carpeta = `/ (root)`.
3. La web queda publicada en la URL de arriba en un par de minutos.

No hay paso de build, `index.html` está en la raíz.

## Reglas de redacción del proyecto

- **Sin rayas largas.** Prohibidos los caracteres U+2014 (—) y U+2013 (–) en el texto
  visible. Delatan texto generado por IA. Usa comas, puntos, paréntesis o un guion corto.
- **Sin emojis como iconos.** Los iconos son SVG de línea inline, con `stroke="currentColor"`,
  como los que ya usa el sitio.
- **Sin abusar de los dos puntos.** Si aparecen tres veces en el mismo bloque, reformula.
- **Nada inventado.** Prohibido crear clientes, testimonios, casos de éxito, cifras de
  resultados, premios, CIF, teléfonos o correos que no existan. Los marcadores
  `[pendiente]` y `(pendiente)` se quedan como están hasta que haya dato real.
- Tono serio, claro y directo, cercano pero profesional.

## Marca

| Uso | Hex |
|---|---|
| Azul marino (principal) | `#1B2A8E` |
| Oro | `#F6C61C` |
| Naranja (acento) | `#E07B1E` |
| Azul medianoche (degradado) | `#0A1020` a `#16203A` |
| Crema | `#F6F2E9` |
| Gris de texto | `#4A505C` |

Colores de cada marca hija, tal como están en `styles.css`: Avanta `#C9912B`,
Séneca `#2647C4`, Axioma `#7A5AF8`, Olea `#1F9D63`. Para texto de acento sobre fondo claro
el CSS usa variantes con más contraste (`--accent-ink`), no el color plano.

Tipografías: **Fraunces** (titulares) e **Inter** (texto), servidas desde Google Fonts.

## Imagen para compartir y favicon

`assets/og-image.png` (1200x630) es la imagen de Open Graph. Está generada a partir de
`assets/califai_plata_medianoche.svg` sobre el fondo azul medianoche. Para regenerarla,
monta un HTML de 1200x630 con el SVG y haz una captura con Chrome en modo headless:

```bash
chrome --headless --disable-gpu --window-size=1200,630 \
  --screenshot=assets/og-image.png og.html
```

El favicon usa `assets/califai_icono_metalico.svg`. Si quieres además `.png` de 512px e
`.ico` para máxima compatibilidad, exporta ese SVG, por ejemplo con `rsvg-convert`:

```bash
rsvg-convert -w 512 -h 512 assets/califai_icono_metalico.svg -o assets/favicon-512.png
```

## Pendientes

Datos y decisiones que solo puede cerrar la empresa. Busca `[pendiente]` y `(pendiente)`
en el código para localizarlos.

- **Ningún canal de contacto operativo.** Es lo más urgente. `hola@califai.es` aparece en la
  portada y en las dos páginas legales marcado como pendiente de alta y sin `mailto:`, el
  teléfono y LinkedIn son texto plano marcado como pendiente, y el formulario está
  deshabilitado. Mientras siga así, la web no puede recibir ni una consulta y tampoco hay
  vía real para ejercer los derechos del RGPD (punto 7 de `privacidad.html`) ni para el
  artículo 10 de la LSSI (punto 1 de `aviso-legal.html`). Da de alta el buzón cuanto antes o
  publica un canal alternativo real, por ejemplo la dirección postal completa.
- **Formulario de contacto.** Hoy está visible pero deshabilitado y no envía nada. Para
  activarlo, crea la cuenta en [Formspree](https://formspree.io) o
  [Getform](https://getform.io), añade al `<form>` de `index.html` los atributos `action` y
  `method` con el endpoint real (`<form class="form" action="https://formspree.io/f/XXXX"
  method="POST">`), quita el `disabled` de los campos y de la casilla, y borra el aviso
  `.form__notice`. Repasa después los puntos 2 y 3 de `privacidad.html`, redactados en futuro
  porque hoy el formulario no recoge datos, y el párrafo de contacto de la portada.
- **Textos de los CTA.** Los botones dicen "Diagnóstico gratuito" y "Hablemos", sin prometer
  una reserva inmediata, precisamente porque no hay canal abierto. Cuando lo haya, puedes
  volver a un CTA de acción del tipo "Reserva tu diagnóstico gratuito".
- **CIF y domicilio.** Faltan en el pie de las seis páginas que lo llevan (portada, las
  cuatro de marca y `404.html`) y en las dos páginas legales. `aviso-legal.html` y
  `privacidad.html` usan un pie reducido, solo copyright y enlaces legales cruzados.
- **Constitución de la sociedad.** Confirma que la S.L.U. está constituida e inscrita antes
  de seguir usando la denominación "CALIFAI CONSULTING, S.L.U." en el pie. Si aún no lo
  está, hay que cambiar esa firma.
- **Páginas legales.** Los textos vienen de una plantilla estándar y **no los ha revisado
  un profesional**. Cada página lo advierte a la vista del visitante en un `<p class="note">`
  bajo el `<h1>`; ese aviso se quita cuando el documento esté revisado y completo. Los dos
  documentos llevan al final la fecha de última actualización, que hay que subir cada vez
  que cambie el texto, porque es la versión que acepta quien marca la casilla del formulario.
- **Transferencias internacionales.** En el punto 6 de `privacidad.html` queda por
  confirmar el mecanismo concreto (decisión de adecuación o cláusulas tipo) que declaran
  GitHub y Google.
- **404.html en rutas anidadas.** GitHub Pages sirve esta página para cualquier ruta que no
  exista, también las anidadas del tipo `/CalifAI/loquesea/otra`. Ahí sus enlaces relativos
  resuelven mal y se pierden el CSS y las imágenes. Se arregla con un `<base href>` absoluto
  en el `<head>`, pero entonces hay que reescribir el enlace `#main` de saltar al contenido,
  porque con `<base>` un ancla suelta deja de apuntar a la propia página.
- **Casos de éxito y testimonios.** Solo cuando existan y sean reales, nunca inventados.
