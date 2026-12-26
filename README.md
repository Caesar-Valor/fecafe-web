# Fec@fe · sitio web

Sitio de **Fec@fe**, panadería artesanal y café en La Vega, República Dominicana (Est. 2007).
La página principal es **la carta**: es lo que abre el QR de las mesas. La historia y cómo llegar están en `nosotros.html`.
Está hecho en HTML, CSS y JavaScript puros: no lleva frameworks ni hay que compilar nada. Se publica como sitio estático en Cloudflare Pages.

## Estructura

Solo se publica lo que está dentro de `public/`. Lo demás es interno.

```
public/                      Lo que se publica (todas las rutas son relativas a esta carpeta)
  index.html                 La carta: buscador, categorías, productos y pedido por WhatsApp
  nosotros.html              Nuestra casa, el croissant, Del horno y Ven a vernos (horario, mapa, teléfono)
  css/menu.css               Estilos de la carta, tokens de color (:root) y modo oscuro automático
  css/nosotros.css           Estilos que solo usa nosotros.html (se carga después de menu.css)
  js/config.js               Todo lo que se ajusta: nota de precios, WhatsApp, modo mesa, horario, API
  js/menu-data.js            Datos de la carta: categorías, productos, precios, extras y adicionales
  js/menu.js                 La carta: abierto/cerrado y horario, categorías, buscador, ficha del producto, pedido o lista
  js/nosotros.js             nosotros.html: horario, WhatsApp, aparición al bajar y parallax
  img/*.webp                 Fotos que usa la web: las menu-*.webp vienen del menú en PDF de Fecafe;
                             fecafe.webp es la imagen para compartir el enlace
video-tv/                    Video del menú para la TV del local (no se publica)
  pantallas.js               Textos de cada pantalla; los precios salen de public/js/menu-data.js
  pantalla.css, generar.cjs  Diseño y generador (node video-tv/generar.cjs → fecafe-menu-tv.mp4)
  fotos/                     Fotos de cada pantalla, sacadas del video anterior
docs/                        Interno, no se publica
  precios-fecafe.csv         Precios de la caja de Fecafe (5 dic 2026), de donde sale public/js/menu-data.js
  precios-anteriores.js      Precios del demo antes del 5 dic 2026
  cambios-de-precio.md       Productos del demo cuyo precio cambió (para corregir los videos)
originales/                  Fotos originales en PNG y la versión vieja de un solo archivo.
                             Está en .gitignore: no se sube al repositorio.
README.md
.gitignore
```

## Cómo verlo en local

Dentro de `public/`, ejecuta:

```
cd public
python -m http.server 8000
```

- **En la computadora:** abre `http://localhost:8000`.
- **En el celular, dentro de la misma red wifi:** abre `http://IP-DE-TU-PC:8000`. La IP la ves con `ipconfig` en Windows; es la "Dirección IPv4", por ejemplo `192.168.1.25`. Si Windows pregunta por el firewall, permite el acceso en redes privadas.
- **Modo mesa:** agrega `?mesa` a la dirección (por ejemplo `http://localhost:8000/?mesa`). Es lo que abre el QR de las mesas: un solo QR para todas.

## Cómo se ve y cómo se usa la carta

- **Diseño:** inspirado en el menú en PDF de Fecafe («Fecafe / MENÚ» grande, títulos finos en mayúsculas con raya, nombres en mayúsculas espaciadas, una foto por sección; en la computadora la foto queda fija a la derecha) y con la paleta de su Instagram.
- **Letras:** Playfair Display (logo, «MENÚ», títulos de sección y de la ficha, subtítulos en cursiva) y Karla (nombres, precios y texto), la combinación clásica de carta de café. Se cargan de Google Fonts.
- **Movimiento:** cada foto se abre como un telón al llegar a ella y se asienta al terminar de cargar; la raya del título se dibuja; en el teléfono, las fotos tienen un parallax suave. Solo se anima transform, opacity y clip-path, y con «reducir movimiento» en el teléfono no se mueve nada.

- **Ficha del producto:** tocar cualquier producto abre su ficha (descripción, opciones, extras y cantidad). El botón dice el total: «Agregar 2 · RD$ 540».
- **Cantidades en la fila:** el + agrega al momento; después la fila muestra − 1 + para cambiar la cantidad sin abrir nada. Los productos con opciones muestran cuántos llevas.
- **Deshacer:** al agregar o vaciar sale un aviso con «Deshacer», en lugar de pedir confirmación.
- **Buscador:** al tocarlo ofrece búsquedas rápidas, resalta lo encontrado, busca también en las descripciones y tiene botón para borrar.
- **Horario:** tocar «Abierto / Cerrado» muestra el horario de la semana.
- **En la web normal:** el pedido se envía por WhatsApp y termina con «¡Gracias!».
- **En la mesa (`?mesa`):** «Mi lista» para mostrársela al mesero; no se envía a ningún lado.

## Cambios frecuentes

