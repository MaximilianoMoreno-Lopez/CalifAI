# CALIFAI, web corporativa

Sitio web estático de **CALIFAI CONSULTING, S.L.U.**, un grupo de consultoría con sede en
Córdoba. CALIFAI es la casa común y agrupa cuatro marcas especializadas.

| Marca | Qué resuelve | Página |
|---|---|---|
| Avanta | Asesoría fiscal, contable y laboral. Empresas, autónomos y tercer sector | `avanta.html` |
| — | Especialidad: constitución y compliance de entidades sin ánimo de lucro | `avanta-tercer-sector.html` |
| — | Especialidad: justificación y fiscalidad de fondos Erasmus+ y CES | `avanta-erasmus.html` |
| Séneca | Proyectos Erasmus+ y Cuerpo Europeo de Solidaridad | `seneca.html` |
| Axioma | Automatización de procesos e inteligencia artificial aplicada | `axioma.html` |
| Olea | Huella de carbono, informes de sostenibilidad y financiación verde | `olea.html` |

Hecho con HTML, CSS y un poco de JavaScript. Sin build, sin npm, sin frameworks.

## Producción

```
https://califai.eu/
```

Dominio propio configurado en los ajustes de GitHub Pages. La antigua
`maximilianomoreno-lopez.github.io/CalifAI/` redirige ahí con un 301.

El despliegue lo hace `.github/workflows/pages.yml` en cada push a `main`. Pages está en modo
«GitHub Actions»: sin ese archivo los push no se publican (pasó de agosto a noviembre de 2026).

Mantén **todos los enlaces internos relativos**, para que la web funcione igual en el dominio
propio, en la URL de github.io y abriendo los archivos en local (`avanta.html`, `assets/logo-califai.svg`, `styles.css`). Cualquier ruta que
empiece por `/` rompe la navegación y las imágenes. Las únicas URL absolutas del proyecto
son las de `canonical`, `og:url`, el JSON-LD y `sitemap.xml`, que sí llevan el dominio
completo.

## Estructura

```
index.html                  Portada. Secciones ancladas: hero (con el índice de las
                            cuatro áreas), marcas, por qué nosotros, honorarios, proceso, nosotros
                            y contacto.
avanta.html                 Avanta, la asesoría. Perfiles de cliente, servicios en
                            detalle, calendario del año, oferta de igualar precio,
                            alcance (qué entra y qué no) y preguntas frecuentes.
avanta-tercer-sector.html   Especialidad de tercer sector: comparativa de figuras
                            jurídicas, los seis errores de estatutos, compliance
                            estatutario, calendario interno, riesgos legales,
                            fiscalidad de las ESFL y subvenciones.
avanta-erasmus.html         Especialidad de fondos europeos: costes unitarios frente
                            a costes reales, las partidas y quién cobra cada una,
                            justificantes por participante, contabilización del
                            anticipo, IVA e Impuesto sobre Sociedades, IRPF de los
                            participantes y tipos de control.
seneca.html                 Séneca. Tabla de programas, proceso en seis fases y
                            reparto de trabajo con Avanta.
axioma.html                 Axioma. Servicios, dónde funciona hoy la IA y dónde no,
                            y tratamiento de datos.
olea.html                   Olea. Servicios, contexto normativo y postura sobre
                            el greenwashing.
aviso-legal.html            Aviso legal (LSSI). Lleva noindex.
privacidad.html             Política de privacidad (RGPD y LOPDGDD). Lleva noindex.
404.html                    Página de error de GitHub Pages.
robots.txt                  Permite el rastreo completo y apunta al sitemap.
sitemap.xml                 Las siete URL indexables. Quedan fuera aviso-legal.html,
                            privacidad.html y 404.html, las tres con noindex.
styles.css                  Estilos (variables de marca, mobile-first).
script.js                   Menú móvil, animación de entrada y año del pie.
assets/                     Logos SVG, marcas de cada submarca y og-image.png.
califai-brief.md            Brief de marca y de contenidos.
.nojekyll                   Evita el procesado Jekyll en GitHub Pages.
```

## Sistema de diseño

