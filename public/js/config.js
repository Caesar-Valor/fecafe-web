/* Fec@fe: todo lo que se ajusta de la carta (y el horario de nosotros.html), en un solo lugar. */
window.FECAFE_CONFIG = {
  /* Nota fija al pie de la carta (por confirmar con Fecafe). */
  notaPrecios: 'ITBIS no incluido.',

  /* Productos sin precio (p: null): 'texto' muestra textoSinPrecio; 'ocultar' no muestra nada.
     En los dos casos no se pueden agregar al pedido. */
  sinPrecio: 'texto',
  textoSinPrecio: 'Precio por confirmar',

  /* Pedido por WhatsApp en la web normal. */
  pedido: true,
  /* El QR de las mesas abre la carta con ?mesa, con o sin número (?mesa o ?mesa=4).
     false = en la mesa solo se ve la carta y el pedido se le hace al mesero. */
  pedidoEnMesa: false,
  textoMesa: '',
  /* En la mesa, sin pedido: true deja armar «Mi lista» para mostrársela al mesero (no se envía a ningún lado).
     false = en la mesa solo se ve la carta. */
  listaEnMesa: true,

  /* Búsquedas rápidas que aparecen al tocar el buscador. */
  sugerencias: ['Latte', 'Frappé', 'Wrap', 'Galletas', 'Smoothie', 'Keto'],

  /* Número que recibe los pedidos (código de país + número, sin + ni guiones). */
  whatsapp: '18092423614',

  /* Dirección de la carta publicada desde el panel de precios (…/v1/carta/fecafe).
     Vacío = se usa js/menu-data.js. Si la API falla: la última carta buena guardada en el teléfono y, si no hay, js/menu-data.js. */
  api: 'https://carta-publica.noir-worker.workers.dev/v1/carta/fecafe',

  /* 0 = domingo. [apertura, cierre] en formato 24 h. Lo usan la carta (abierto/cerrado) y nosotros.html (horario). */
  horario: [null, [9, 16], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21]]
};
