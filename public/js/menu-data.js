/* Fec@fe: datos del menú. ÚNICA fuente de datos de la carta (más adelante, respaldo de GET /api/menu).
   Generado desde docs/precios-fecafe.csv del repo, fuera de public/ (caja de Fecafe, 5 dic 2026). Precios en RD$, ITBIS no incluido.

   Cada producto:
     id         fijo (no cambiarlo: lo usa el pedido guardado)
     n          nombre en la carta
     caja       nombre en el sistema de caja (para comparar)
     p          precio; null = sin precio (no se puede agregar al pedido)
     bases      opciones excluyentes con su propio precio (agua o leche)
     extras     clave de una lista de "extras" (se suman al precio)
     d          descripción (solo las que ya estaban en el demo)
     temporada  true si depende de la fruta de temporada
     bandera    'us' o 'do': banderita junto al nombre (English muffin americano y dominicano)
     grupo      subtítulo dentro de la categoría (Personales, Enteros por encargo)
     activo     false = no se muestra (pendiente de confirmar con Fecafe)
   Cada categoría puede tener "nota" y "foto" (src, alt y pos = encuadre de la foto).
   "adicionales": los demás adicionales de la caja; todavía no se muestran. */
window.FECAFE_MENU = {
  actualizado: '2026-12-05',

  extras: {
    cafe: [
      { id: 'extra-leche-deslactosada', n: 'Leche deslactosada', p: 45, caja: 'Leche deslactosada' },
      { id: 'extra-leche-de-almendra', n: 'Leche de almendra', p: 50, caja: 'Leche de almendra' },
      { id: 'extra-leche-de-avena', n: 'Leche de avena', p: 50, caja: 'Leche de avena' },
      { id: 'extra-leche-de-coco', n: 'Leche de coco', p: 50, caja: 'Leche de coco' },
      { id: 'extra-leche-de-soja', n: 'Leche de soja', p: 50, caja: 'Leche de soja' },
      { id: 'extra-leche-light', n: 'Leche light', p: 25, caja: 'Leche light' },
      { id: 'extra-syrup', n: 'Syrup', p: 55, caja: 'Syrup' },
      { id: 'extra-espresso-adicional', n: 'Espresso adicional', p: 25, caja: 'Espresso adicional' },
      { id: 'extra-crema-batida', n: 'Crema batida', p: 30, caja: 'Crema batida' }
    ]
  },

  adicionales: [
    { id: 'adicional-aderezo-de-fajitas', n: 'Aderezo de fajitas', p: 25, caja: 'Aderezo de fajitas' },
    { id: 'adicional-menta-adicional', n: 'Menta adicional', p: 25, caja: 'Menta adicional' },
    { id: 'adicional-pan-focaccia', n: 'Pan focaccia', p: 30, caja: 'Pan focaccia' },
    { id: 'adicional-pan-integral', n: 'Pan integral', p: 30, caja: 'Pan integral' },
    { id: 'adicional-queso-mozzarella-o-danes', n: 'Queso mozzarella o danés', p: 30, caja: 'Queso mozzarella o danés' },
    { id: 'adicional-pesto-adicional', n: 'Pesto adicional', p: 45, caja: 'Pesto adicional' },
    { id: 'adicional-postre-mascota', n: 'Postre mascota', p: 45, caja: 'Postre mascota' },
    { id: 'adicional-huevo', n: 'Huevo', p: 50, caja: 'Huevo' },
    { id: 'adicional-salami-genoa', n: 'Salami genoa', p: 55, caja: 'Salami genoa' },
    { id: 'adicional-shot-de-limon', n: 'Shot de limón', p: 60, caja: 'Shot de limón' },
    { id: 'adicional-helado', n: 'Helado', p: 75, caja: 'Helado' },
    { id: 'adicional-leche-proteina-plus', n: 'Leche proteína plus', p: 75, caja: 'Leche proteína plus', activo: false },
    { id: 'adicional-bacon-tocineta', n: 'Bacon (tocineta)', p: 95, caja: 'Bacon (tocineta)' },
    { id: 'adicional-carne-de-hamburguesa', n: 'Carne de hamburguesa', p: 100, caja: 'Carne de hamburguesa' },
    { id: 'adicional-pollo-para-wrap', n: 'Pollo para wrap', p: 100, caja: 'Pollo para wrap' },
    { id: 'adicional-baileys-adicional', n: 'Baileys adicional', p: 120, caja: 'Baileys adicional' },
    { id: 'adicional-queso-de-cabra', n: 'Queso de cabra', p: 125, caja: 'Queso de cabra' },
    { id: 'adicional-pollo-en-pasta', n: 'Pollo en pasta', p: 130, caja: 'Pollo en pasta' },
    { id: 'adicional-pollo-para-ensalada', n: 'Pollo para ensalada', p: 130, caja: 'Pollo para ensalada' }
  ],

  categorias: [
    {
      id: 'bebidas-calientes',
      nombre: 'Bebidas calientes',
      foto: { src: 'img/menu-latte.webp', alt: 'Latte con arte de hojas en una taza blanca sobre piedra', pos: '50% 45%' },
      items: [
        { id: 'espresso', n: 'Espresso', p: 125, caja: 'Espresso', extras: 'cafe' },
        { id: 'americano', n: 'Americano', p: 125, caja: 'Americano', extras: 'cafe' },
        { id: 'te-artesanal-de-la-casa', n: 'Té artesanal de la casa', p: 125, caja: 'Té artesanal de la casa' },
        { id: 'te-infusion', n: 'Té infusión', p: 125, caja: 'Té infusión' },
        { id: 'macchiato', n: 'Macchiato', p: 130, caja: 'Macchiato', extras: 'cafe' },
        { id: 'espresso-doble', n: 'Espresso doble', p: 135, caja: 'Espresso doble', extras: 'cafe' },
        { id: 'cafe-ole', n: 'Café olé', p: 140, caja: 'Café olé', extras: 'cafe' },
        { id: 'cortadito', n: 'Cortadito', p: 140, caja: 'Cortadito', extras: 'cafe' },
        { id: 'bombon-cafe', n: 'Bombón café', p: 145, caja: 'Bombón café', extras: 'cafe' },
        { id: 'gaviao-navidad', n: 'Gaviao Navidad', p: 150, caja: 'Gaviao Navidad', extras: 'cafe' },
        { id: 'cappuccino', n: 'Cappuccino', p: 170, caja: 'Capuccino', extras: 'cafe' },
        { id: 'cappuccino-americano', n: 'Cappuccino americano', p: 190, caja: 'Capuccino americano', extras: 'cafe' },
        { id: 'latte', n: 'Latte', p: 195, caja: 'Latte', extras: 'cafe' },
        { id: 'chocolate-abuelita', n: 'Chocolate Abuelita', p: 200, caja: 'Chocolate Abuelita', extras: 'cafe' },
        { id: 'chai-tea-latte', n: 'Chai tea latte', p: 220, caja: 'Chai tea latte', extras: 'cafe' },
        { id: 'mochaccino', n: 'Mochaccino', p: 230, caja: 'Mochaccino', extras: 'cafe' },
        { id: 'mocha-menta', n: 'Mocha menta', p: 250, caja: 'Mocha menta', extras: 'cafe' },
        { id: 'baileys-pumpkin-latte', n: 'Baileys pumpkin latte', p: 260, caja: 'Baileys pumpkin latte', extras: 'cafe' },
        { id: 'napolitano', n: 'Napolitano', p: 260, caja: 'Napolitano', extras: 'cafe' },
        { id: 'pumpkin-spice-latte', n: 'Pumpkin spice latte', p: 260, caja: 'Pumpkin spice latte', extras: 'cafe' },
        { id: 'strawberry-latte', n: 'Strawberry latte', p: 260, caja: 'Strawberry latte', activo: false, extras: 'cafe' },
        { id: 'latte-matcha', n: 'Latte matcha', p: 310, caja: 'Latte matcha', extras: 'cafe' }
      ]
    },
    {
      id: 'cafe-frio',
      nombre: 'Café frío',
      items: [
        { id: 'ice-coffee', n: 'Ice coffee', p: 175, caja: 'Ice coffee', extras: 'cafe' },
        { id: 'ice-coffee-latte', n: 'Ice coffee latte', p: 230, caja: 'Ice coffee latte', extras: 'cafe' },
        { id: 'ice-mocha-coffee', n: 'Ice mocha coffee', p: 255, caja: 'Ice mocha coffee', extras: 'cafe' },
        { id: 'ice-caramel-coffee', n: 'Ice caramel coffee', p: 265, caja: 'Ice caramel coffee', extras: 'cafe' },
        { id: 'ice-matcha-latte', n: 'Ice matcha latte', p: 300, caja: 'Ice matcha latte', extras: 'cafe' },
        { id: 'ice-caramel-pumpkin-latte', n: 'Ice caramel pumpkin latte', p: 300, caja: 'Ice caramel pumpkin latte', extras: 'cafe' },
        { id: 'strawberry-matcha-ice-latte', n: 'Strawberry matcha ice latte', p: 325, caja: 'Strawberry matcha ice latte', extras: 'cafe' },
        { id: 'keto-ice-coffee-latte', n: 'Keto ice coffee latte', p: 375, caja: 'Keto ice coffee latte', extras: 'cafe' }
      ]
    },
    {
      id: 'frappes',
      nombre: 'Frappés',
      foto: { src: 'img/menu-frappe.webp', alt: 'Frappé con crema batida, caramelo y chocolate en un vaso alto', pos: '50% 30%' },
      items: [
        { id: 'frapuccino', n: 'Frapuccino', p: 285, caja: 'Frapuccino' },
        { id: 'frappe-caramel', n: 'Frappé caramel', p: 300, caja: 'Frappé caramel' },
        { id: 'frappe-milky-way', n: 'Frappé Milky Way', p: 300, caja: 'Frappé Milky Way' },
        { id: 'frappe-caramel-canela', n: 'Frappé caramel canela', p: 325, caja: 'Frappé caramel canela' },
        { id: 'frappe-mocha', n: 'Frappé mocha', p: 325, caja: 'Frappé mocha' },
        { id: 'frappe-brownie', n: 'Frappé brownie', p: 350, caja: 'Frappé brownie' },
        { id: 'frappe-mym', n: 'Frappé M&M', p: 350, caja: 'Frappé M&M' },
        { id: 'frappe-oreo', n: 'Frappé Oreo', p: 350, caja: 'Frappé Oreo' },
        { id: 'frappe-snickers', n: 'Frappé Snickers', p: 350, caja: 'Frappé Snickers' },
        { id: 'frappe-twix', n: 'Frappé Twix', p: 350, caja: 'Frappé Twix' },
        { id: 'frappe-mocha-menta', n: 'Frappé mocha menta', p: 395, caja: 'Frappé mocha menta' },
        { id: 'frappe-baileys', n: 'Frappé Baileys', p: 425, caja: 'Frappé Baileys' }
      ]
    },
    {
      id: 'smoothies',
      nombre: 'Smoothies',
      foto: { src: 'img/menu-smoothie.webp', alt: 'Smoothie de fresa en un vaso con sorbete', pos: '50% 45%' },
      items: [
        { id: 'smoothie-lechoza', n: 'Lechoza', caja: 'Lechoza', bases: [{ n: 'Base de agua', p: 220, caja: 'Lechoza' }, { n: 'Base de leche', p: 285, caja: 'Lechoza (leche)' }] },
        { id: 'smoothie-pina', n: 'Piña', p: 220, caja: 'Piña' },
        { id: 'smoothie-jugo-de-naranja', n: 'Jugo de naranja', p: 230, caja: 'Jugo de naranja' },
        { id: 'smoothie-mango', n: 'Mango', caja: 'Mango', bases: [{ n: 'Base de agua', p: 230, caja: 'Mango' }, { n: 'Base de leche', p: 285, caja: 'Mango (leche)' }], temporada: true },
        { id: 'smoothie-pina-menta', n: 'Piña menta', p: 230, caja: 'Piña menta' },
        { id: 'smoothie-fresa', n: 'Fresa', caja: 'Fresa', bases: [{ n: 'Base de agua', p: 245, caja: 'Fresa (agua)' }, { n: 'Base de leche', p: 285, caja: 'Fresa (leche)' }] },
        { id: 'smoothie-pepino-pina-y-limon', n: 'Pepino, piña y limón', p: 245, caja: 'Pepino, piña y limón' },
        { id: 'smoothie-tropical', n: 'Tropical', caja: 'Tropical', bases: [{ n: 'Base de agua', p: 255, caja: 'Tropical' }, { n: 'Base de leche', p: 285, caja: 'Tropical (leche)' }] },
        { id: 'smoothie-chinola', n: 'Chinola', p: 265, caja: 'Chinola', temporada: true },
        { id: 'smoothie-fresa-banana', n: 'Fresa banana', p: 265, caja: 'Fresa banana' },
        { id: 'smoothie-fresa-limon-o-chinola', n: 'Fresa limón o chinola', p: 265, caja: 'Fresa limón o chinola' },
        { id: 'smoothie-limonada', n: 'Limonada', p: 265, caja: 'Limonada' },
        { id: 'smoothie-2-frutas-de-temporada', n: 'Smoothie 2 frutas de temporada', p: 265, caja: 'Smoothie 2 frutas de temporada' },
        { id: 'smoothie-limon-menta', n: 'Limón menta', p: 275, caja: 'Limón menta' },
        { id: 'smoothie-mangola', n: 'Mangola', p: 275, caja: 'Mangola', temporada: true },
        { id: 'smoothie-morisonando', n: 'Morisoñando', p: 295, caja: 'Morisoñando' }
      ]
    },
    {
      id: 'otras-bebidas',
      nombre: 'Otras bebidas',
      items: [
        { id: 'botella-de-agua', n: 'Botella de agua', p: 60, caja: 'Botella de agua' },
        { id: 'agua-tonica', n: 'Agua tónica', p: 85, caja: 'Agua tónica' },
        { id: 'refresco', n: 'Refresco', p: 85, caja: 'Refresco' },
        { id: 'soda-amarga', n: 'Soda amarga', p: 85, caja: 'Soda amarga' },
        { id: 'te-hatsu-400-ml', n: 'Té Hatsu 400 ml', p: 150, caja: 'Té Hatsu 400 ml' },
        { id: 'jugo-sin-azucar', n: 'Jugo sin azúcar', p: 160, caja: 'Jugo sin azúcar' },
        { id: 'ice-ice', n: 'Ice Ice', p: 165, caja: 'Ice Ice' },
        { id: 'soda-italiana', n: 'Soda italiana', p: 190, caja: 'Soda italiana' },
        { id: 'agua-perrier', n: 'Agua Perrier', p: 195, caja: 'Agua Perrier' }
      ]
    },
    {
      id: 'brunch',
      nombre: 'Brunch',
      foto: { src: 'img/menu-muffin.webp', alt: 'English muffin con huevo, queso cheddar y sausage', pos: '60% 50%' },
      items: [
        { id: 'english-muffin-dominicano', n: 'English muffin dominicano', p: 365, caja: 'English muffin dominicano', d: 'English muffin, queso frito, salami artesanal y huevo.', bandera: 'do' },
        { id: 'english-muffin-americano', n: 'English muffin americano', p: 395, caja: 'English muffin americano', d: 'English muffin, sausage de cerdo, queso americano, bacon y huevo.', bandera: 'us' },
        { id: 'sandwich-sweet-sour', n: 'Sandwich sweet sour', p: 450, caja: 'Sandwich sweet sour' },
        { id: 'tostada-francesa', n: 'Tostada francesa', p: 450, caja: 'Tostada francesa', activo: false }
      ]
    },
    {
      id: 'croissant-y-danesas',
      nombre: 'Croissant y danesas',
      foto: { src: 'img/postrefecafe.webp', alt: 'Danesas de hojaldre doradas con fresas y arándanos glaseados', pos: '50% 50%' },
      items: [
        { id: 'monkey-bread', n: 'Monkey bread', p: 100, caja: 'Monkey bread' },
        { id: 'monkey-chocolate-chip-bread', n: 'Monkey / chocolate chip bread', p: 120, caja: 'Monkey / chocolate chip bread' },
        { id: 'croissant-plain-mediano', n: 'Croissant plain mediano', p: 165, caja: 'Croissant plain mediano' },
        { id: 'rol-de-canela-croissant', n: 'Rol de canela croissant', p: 165, caja: 'Rol de canela croissant' },
        { id: 'raisin-swirl-roll', n: 'Raisin swirl roll', p: 175, caja: 'Raisin swirl roll' },
        { id: 'croissant-plain', n: 'Croissant plain', p: 185, caja: 'Croissant plain' },
        { id: 'monkey-bread-dulce-de-leche', n: 'Monkey bread dulce de leche', p: 185, caja: 'Monkey bread dulce de leche' },
        { id: 'rol-canela-nutella', n: 'Rol canela Nutella', p: 190, caja: 'Rol canela Nutella' },
        { id: 'queso-crema', n: 'Queso crema', p: 195, caja: 'Queso crema', activo: false },
        { id: 'chocolatin', n: 'Chocolatín', p: 205, caja: 'Chocolatín' },
        { id: 'monkey-bread-salado', n: 'Monkey bread salado', p: 220, caja: 'Monkey bread salado' },
        { id: 'danesa-con-mermelada', n: 'Danesa con mermelada', p: 225, caja: 'Danesa con mermelada' },
        { id: 'apple-caramel-bread', n: 'Apple caramel bread', p: 245, caja: 'Apple caramel bread' },
        { id: 'sausage-croissant', n: 'Sausage croissant', p: 245, caja: 'Sausage croissant' },
        { id: 'apple-turnover-croissant', n: 'Apple turnover croissant', p: 265, caja: 'Apple turnover croissant' },
        { id: 'croissant-cream-cheese', n: 'Croissant cream cheese', p: 265, caja: 'Croissant cream cheese' },
        { id: 'croissant-guayaba-y-queso-crema', n: 'Croissant guayaba y queso crema', p: 265, caja: 'Croissant guayaba y queso crema' },
        { id: 'croissant-jamon-y-queso', n: 'Croissant jamón y queso', p: 265, caja: 'Croissant jamón y queso' },
        { id: 'danesa-detroit', n: 'Danesa Detroit', p: 280, caja: 'Danesa Detroit' },
        { id: 'danesa-durazno', n: 'Danesa durazno', p: 280, caja: 'Danesa durazno' },
        { id: 'danesa-frutos-del-bosque', n: 'Danesa frutos del bosque', p: 290, caja: 'Danesa frutos del bosque' },
        { id: 'danesa-caprese', n: 'Danesa caprese', p: 295, caja: 'Danesa capressa' },
        { id: 'danesa-mananera', n: 'Danesa mañanera', p: 295, caja: 'Danesa mañanera' },
        { id: 'croissant-almendrado', n: 'Croissant almendrado', p: 300, caja: 'Croissant almendrado' },
        { id: 'danesa-de-huevo', n: 'Danesa de huevo', p: 300, caja: 'Danesa de huevo' },
        { id: 'croissant-nutella-relleno', n: 'Croissant Nutella relleno', p: 350, caja: 'Croissant Nutella relleno' },
        { id: 'cruffin-nutella-dulce-de-leche-relleno', n: 'Cruffin Nutella / dulce de leche relleno', p: 375, caja: 'Cruffin Nutella / dulce de leche relleno' },
        { id: 'croissant-pistacho', n: 'Croissant pistacho', p: 380, caja: 'Croissant pistacho' },
        { id: 'danesa-bechamel', n: 'Danesa bechamel', p: 385, caja: 'Danesa bechamel', activo: false },
        { id: 'croissant-pastrami', n: 'Croissant pastrami', p: 425, caja: 'Croissant pastrami' }
      ]
    },
    {
      id: 'bakery',
      nombre: 'Bakery',
      items: [
        { id: 'pan-integral-unidad', n: 'Pan integral (unidad)', p: 70, caja: 'Pan integral (unidad)' },
        { id: 'palmerita', n: 'Palmerita', p: 95, caja: 'Palmerita' },
        { id: 'brownie-con-dulce-de-leche', n: 'Brownie con dulce de leche', p: 100, caja: 'Brownie con dulce de leche' },
        { id: 'donas-berlines-azucar', n: 'Donas berlines azúcar', p: 100, caja: 'Donas berlines azúcar' },
        { id: 'empanada-cherry', n: 'Empanada cherry', p: 100, caja: 'Empanada cherry' },
        { id: 'donas-old-fashion', n: 'Donas old fashion', p: 105, caja: 'Donas old fashion' },
        { id: 'biscuit-honey', n: 'Biscuit honey', p: 110, caja: 'Biscuit honey' },
        { id: 'canele-plain', n: 'Canelé plain', p: 110, caja: 'Canelé plain' },
        { id: 'brownie-con-cream-cheese', n: 'Brownie con cream cheese', p: 125, caja: 'Brownie con cream cheese' },
        { id: 'dona-glaseada', n: 'Dona glaseada', p: 135, caja: 'Dona glaseada' },
        { id: 'empanadas-harina-de-almendra-queso-crema-y-puerro', n: 'Empanadas harina de almendra, queso crema y puerro', p: 140, caja: 'Empanadas harina de almendra, queso crema y puerro' },
        { id: 'biscuit-bacon-cheese', n: 'Biscuit bacon cheese', p: 150, caja: 'Biscuit bacon cheese' },
        { id: 'blondie', n: 'Blondie', p: 150, caja: 'Blondie' },
        { id: 'roll-de-pizza', n: 'Roll de pizza', p: 165, caja: 'Roll de pizza' },
        { id: 'sticky-buns', n: 'Sticky buns', p: 165, caja: 'Sticky buns' },
        { id: 'brownie-cookie', n: 'Brownie cookie', p: 175, caja: 'Brownie cookie' },
        { id: 'biscuit-mermelada-cream-cheese', n: 'Biscuit mermelada / cream cheese', p: 180, caja: 'Biscuit mermelada / cream cheese' },
        { id: 'donas-chocolate', n: 'Donas chocolate', p: 185, caja: 'Donas chocolate' },
        { id: 'donas-berlines-dulce-de-leche', n: 'Donas berlines dulce de leche', p: 195, caja: 'Donas berlines dulce de leche' },
        { id: 'donas-berlines-nutella', n: 'Donas berlines Nutella', p: 215, caja: 'Donas berlines Nutella' },
        { id: 'brownie-red-velvet', n: 'Brownie red velvet', p: 225, caja: 'Brownie red velvet' },
        { id: 'dona-red-velvet-rellena', n: 'Dona red velvet rellena', p: 225, caja: 'Dona red velvet rellena' },
        { id: 'apple-biscuit-roll', n: 'Apple biscuit roll', p: 255, caja: 'Apple biscuit roll' },
        { id: 'manjar-porcion', n: 'Manjar (porción)', p: 325, caja: 'Manjar (slide)' },
        { id: 'tartaleta-limon', n: 'Tartaleta limón', p: 345, caja: 'Tartaleta limón' },
        { id: 'brioche-de-mantequilla', n: 'Brioche de mantequilla', p: 495, caja: 'Brioche de mantequilla' },
        { id: 'tartaleta-de-crema-pastelera-almendra-y-frutos-del-bosque', n: 'Tartaleta de crema pastelera, almendra y frutos del bosque', p: 525, caja: 'Tartaleta de crema pastelera, almendra y frutos del bosque' },
        { id: 'apple-pie-streusel', n: 'Apple pie streusel', p: 3800, caja: 'Apple pie streusel', activo: false }
      ]
    },
    {
      id: 'sandwiches',
      nombre: 'Sandwiches',
      foto: { src: 'img/menu-sandwich.webp', alt: 'Sandwich cortado por la mitad con pollo, queso, lechuga y tomate', pos: '50% 50%' },
      items: [
        { id: 'pan-mantequilla-tostado', n: 'Pan, mantequilla, tostado', p: 190, caja: 'Pan, mantequilla, tostado' },
        { id: 'huevo-en-focaccia', n: 'Huevo en focaccia', p: 245, caja: 'Huevo en focaccia' },
        { id: 'tostada', n: 'Tostada', p: 320, caja: 'Tostada' },
        { id: 'queso-huevo-y-tomate-en-focaccia', n: 'Queso, huevo y tomate en focaccia', p: 340, caja: 'Queso, huevo y tomate en focaccia' },
        { id: 'croissant-huevo-jamon-y-queso', n: 'Croissant, huevo, jamón y queso', p: 365, caja: 'Croissant, huevo, jamón y queso' },
        { id: 'sandwich-queso-pimiento-tomate-y-lechuga-en-focaccia', n: 'Sandwich queso, pimiento, tomate y lechuga en focaccia', p: 395, caja: 'Sandwich queso, pimiento, tomate y lechuga en focaccia' },
        { id: '3-quesos', n: '3 quesos', p: 430, caja: '3 quesos' },
        { id: 'jamon-y-queso-al-pesto', n: 'Jamón y queso al pesto', p: 450, caja: 'Jamón y queso al pesto' },
        { id: 'capresso', n: 'Capresso', p: 470, caja: 'Capresso' },
        { id: 'cubano', n: 'Cubano', p: 480, caja: 'Cubano', d: 'Queso danés, carne de cerdo, pepinillos, cebolla y aderezo cubano.' },
        { id: 'sandwich-en-pan-artesanal', n: 'Sandwich en pan artesanal', p: 480, caja: 'Sandwich en pan artesanal' },
        { id: 'hole-in-one', n: 'Hole in one', p: 485, caja: 'Hole in one' },
        { id: 'pollo-y-queso', n: 'Pollo y queso', p: 495, caja: 'Pollo y queso' },
        { id: 'chicken-honey-mustard', n: 'Chicken honey mustard', p: 500, caja: 'Chicken honey mustard', d: 'Queso danés, pollo a la plancha, pimiento morrón, tomate, lechuga y aderezo honey mustard.' },
        { id: 'fecafe', n: 'Fecafe', p: 515, caja: 'Fecafe', d: 'Queso danés, jamón de pavo ahumado, salami genoa, lechuga, tomate y pesto.' },
        { id: 'blt-house', n: 'BLT House', p: 525, caja: 'BLT House', d: 'Queso cheddar, bacon, jamón de pavo ahumado, cebolla y aderezo BLT.' },
        { id: 'friends', n: 'Friends', p: 540, caja: 'Friends', d: 'Pollo en pasta, mozzarella, pimiento morrón, salami genoa, jamón de pavo ahumado, lechuga, tomate y pesto.' },
        { id: 'italiano-en-focaccia', n: 'Italiano en focaccia', p: 550, caja: 'Italiano en focaccia' },
        { id: 'rustic-pastrami-melt', n: 'Rustic pastrami melt', p: 595, caja: 'Rustic pastrami melt' },
        { id: 'crema-de-tomate-grilled-cheese', n: 'Crema de tomate / grilled cheese', p: 620, caja: 'Crema de tomate / grilled cheese' }
      ]
    },
    {
      id: 'ensaladas-y-wraps',
      nombre: 'Ensaladas y wraps',
      foto: { src: 'img/menu-wrap.webp', alt: 'Wrap de pollo a la plancha con pesto, cortado a la mitad', pos: '50% 45%' },
      items: [
        { id: 'ensalada-caprese', n: 'Ensalada caprese', p: 400, caja: 'Ensalada capressa', d: 'Tomate, mozzarella, lechuga, pesto y vinagre balsámico.' },
        { id: 'ensalada-cesar', n: 'Ensalada César', p: 425, caja: 'Ensalada César', d: 'Lechuga, crotones, parmesano, pechuga a la plancha y aderezo César.' },
        { id: 'wrap-cesar', n: 'Wrap César', p: 450, caja: 'Wrap César' },
        { id: 'ensalada-green-chicken', n: 'Ensalada green chicken', p: 475, caja: 'Ensalada green chicken', d: 'Lechuga, tomate, nuez, duraznos, vinagre balsámico, pesto y pollo a la plancha.' },
        { id: 'fresh-chicken-wrap-boreal', n: 'Fresh chicken wrap boreal', p: 475, caja: 'Fresh chicken wrap boreal' },
        { id: 'ensalada-margarita', n: 'Ensalada Margarita', p: 490, caja: 'Ensalada Margarita', d: 'Lechuga, tomate, mozzarella, jamón de pechuga de pavo, vinagre balsámico, pechuga a la plancha y pesto.' },
        { id: 'wrap-margarita', n: 'Wrap Margarita', p: 495, caja: 'Wrap Margarita', d: 'Tortilla de harina, lechuga, tomate, mozzarella, jamón de pechuga de pavo, pollo a la plancha, balsámico y pesto.' },
        { id: 'wrap-chicken-honey-mustard', n: 'Wrap chicken honey mustard', p: 495, caja: 'Wrap chicken honey mustard', d: 'Tortilla de harina, lechuga, tomate, queso danés, cebolla, pimiento morrón, pollo a la plancha y aderezo honey mustard.' },
        { id: 'ensalada-fruit-lover', n: 'Ensalada fruit lover', p: 595, caja: 'Ensalada fruit lover', d: 'Lechuga, fresas, queso de cabra, nuez caramelizada, manzana, pollo a la plancha y aderezo fruit lover.' }
      ]
    },
    {
      id: 'fajitas',
      nombre: 'Fajitas',
      items: [
        { id: 'breakfast-fajitas', n: 'Breakfast fajitas', p: 410, caja: 'Breakfast fajitas' },
        { id: 'fajitas-3-quesos', n: 'Fajitas 3 quesos', p: 415, caja: 'Fajitas 3 quesos' },
        { id: 'fajitas-pollo', n: 'Fajitas pollo', p: 420, caja: 'Fajitas pollo' },
        { id: 'fajitas-mixtas', n: 'Fajitas mixtas', p: 425, caja: 'Fajitas mixtas', d: 'Tres tortillas de harina con pollo en pasta, queso danés y pimiento morrón.' },
        { id: 'fajitas-plancha', n: 'Fajitas … plancha', p: 450, caja: 'Fajitas … plancha', activo: false },
        { id: 'fajitas-p-y-queso', n: 'Fajitas p… y queso', p: null, caja: 'Fajitas p… y queso', activo: false }
      ]
    },
    {
      id: 'hamburguesas',
      nombre: 'Hamburguesas',
      nota: '150 g de carne de res',
      items: [
        { id: 'hamburguesa', n: 'Hamburguesa', p: 460, caja: 'Hamburguesa', d: '150 g de carne de res, lechuga, tomate, cebolla y aderezo de la casa.' },
        { id: 'cheeseburger', n: 'Cheeseburger', p: 480, caja: 'Cheeseburger', d: '150 g de carne de res, queso cheddar, lechuga, tomate, cebolla y aderezo de la casa.' },
        { id: 'bacon-cheeseburger', n: 'Bacon cheeseburger', p: 490, caja: 'Bacon cheeseburger', d: '150 g de carne de res, queso cheddar, bacon, lechuga, tomate, cebolla y aderezo de la casa.' }
      ]
    },
    {
      id: 'galletas',
      nombre: 'Galletas',
      foto: { src: 'img/galletasfecafe.webp', alt: 'Bandeja con galletas gruesas de red velvet, Oreo y doble chocolate', pos: '50% 50%' },
      items: [
        { id: 'cinnamon-raisin-oatmeal', n: 'Cinnamon raisin oatmeal', p: 140, caja: 'Cinnamon raisin oatmeal' },
        { id: 'levain-jengibre-especias', n: 'Levain jengibre / especias', p: 190, caja: 'Levain jengibre / especias' },
        { id: 'chocolate-dark-and-white-chips', n: 'Chocolate dark and white chips', p: 200, caja: 'Chocolate dark and white chips' },
        { id: 'guayaba-avena-pecan', n: 'Guayaba / avena / pecan', p: 210, caja: 'Guayaba / avena / pecan' },
        { id: 'peanut-butter', n: 'Peanut butter', p: 210, caja: 'Peanut butter' },
        { id: 'red-velvet-levain', n: 'Red velvet levain', p: 225, caja: 'Red velvet levain' },
        { id: 'coco-cookie-pie', n: 'Coco cookie pie', p: 245, caja: 'Coco cookie pie' },
        { id: 'apple-pie-cookie', n: 'Apple pie cookie', p: 260, caja: 'Apple pie cookie' },
        { id: 'levain-chocolate-chip', n: 'Levain chocolate chip', p: 265, caja: 'Levain chocolate chip' },
        { id: 'oreo-levain', n: 'Oreo levain', p: 265, caja: 'Oreo levain' },
        { id: 's-mores-levain', n: 'S\'mores levain', p: 265, caja: 'S\'mores levain' },
        { id: 'kinder-levain-chocolate', n: 'Kinder levain chocolate', p: 320, caja: 'Kinder levain chocolate' },
        { id: 'guayaba-evento', n: 'Guayaba evento', p: 145, caja: 'Guayaba evento', activo: false },
        { id: 's-more-evento', n: 'S\'more evento', p: 155, caja: 'S\'more evento', activo: false },
        { id: 'red-velvet-evento', n: 'Red velvet evento', p: 195, caja: 'Red velvet evento', activo: false },
        { id: 'kinder-evento', n: 'Kinder evento', p: 210, caja: 'Kinder evento', activo: false }
      ]
    },
    {
      id: 'bizcochos',
      nombre: 'Bizcochos',
      foto: { src: 'img/cafefecafe.webp', alt: 'Rebanadas de pan de calabaza con arándanos y muffins con streusel junto a un latte', pos: '30% 62%' },
      items: [
        { id: 'chocolate-banana-bread-porcion', n: 'Chocolate banana bread (porción)', p: 130, caja: 'Chocolate banana bread (slide)' },
        { id: 'muffin-guineo-chocolate-y-crumble', n: 'Muffin guineo, chocolate y crumble', p: 140, caja: 'Muffin guineo, chocolate y crumble' },
        { id: 'muffin-de-maiz', n: 'Muffin de maíz', p: 145, caja: 'Muffin de maíz' },
        { id: 'lemon-pound-cake-porcion', n: 'Lemon pound cake (porción)', p: 155, caja: 'Lemon pound cake (slide)' },
        { id: 'muffin-pumpkin-cranberry', n: 'Muffin pumpkin cranberry', p: 180, caja: 'Muffin pumpkin cranberry' },
        { id: 'pumpkin-cranberry-pound-cake-porcion', n: 'Pumpkin cranberry pound cake (porción)', p: 185, caja: 'Pumpkin cranberry pound cake (slide)' },
        { id: 'apple-coffee-cake', n: 'Apple coffee cake', p: 250, caja: 'Apple coffee cake' },
        { id: 'carlota-de-cafe-y-dulce-de-leche', n: 'Carlota de café y dulce de leche', p: 285, caja: 'Carlota de café y dulce de leche' },
        { id: 'sublime-porcion', n: 'Sublime (porción)', p: 285, caja: 'Sublime (slide)' },
        { id: '3-leches', n: '3 leches', p: 305, caja: '3 leches' },
        { id: 'zanahoria-porcion', n: 'Zanahoria (porción)', p: 340, caja: 'Zanahoria (slide)' },
        { id: 'red-velvet-cake-porcion', n: 'Red velvet cake (porción)', p: 375, caja: 'Red velvet cake (slide)' },
        { id: 'mostachon', n: 'Mostachón', p: 385, caja: 'Mostachón' },
        { id: 'coconut-cake-porcion', n: 'Coconut cake (porción)', p: 410, caja: 'Coconut cake (slide)' },
        { id: 'selva-negra', n: 'Selva negra', p: 420, caja: 'Selva negra' },
        { id: 'tiramisu-lotus', n: 'Tiramisú Lotus', p: 485, caja: 'Tiramisú Lotus' },
        { id: 'apple-coffee-cake-personal', n: 'Apple coffee cake personal', p: 650, caja: 'Apple coffee cake personal', grupo: 'Personales' },
        { id: 'mini-bizcocho-coco', n: 'Mini bizcocho coco', p: 750, caja: 'Mini bizcocho coco', grupo: 'Personales' },
        { id: 'bizcocho-red-velvet-personal', n: 'Bizcocho red velvet personal', p: 1500, caja: 'Bizcocho red velvet personal', grupo: 'Personales' },
        { id: 'chocolate-banana-bread-entero', n: 'Chocolate banana bread entero', p: 625, caja: 'Chocolate banana bread entero', grupo: 'Enteros (por encargo)' },
        { id: 'lemon-pound-cake-entero', n: 'Lemon pound cake entero', p: 750, caja: 'Lemon pound cake entero', grupo: 'Enteros (por encargo)' },
        { id: 'pumpkin-cranberry-entero', n: 'Pumpkin cranberry entero', p: 900, caja: 'Pumpkin cranberry entero', grupo: 'Enteros (por encargo)' },
        { id: 'apple-coffee-cake-completo', n: 'Apple coffee cake completo', p: 1900, caja: 'Apple coffee cake completo', grupo: 'Enteros (por encargo)' },
        { id: 'sublime-entero', n: 'Sublime entero', p: 1900, caja: 'Sublime entero', grupo: 'Enteros (por encargo)' },
        { id: 'bizcocho-zanahoria-entero', n: 'Bizcocho zanahoria entero', p: 3000, caja: 'Bizcocho zanahoria entero', grupo: 'Enteros (por encargo)' },
        { id: 'red-velvet-bizcocho-entero', n: 'Red velvet bizcocho entero', p: 3000, caja: 'Red velvet bizcocho entero', grupo: 'Enteros (por encargo)' },
        { id: 'coconut-bizcocho-entero', n: 'Coconut bizcocho entero', p: 3700, caja: 'Coconut bizcocho entero', grupo: 'Enteros (por encargo)' }
      ]
    },
    {
      id: 'cheesecake-vasco',
      nombre: 'Cheesecake vasco',
      items: [
        { id: 'cheesecake-clasico', n: 'Clásico', p: 375, caja: 'Clásico' },
        { id: 'cheesecake-chocolate', n: 'Chocolate', p: 395, caja: 'Chocolate' },
        { id: 'cheesecake-zanahoria', n: 'Zanahoria', p: 410, caja: 'Zanahoria' },
        { id: 'cheesecake-brownie', n: 'Brownie', p: 420, caja: 'Brownie' },
        { id: 'cheesecake-oreo', n: 'Oreo', p: 435, caja: 'Oreo' },
        { id: 'cheesecake-keto', n: 'Keto', p: 450, caja: 'Keto' },
        { id: 'cheesecake-chocolate-blanco-y-fresa', n: 'Chocolate blanco y fresa', p: 480, caja: 'Chocolate blanco y fresa' },
        { id: 'cheesecake-guayaba-crumble', n: 'Guayaba crumble', p: 485, caja: 'Guayaba crumble' },
        { id: 'cheesecake-keto-blueberries', n: 'Keto blueberries', p: 485, caja: 'Keto blueberries' },
        { id: 'cheesecake-cookie-cheesecake', n: 'Cookie cheesecake', p: 485, caja: 'Cookie cheesecake' },
        { id: 'cheesecake-lotus', n: 'Lotus', p: 490, caja: 'Lotus' },
        { id: 'cheesecake-coco', n: 'Coco', p: 495, caja: 'Coco' },
        { id: 'cheesecake-pistacho', n: 'Pistacho', p: 495, caja: 'Pistacho' },
        { id: 'cheesecake-berries-chocolate-blanco-y-fresas', n: 'Berries, chocolate blanco y fresas', p: 520, caja: 'Berries, chocolate blanco y fresas' },
        { id: 'cheesecake-tradicional-personal', n: 'Tradicional', p: 525, caja: 'Tradicional', grupo: 'Personales' },
        { id: 'cheesecake-brownie-personal', n: 'Brownie', p: 600, caja: 'Brownie', grupo: 'Personales' },
        { id: 'cheesecake-clasico-entero', n: 'Clásico', p: 2200, caja: 'Clásico', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-topping-mermelada-entero', n: 'Topping mermelada', p: 2600, caja: 'Topping mermelada', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-keto-entero', n: 'Keto', p: 2800, caja: 'Keto', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-vasco-mermelada-topping-entero', n: 'Vasco mermelada topping', p: 2800, caja: 'Vasco mermelada topping', activo: false, grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-zanahoria-entero', n: 'Zanahoria', p: 3200, caja: 'Zanahoria', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-brownie-entero', n: 'Brownie', p: 3300, caja: 'Brownie', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-apple-crumble-entero', n: 'Apple crumble', p: 3800, caja: 'Apple crumble', activo: false, grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-cookie-cheesecake-entero', n: 'Cookie cheesecake', p: 3800, caja: 'Cookie cheesecake', activo: false, grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-guayaba-crumble-entero', n: 'Guayaba crumble', p: 3800, caja: 'Guayaba crumble', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-brownie-y-glaze-entero', n: 'Brownie y glaze', p: 3900, caja: 'Brownie y glaze', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-coco-entero', n: 'Coco', p: 3900, caja: 'Coco', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-pistacho-entero', n: 'Pistacho', p: 3900, caja: 'Pistacho', grupo: 'Enteros (por encargo)' },
        { id: 'cheesecake-berries-chocolate-blanco-y-fresas-entero', n: 'Berries, chocolate blanco y fresas', p: 4000, caja: 'Berries, chocolate blanco y fresas', activo: false, grupo: 'Enteros (por encargo)' }
      ]
    }
  ]
};