Todo vive en `styles.css`, ordenado por bloques y con las decisiones comentadas donde no
son obvias. Lo que conviene saber antes de tocarlo:

- **Color de marca.** Cada página de marca pone una clase en el `<body>`
  (`brand-avanta`, `brand-seneca`, `brand-axioma`, `brand-olea`) que sobrescribe
  `--accent` y sus variantes. El `<meta name="theme-color">` de cada página repite ese hex
  a mano: si cambias un color en el CSS, actualiza también el meta.
- **`--accent` frente a `--accent-ink`.** El primero es para barras, bordes e iconos
  decorativos. Cualquier **texto** de acento sobre fondo claro usa `--accent-ink`, que es
  el que cumple contraste AA. No los intercambies.
- **Papel y grano.** El fondo general es papel (`--paper`, #FCFAF6), no blanco. Las bandas
  crema, las oscuras, el hero, el hero de marca, la banda de cierre, la oferta y el pie
  llevan un grano estático (`--grain` sobre claro, `--grain-light` sobre oscuro). **Sus
  alfas (5 % y 3,5 %) son el tope**: con más grano la tinta de Avanta sobre crema y el
  texto claro sobre el verde de Olea bajan de 4,5:1. El grano nunca va en tarjetas.
- **Una acción principal por bloque.** Sobre fondo claro el botón principal es navy
  (`.btn--primary`). Sobre fondo oscuro o de marca (`.section--dark`, `.brandhero`,
  `.cta-band`, `.offer`) el principal es **oro con texto medianoche** y el secundario,
  transparente con borde blanco. El naranja de acento no hace nunca de botón.
- **Tarjetas.** Una sola receta: blanco (`--card-warm` sobre crema), filete de 1 px, radio
  y ninguna sombra en reposo. La sombra y el borde de acento al pasar el ratón son solo
  para tarjetas que son un enlace entero (`.brand-card`, `.next-pages a`). Nada se eleva
  al pasar por encima; solo los botones suben 1 px.
- **Primera pantalla de despacho.** Todas las páginas llevan arriba una `.topbar` medianoche
  con el domicilio y la razón social con el CIF (en móvil, solo el domicilio). El hero de la
  portada va sobre papel: a la izquierda, el titular navy en Fraunces 580 con los botones;
  a la derecha, `.index-card`, una carpeta navy con filete de oro que hace de índice de las
  cuatro áreas (número en oro, nombre, capacidad y enlace; al pasar asoma el hilo del color
  de la marca) y acaba en «Consultar honorarios». Detrás, una celosía andalusí en
  trazo navy al 6 % (`--lattice`) que se funde hacia el texto; en móvil no sale. En escritorio cabe entero en 1366 × 768. Los botones
  tienen esquina recta de 6 px, no forma de píldora. El caso típico («Un caso que vemos a
  menudo») cierra la sección de marcas (`.case-note`).
- **Hero de marca.** Las seis páginas de marca usan la misma plantilla: `.brandhero__text`
  con antetítulo, h1, entradilla, botones y datos, y `.brandhero__art` con el arco de la
  Mezquita en trazo (`.arch--outline`) y el sello de la marca. El arco solo aparece desde
  1000 px; por debajo queda el sello pequeño encima del antetítulo. El filete inferior va
  en el color de cada marca (`--brand-rule`).
- **Componentes de página larga.** Las páginas de Avanta usan un bloque de componentes
  propio al final del CSS: `.pagenav` (subnavegación pegajosa, con el sello de la marca y
  la llamada del hero a la derecha), `.gist` (el resumen de arriba), `.deliver` (las
  tarjetas de «qué te entregamos»), `.disclose` (las secciones plegables, numeradas como
  un índice), `.spec` (tabla que se convierte en fichas en móvil, con `data-th` en cada
  celda), `.faq`, `.cal`, `.plans`, `.scope` (lo que queda fuera va en
  `<ol class="scope__list">`, con el número a la vista para que la nota pueda decir «el
  cuarto punto»), `.glossary`, `.offer`, `.flow`, `.stats`, `.next-pages`, `.meta` (el
  sello de fecha bajo las migas) y los avisos `.note`, `.risk` y `.datum`. En las páginas
  con `.pagenav` cada cabecera de sección lleva su número (01, 02…) generado por CSS.
- **Cabecera partida.** Una `.section__head` no centrada que lleve `.section__lead` debe
  llevar también `.section__head--split`: desde 1000 px el título va a la izquierda y la
  entradilla a la derecha.

### La regla de oro de estas páginas

Las páginas de especialidad siguen todas la misma estructura, y conviene mantenerla:

```
Hero            → qué resolvemos, en una frase
.gist           → el problema y nuestra respuesta, en tres párrafos
.deliver        → qué te entregamos: cuatro tarjetas concretas
[una sección visible de apoyo: una tabla, un glosario…]
.disclose       → TODO el detalle normativo, plegado
.faq            → las preguntas de la primera llamada
.note           → la nota de alcance, con la fecha de revisión
.next-pages     → las páginas hermanas
CTA             → siempre lo último
```

La fecha de revisión aparece dos veces, en la nota de alcance y en `<p class="meta">` bajo
las migas: si la cambias, cambia las dos.

**El detalle técnico va siempre plegado.** La primera versión de estas páginas tenía
hasta 36 pantallas de scroll en móvil y 24 minutos de lectura: explicaba estupendamente
el derecho de asociaciones y no explicaba qué compra el cliente. Ahora ninguna pasa de 13
pantallas con los plegables cerrados, y el contenido sigue entero dentro del HTML, así
que los buscadores lo indexan igual.

Si añades material técnico nuevo, va **dentro de un `<details>`**, no suelto en la página.
La norma es la prueba, no el mensaje.
- **Avisos.** Tres tonos y ninguno más: `.note` es informativo (blanco con barra de acento), `.risk` es
  advertencia (rojo propio, porque el naranja de Avanta se confunde con una alerta) y
  `.datum` es dato o contexto (azul).
- **`.has-pagenav`.** Va en el `<html>` de las páginas que llevan subnavegación, para que
  el `scroll-padding-top` deje sitio a las dos barras pegajosas.
- **Tablas en móvil.** `.spec` colapsa a fichas por debajo de 720 px y saca la etiqueta de
  cada celda del atributo `data-th`. Si añades una columna, añade su `data-th`.
- **Tipografías autoalojadas.** Fraunces e Inter se sirven desde `assets/fonts/` a través de
  `assets/fonts.css`, no desde Google Fonts. El motivo y el procedimiento para regenerarlas
  están en `assets/fonts/LEEME.md`. **Si algún día vuelven a un CDN, hay que actualizar los
  apartados 5, 6 y 8 de `privacidad.html`**, que hoy afirman que el sitio no carga ningún
  recurso de terceros.

`script.js` hace tres cosas y ninguna es imprescindible: el año del pie, el menú móvil, el
resaltado de la sección activa en `.pagenav` y la animación de entrada. Todo es mejora
progresiva salvo el menú móvil.

## Contenido: reglas de la casa

Estas páginas citan normativa. Para que sigan siendo defendibles:

1. **No inventar números.** Ni artículos, ni plazos, ni importes. Si no se puede
   confirmar, se escribe el criterio sin la cifra.
2. **No publicar tarifas de convocatoria.** Los importes por partida de Erasmus+ y del
   Cuerpo Europeo de Solidaridad cambian cada año y por país de acogida. Las páginas
   explican la lógica del modelo, no las tarifas: así no caducan.
3. **Matizar donde no hay doctrina cerrada.** El tratamiento en IRPF del *pocket money*
   del CES y de la ayuda de subsistencia de una movilidad juvenil no está resuelto por una
   consulta vinculante específica. La página lo dice expresamente, y eso suma credibilidad
   en vez de restarla.
4. **Cada página con normativa lleva su nota de alcance** al final, dejando claro que no
   sustituye a un dictamen sobre el caso concreto.

## Pendiente

Estos puntos salieron de una auditoría hecha desde el punto de vista de una consultora
competidora, y están ordenados por lo que más frena una contratación. **Los cuatro
primeros son bloqueantes**: sin ellos, todo el trabajo de contenido no convierte.

1. [ ] **No se puede contactar con la empresa.** Es el problema número uno y no es una
       exageración: los diez botones de llamada a la acción del sitio llevan al mismo
       formulario desactivado. Hace falta un correo operativo y un teléfono. Mientras
       tanto, hasta un `mailto:` provisional sería mejor que lo que hay.
       - Correo y teléfono aparecen como «alta en curso» en `index.html`. Al ponerlos,
         convertirlos en enlaces `mailto:` y `tel:`.
       - Para activar el formulario hay un comentario HTML justo encima con los cinco
         pasos: endpoint en `action`, `method="post"`, quitar los `disabled` de campos y
         botón, borrar el párrafo `.form__notice` y, por último, quitar la clase
         `form--pending` del `<form>` y el `disabled` del `<fieldset class="form__fields">`.
         Mientras `form--pending` siga puesta, los campos se ven fundidos y el botón con
         trazo discontinuo.
2. [~] **Dominio propio.** `califai.eu` ya sirve la web. Falta el correo en ese dominio (la web anuncia `hola@califai.es`, que es otro). Texto original: mientras la web viva en `maximilianomoreno-lopez.github.io` y
       el correo anunciado sea de otro dominio, un comprador corporativo no la pasa a su
       junta. Además todo el SEO se está construyendo sobre una URL que no es tuya.
3. [~] **CIF, domicilio social y datos registrales.**
       - [x] CIF B93929636 y domicilio (Avda. Guerrita, 14, puerta 1 · 14004 Córdoba,
             según la tarjeta de NIF de la AEAT) publicados en el pie completo de las
             páginas, en el texto de las dos legales y en el JSON-LD.
       - [ ] Datos de inscripción en el Registro Mercantil: siguen como `[pendiente]` en
             las dos páginas legales.
       - [ ] Confirmar con la escritura si la sociedad es unipersonal: la web dice
             «S.L.U.» y la tarjeta de NIF dice «SL».

       Sin CIF una empresa no te puede dar de alta como proveedor y una ONG no te puede
       imputar como gasto elegible de una subvención.
4. [ ] **Foto del despacho o del equipo** para el marco en arco de «Sobre nosotros».
       Decidido (30 nov 2026): la portada no lleva la biografía de quien dirige (doctorado,
       ingeniería, etc.); «Sobre nosotros» y «Mirada de economista» hablan del despacho en
       general. Si algún día se quiere poner nombre y trayectoria, que lo pida el propio
       despacho.

Después, por orden de impacto:

5. [ ] **Casos y cifras propias.** Tres a cinco casos con estructura fija (situación, qué
       hicimos, resultado verificable), aunque vayan anonimizados por confidencialidad
       («federación andaluza con 40 entidades asociadas»). Y una franja de cifras reales:
       entidades constituidas, expedientes justificados, importe gestionado, requerimientos
       resueltos sin reintegro. **No inventar ninguna**: media docena de cifras verdaderas
       valen más que toda la sección «por qué nosotros».
6. [ ] **Póliza de responsabilidad civil profesional**, con aseguradora y capital. Para un
       encargo de justificación de seis cifras no es un adorno, es el requisito.
7. [ ] **LinkedIn** de la persona, enlazado desde el pie. Hoy no hay ninguna red social.
8. [ ] **Desarrollar Séneca, Axioma y Olea.** Las páginas de Avanta son piezas de autoridad
       de 40-60 KB; las otras tres siguen siendo folletos de 15 KB. Séneca es la marca con
       la que se capta el cliente de fondos europeos y es de las más flojas.
9. [ ] **Revisar el nombre «Séneca».** SICUE-Séneca es un programa de movilidad español
       real, y el choque de marca se produce justo con el público que más distingue esas
       siglas. Decisión de negocio, no técnica.
10. [ ] **Mantener las fechas.** Las páginas con normativa llevan «Contenido revisado el
        7 de agosto de 2026». Si se tocan, actualizar la fecha; si pasan doce meses sin
        tocarlas, revisarlas. Un dato con fecha no caduca, se actualiza.