| Qué | Dónde |
| --- | --- |
| Precios, «agotado» y ocultar o mostrar | El panel de precios, cuando `api` está puesta en `public/js/config.js`. Mientras esté vacía, `public/js/menu-data.js` |
| Productos nuevos, nombres, descripciones, extras y adicionales | `public/js/menu-data.js` |
| Ocultar un producto sin borrarlo (sin el panel) | `public/js/menu-data.js`: `activo: false` en ese producto |
| Marcar un producto agotado (sin el panel) | `public/js/menu-data.js`: `agotado: true` en ese producto |
| Nota de precios al pie de la carta | `public/js/config.js`, `notaPrecios` |
| Productos sin precio («Precio por confirmar» u ocultar el precio) | `public/js/config.js`, `sinPrecio` y `textoSinPrecio` |
| Número de WhatsApp de pedidos | `public/js/config.js`, `whatsapp` |
| Pedido desde la mesa (sí o no) | `public/js/config.js`, `pedidoEnMesa` |
| «Mi lista» en la mesa para mostrársela al mesero (sí o no) | `public/js/config.js`, `listaEnMesa` |
| Búsquedas rápidas del buscador | `public/js/config.js`, `sugerencias` |
| Foto de una categoría | `public/js/menu-data.js`: `foto` en esa categoría (`src`, `alt` y `pos`, el encuadre) |
| Horario | `public/js/config.js`, `horario` (0 = domingo, horas en formato 24 h) |
| Colores (sacados del Instagram de Fecafe; `--accion` es el color de los botones) | `public/css/menu.css`, bloque `:root` (modo claro y oscuro) |

### Los datos de la carta

- Cada producto tiene un `id` fijo (no se cambia: lo usa el pedido guardado), su nombre en la carta (`n`) y su nombre en la caja (`caja`), para poder comparar con el sistema de caja.
- `p: null` = sin precio: se muestra según `sinPrecio` y no se puede agregar al pedido.
- `bases` son opciones excluyentes con su propio precio (los smoothies con agua o con leche).
- `extras: 'cafe'` apunta a la lista `extras.cafe` (leches, syrup, espresso adicional, crema batida): se suman al precio.
- `grupo` pone un subtítulo dentro de la categoría («Personales», «Enteros (por encargo)»).
- `adicionales` son los demás adicionales de la caja: todavía no se muestran.
- `agotado: true` = se ve con la etiqueta «Agotado» y no se puede agregar; si estaba en un pedido guardado, se quita.

### De dónde salen los datos

La carta busca los datos en este orden:

1. **El panel de precios**: la dirección que esté en `api` (`public/js/config.js`). Devuelve la misma forma que `window.FECAFE_MENU`, sin lo oculto.
2. **La última carta buena**, guardada en el teléfono (`localStorage`, `fecafe-carta-v1`). Así, si el panel falla, no reaparecen precios viejos.
3. **`public/js/menu-data.js`**, el respaldo.

Con `api` vacía se usa directamente `public/js/menu-data.js`. Para ponerlo al día con lo publicado en el panel (antes de generar el video de la TV, por ejemplo), en el proyecto `panel-catalogo`: `npm run exportar -- fecafe --carta <carpeta de este repositorio>`.

## Publicación en Cloudflare Pages

1. En Cloudflare, *Workers & Pages → Create → Pages → Connect to Git* y elige este repositorio (funciona también con el repositorio privado).
2. Configuración de compilación:
   - **Framework preset:** None
   - **Build command:** vacío (sin comando de build)
   - **Build output directory:** `public`
3. Cada `git push` a `main` publica el sitio. Solo se publica `public/`: `docs/` y `README.md` no quedan en línea.

### Después de publicar: la vista previa en WhatsApp

Para que el enlace se vea con foto al compartirlo, WhatsApp necesita la dirección **completa** de la imagen.
En `public/index.html`, cambia:

```html
<meta property="og:image" content="img/fecafe.webp">
```

por la dirección real, por ejemplo:

```html
<meta property="og:image" content="https://fecafe.com.do/img/fecafe.webp">
```

Agrega también `<meta property="og:url" content="https://fecafe.com.do/">` y vuelve a publicar.
Si la vista previa no aparece, es probable que WhatsApp tenga guardada la versión anterior del enlace. Prueba agregando `?v=2` al final para que la lea de nuevo.

### Dominio propio

Cloudflare Pages permite conectar un dominio propio, como `fecafe.com.do` o `fecafe.do`. Solo se paga el dominio; el alojamiento sigue siendo gratis.

## Video del menú para la TV

`video-tv/fecafe-menu-tv.mp4` (1920×1080, 90 s, sin audio): siete pantallas con el texto a la izquierda y la foto a la derecha, con las letras de la web (Playfair Display y Karla) en tamaño para leer a unos 3 m (precios 58 px, nombres 42, descripciones 30). Entre pantallas, el texto se apaga hacia el crema y la foto pasa a la siguiente con un fundido; mientras se ve, la foto se acerca despacio. Al final vuelve a la primera pantalla, así la TV lo repite sin salto. Los precios se toman de `public/js/menu-data.js`, así que después de cambiar precios basta con volver a generarlo (`--prueba` hace uno corto de 3 pantallas):

```
PLAYWRIGHT=<carpeta>/node_modules/@playwright/test FFMPEG=<ruta a ffmpeg> node video-tv/generar.cjs
```

Hace falta internet al generarlo (las letras vienen de Google Fonts). Si una pantalla no cabe, el generador avisa: hay que pasar productos a otra pantalla en `video-tv/pantallas.js`.

