# Fec@fe · sitio web

Demo del sitio de **Fec@fe**, panadería artesanal y café en La Vega, República Dominicana (Est. 2007).
Está hecho en HTML, CSS y JavaScript puros: no lleva frameworks ni hay que compilar nada.

## Estructura

```
index.html          Página completa
css/styles.css      Estilos (colores en :root, modo oscuro automático)
js/menu-data.js     Datos del menú: productos, precios, bases y extras
js/app.js           Menú, pedido, WhatsApp, horario y animaciones
img/*.webp          Fotos optimizadas que usa la web
img/*.png           Fotos originales (la web no las usa)
```

## Cómo abrirlo

- **En la computadora:** doble clic en `index.html`. Se abre en el navegador y todo funciona, incluido el pedido por WhatsApp.
- **En el celular, dentro de la misma red wifi:** en esta carpeta, ejecuta
  ```
  python -m http.server 8000
  ```
  Luego abre en el celular `http://IP-DE-TU-PC:8000`. La IP la ves con `ipconfig` en Windows; es la "Dirección IPv4", por ejemplo `192.168.1.25`.
  Si Windows pregunta por el firewall, permite el acceso en redes privadas.
- **La forma más fácil de probarlo en el celular:** publícalo en Netlify (ver abajo) y abre el enlace.

## Cambios frecuentes

| Qué | Dónde |
| --- | --- |
| Número de WhatsApp de pedidos | `js/app.js`, constante `WHATSAPP` al inicio |
| Precios, productos y extras | `js/menu-data.js` |
| Horario | `js/app.js`, constante `HORARIO` (0 = domingo, horas en formato 24 h) |
| Colores | `css/styles.css`, bloque `:root` |

## Publicarlo gratis

### Opción A: Netlify Drop (2 minutos, sin cuenta de GitHub)

1. Entra a <https://app.netlify.com/drop>.
2. Arrastra **la carpeta completa** del proyecto a la página.
3. Te da un enlace del tipo `https://nombre-al-azar.netlify.app`. Para cambiarle el nombre, crea una cuenta gratis y ve a *Site configuration → Change site name* (por ejemplo `fecafe.netlify.app`).

### Opción B: GitHub Pages

1. Crea una cuenta en <https://github.com> y un repositorio nuevo, por ejemplo `fecafe`.
2. En el repositorio, pulsa *Add file → Upload files* y arrastra `index.html`, `README.md` y las carpetas `css`, `js` e `img`. Pulsa *Commit changes*.
3. Ve a *Settings → Pages*. En *Source* elige *Deploy from a branch*, rama `main` y carpeta `/ (root)`. Guarda.
4. Espera uno o dos minutos. El sitio queda en `https://TU-USUARIO.github.io/fecafe/`.

### Después de publicar: la vista previa en WhatsApp

Para que el enlace se vea con foto al compartirlo, WhatsApp necesita la dirección **completa** de la imagen.
En `index.html`, cambia:

```html
<meta property="og:image" content="img/fecafe.webp">
```

por la dirección real, por ejemplo:

```html
<meta property="og:image" content="https://fecafe.netlify.app/img/fecafe.webp">
```

Agrega también `<meta property="og:url" content="https://fecafe.netlify.app/">` y vuelve a subir los archivos.
Si la vista previa no aparece, es probable que WhatsApp tenga guardada la versión anterior del enlace. Prueba agregando `?v=2` al final para que la lea de nuevo.

### Dominio propio (opcional)

Tanto Netlify como GitHub Pages permiten conectar un dominio propio, como `fecafe.com.do` o `fecafe.do`. Solo se paga el dominio; el alojamiento sigue siendo gratis.
