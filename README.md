# Retuerto y Asociados — Correduría de Seguros

Sitio web bilingüe, generado con Jekyll por GitHub Pages, de Retuerto y Asociados (227 páginas en español y 227 en inglés): inicio, seguros para particulares, comercios y empresas, blog, diccionario, teléfonos de asistencia y páginas legales.

- `*.html` — versión en español (raíz del sitio).
- `en/*.html` — versión en inglés (las páginas nuevas tienen slug en inglés).
- `blog/` — el blog y una carpeta por categoría, cada una con su `index.html`:
  `blog/boletines/`, `blog/archivo/` (con `covid/` y `volcan/`), `blog/publicaciones/` y
  `blog/guias/` (con `ciberseguridad/`, `ocupacion-ilegal/`, `vivir-de-alquiler/`,
  `enfermedades-graves/` y `vehiculos-industriales-y-agricolas/`). En inglés: `en/blog/…`
  (`newsletters/`, `archive/`, `publications/`, `guides/`…).
- Cada artículo vive dentro de la carpeta de su categoría, p. ej.
  `blog/guias/vivir-de-alquiler/fianza-y-desperfectos-al-dejar-un-piso-de-alquiler/`
  o `blog/boletines/cuarentena-y-filomena/` (en inglés, `en/blog/guides/renting/…`).
- Las antiguas direcciones (`blog.html`, `categoria-*.html`, `articulo-*.html`) redirigen a las nuevas.
- `assets/` — estilos, script y logotipos compartidos. `site.js` adapta sus textos al idioma de la página (`<html lang>`).
- Cada página enlaza a su equivalente con el selector ES · EN de la barra superior y con `hreflang`.
- Publicado con GitHub Pages (Deploy from a branch) en https://retuertoyasociados.com/ y https://retuertoyasociados.com/en/ (dominio propio: archivo `CNAME`)

## Formulario de contacto (CRM)

- Las 140 páginas con formulario (70 en español y 70 en inglés) usan el mismo *partial*:
  `<div class="crm-form" data-formulario-crm></div>` más `assets/formulario-crm.js`.
- El script inserta el formulario del CRM según el idioma de la página (`<html lang>`) y fija
  el alto del marco para que no aparezca barra de desplazamiento. Las URL de los formularios y
  la tabla de altos están al principio de `assets/formulario-crm.js`.
- Si el formulario del CRM publica su alto con `postMessage({height})`, se usa ese valor exacto.

## Direcciones de la web anterior

- `404.html` reconoce las direcciones de la web anterior (Joomla: `/blog-retuertoseguros/…`,
  `/tienda-seguros-online-tenerife/…`, `/asistencia/diccionario-de-seguros/…`, etc.) y lleva a su
  equivalente en la web nueva; si no hay equivalente, muestra una página de error con enlaces.
- Las direcciones antiguas indexadas que se localizaron tienen además su propia redirección
  (carpetas `blog-retuertoseguros/`, `tienda-seguros-online-tenerife/`, `seguros-para-…-tenerife/`…).

## Blog: fechas y publicación programada

- Cada artículo lleva su fecha de publicación real en el campo `fecha` (`AAAA-MM-DD`, o `AAAA-MM` / `AAAA` cuando
  solo se conoce el mes o el año: boletines antiguos fechados por su título o, si no lo tienen, por el número de
  documento de Scribd; notas de la COVID y del volcán por su texto). Se muestra bajo el título
  («Publicado el… · Retuerto y Asociados»), en las tarjetas y en los listados de boletines.
- Si un artículo se revisa y se pone al día de verdad, añade `revisado: "AAAA-MM-DD"`: se muestra
  «Actualizado el…» y pasa a `dateModified` en los datos estructurados.
- **Actualidad** (`_actualidad/`, colección de Jekyll): un archivo por artículo e idioma, con `date` (día de
  publicación), `permalink`, `imagen`, `imagen_alt`, `categoria` y `titulo`. Jekyll no publica los de fecha
  futura (`future: false`); la tarea diaria `.github/workflows/publicar-articulos.yml` reconstruye la web el
  día que toca. El blog, la página de Actualidad, «Lo último en nuestro Blog» de la portada, el sitemap,
  `llms.txt` y los feeds RSS (`/feed.xml`, `/en/feed.xml`) se actualizan solos.
- Datos estructurados: `BlogPosting` en cada artículo (autor y editor: Retuerto y Asociados) y `Blog` en la
  portada del blog.

## Estructura con Jekyll (partials)

GitHub Pages monta la web con Jekyll al publicar; el visitante recibe HTML estático.

- `_includes/cabecera-es.html` / `cabecera-en.html`: `<head>` (`cabeza.html`, común a los dos idiomas)
  + barra superior y menú (`barra-es.html` / `barra-en.html`).
- `_includes/pie-es.html` / `pie-en.html`: pie y botones flotantes (`pie-cuerpo-es.html` /
  `pie-cuerpo-en.html`) + scripts (`scripts.html`).
- `_includes/cabeza.html` incluye la etiqueta canonical, Open Graph / Twitter Card (imagen para
  compartir: `assets/compartir.png`, 1200×630) y `datos-estructurados.html` (JSON-LD de la
  correduría, migas de pan sacadas del `<div class="crumbs">` de cada página y artículo en el blog).
- `404.html` y `error.html` llevan `bilingue: true`: un solo archivo para los dos idiomas que, en las
  direcciones bajo `en/`, cambia textos, título, cabecera y pie a inglés (`idioma-error.html`,
  `pie-bilingue.html`).
- `_includes/head-comun.html`: lo que va en el `<head>` de todas las páginas (Google Tag Manager
  y el script del banner de cookies). `_includes/body-comun.html`: justo después de `<body>`.
- `_includes/variables.html`: calcula las rutas relativas según la profundidad de cada página.
- `_layouts/pagina.html`: une cabecera + contenido + pie. `_layouts/redireccion.html`: redirecciones.
- Cada página tiene solo su `<main>` y un front matter:
  - `lang`: `es` o `en`; `title` y `description`: título y descripción;
  - `alt`: su versión en el otro idioma (ruta desde la raíz, p. ej. `en/tenant-insurance.html`);
  - `activo`: elemento del menú marcado (opcional); `formulario: true` si lleva el formulario del CRM;
  - `pie_asegurado` / `pie_rc: false` si el pie no debe repetir esos enlaces al glosario;
  - `actualizado`: fecha del último cambio de contenido (AAAA-MM-DD). Va al `<lastmod>` del sitemap y
    a la fecha de modificación de los artículos: **actualízala al cambiar el texto de una página**.
- `sitemap.xml` y `robots.txt` se generan solos con todas las páginas.
- Imágenes: `assets/img/`, en WebP y en varios anchos (`srcset`), sacadas del banco de Magnific (sin IA).
  Cabecera de la portada (`portada-*`, con versión vertical `portada-movil-*`), tarjetas de categoría
  (`<categoría>-400/800`, 16:10) y cabeceras de categoría (`<categoría>-cab-768/1280/1920`, 2,4:1).
  Fichas: `seguro-<producto>-*` (una foto por seguro, compartida por sus versiones y por ES/EN).
  Blog: `blog-g-*` (guías), `blog-p-*` (publicaciones) y `blog-s-*` (secciones: blog, boletines, COVID, volcán).
  Cada foto tiene tarjeta (`-400/800`, 16:10) y cabecera (`-cab-768/1280/1920`, 2,4:1, con `object-position`
  centrado en el motivo); toda tarjeta `.card.prod` que enlaza a una ficha o artículo con foto la muestra.
- Dominio: al pasar a `retuertoyasociados.com`, cambiar `url` y `baseurl` en `_config.yml`.
- Para probar en local: `bundle exec jekyll serve` con la gema `github-pages`.

## Medición (Tag Manager y Analytics)

- Tag Manager propio de esta web: `GTM-N9LDQ8J`, definido en `_config.yml` (`gtm`). Dentro lleva su Analytics
  (`G-DTBGJWMLQX`) y los eventos `enviar_whatsapp`, `pedir_presupuesto`, `llamar` y `enviar_correo`.
- Tag Manager solo se carga cuando se aceptan las cookies: si se rechazan, no sale ningún dato hacia Google.
- `verificacion_google` y `verificacion_bing` (en `_config.yml`) no se borran: quitarlos anula la verificación en los buscadores.
- `assets/medicion.js` (igual en todas las webs) muestra el aviso de cookies, con Consent Mode v2 denegado por defecto, y envía
  estos eventos a `dataLayer`: `clic_whatsapp`, `clic_telefono`, `clic_correo`, `clic_ecliente` y `formulario_enviado`
  (y `solicitud_cita` donde hay citas), con los parámetros `web`, `idioma`, `pagina`, `ubicacion` y `pagina_origen`.
- Página de gracias (`gracias.html`, sin indexar): el envío solo se cuenta al llegar desde un formulario. El CRM debe redirigir
  a `https://retuertoyasociados.com/formulario-enviado.html`, que avisa a la web donde está el formulario.
