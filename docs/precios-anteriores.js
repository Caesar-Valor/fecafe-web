/* Fec@fe: precios del demo ANTES del 5/12/2026 (copia de js/menu-data.js del commit d3a48ba).
   Solo para consulta: la web NO carga este archivo. Los precios nuevos están en public/js/menu-data.js
   y la comparación en docs/cambios-de-precio.md. */
/* Fec@fe: datos del menú.
   Precios en RD$, ITBIS incluido.
   - p: precio fijo
   - bases: opciones excluyentes (radio) que definen el precio
   - extras: opciones sumables (checkbox)
   - d: descripción
   - temporada: true si depende de la fruta de temporada
   Para cambiar un precio o agregar un producto, edita solo este archivo. */
(function () {
  'use strict';

  var EXTRAS_CALIENTES = [
    { n: 'Syrup', p: 50 },
    { n: 'Leche deslactosada', p: 25 },
    { n: 'Leche de almendra', p: 50 },
    { n: 'Leche baja en grasa', p: 25 }
  ];
  var EXTRAS_FRIOS = EXTRAS_CALIENTES.filter(function (x) { return x.n !== 'Syrup'; });
  var BASES_SMOOTHIE = [
    { n: 'Base de agua', p: 230 },
    { n: 'Base de leche', p: 265 }
  ];

  function conExtras(lista, extras) {
    return lista.map(function (x) { return { n: x[0], p: x[1], extras: extras }; });
  }

  window.FECAFE_MENU_ANTERIOR = [
    {
      id: 'calientes',
      nombre: 'Café y calientes',
      items: conExtras([
        ['Espresso', 125], ['Espresso doble', 135], ['Macchiato', 130], ['Cortadito', 140],
        ['Café olé', 140], ['Americano', 125], ['Cappuccino', 170], ['Latte', 195],
        ['Mocha', 220], ['Napolitano', 260], ['Bombón', 145], ['Chai tea', 220],
        ['Chocolate Abuelita', 200], ['Matcha latte', 290]
      ], EXTRAS_CALIENTES)
    },
    {
      id: 'frios',
      nombre: 'Café frío',
      items: conExtras([
        ['Ice coffee', 175], ['Ice latte', 230], ['Caramel ice latte', 265],
        ['Mocha ice latte', 255], ['Keto ice coffee latte', 375], ['Matcha ice latte', 300]
      ], EXTRAS_FRIOS)
    },
    {
      id: 'frappes',
      nombre: 'Frappés',
      items: [
        { n: 'Frapuccino', p: 285 },
        { n: 'Frappé Caramel', p: 300 },
        { n: 'Frappé Caramel canela', p: 325 },
        { n: 'Frappé Mocha', p: 325 },
        { n: 'Frappé Baileys', p: 395 },
        { n: 'Frappé Snickers', p: 350 },
        { n: 'Frappé Twix', p: 350 },
        { n: 'Frappé Brownie', p: 350 },
        { n: 'Frappé M&M', p: 350 },
        { n: 'Frappé Oreo', p: 350 }
      ]
    },
    {
      id: 'smoothies',
      nombre: 'Smoothies',
      nota: 'Base de agua RD$ 230 o de leche RD$ 265',
      items: [
        { n: 'Smoothie de fresa', bases: BASES_SMOOTHIE },
        { n: 'Smoothie de mango', bases: BASES_SMOOTHIE, temporada: true },
        { n: 'Pepino, piña y limón', bases: BASES_SMOOTHIE },
        { n: 'Smoothie de lechoza', bases: BASES_SMOOTHIE },
        { n: 'Smoothie de piña', bases: BASES_SMOOTHIE },
        { n: 'Piña menta', bases: BASES_SMOOTHIE },
        { n: 'Mangola', bases: BASES_SMOOTHIE, temporada: true },
        { n: 'Menta limón', p: 230 },
        { n: 'Limonada frozen', p: 220 },
        { n: 'Chinola', p: 230, temporada: true }
      ]
    },
    {
      id: 'bebidas',
      nombre: 'Bebidas',
      items: [
        { n: 'Agua', p: 55 },
        { n: 'Soda amarga', p: 55 },
        { n: 'Refresco', p: 70 },
        { n: 'Jugo', p: 120 },
        { n: 'Morisoñando', p: 265 },
        { n: 'Soda italiana', p: 180 }
      ]
    },
    {
      id: 'brunch',
      nombre: 'Brunch',
      items: [
        { n: 'English muffin americano', p: 395, d: 'English muffin, sausage de cerdo, queso americano, bacon y huevo.' },
        { n: 'English muffin dominicano', p: 365, d: 'English muffin, queso frito, salami artesanal y huevo.' }
      ]
    },
    {
      id: 'sandwiches',
      nombre: 'Sándwiches',
      items: [
        { n: 'Pollo y queso al pesto', p: 450, d: 'Pollo en pasta, queso cheddar, lechuga, tomate y pesto.' },
        { n: 'Friends', p: 490, d: 'Pollo en pasta, mozzarella, pimiento morrón, salami genoa, jamón de pavo ahumado, lechuga, tomate y pesto.' },
        { n: 'Fecafe', p: 470, d: 'Queso danés, jamón de pavo ahumado, salami genoa, lechuga, tomate y pesto.' },
        { n: 'BLT House', p: 460, d: 'Queso cheddar, bacon, jamón de pavo ahumado, cebolla y aderezo BLT.' },
        { n: 'Cubano', p: 450, d: 'Queso danés, carne de cerdo, pepinillos, cebolla y aderezo cubano.' },
        { n: 'Chicken honey mustard', p: 460, d: 'Queso danés, pollo a la plancha, pimiento morrón, tomate, lechuga y aderezo honey mustard.' }
      ]
    },
    {
      id: 'ensaladas',
      nombre: 'Ensaladas',
      items: [
        { n: 'Ensalada Margarita', p: 490, d: 'Lechuga, tomate, mozzarella, jamón de pechuga de pavo, vinagre balsámico, pechuga a la plancha y pesto.' },
        { n: 'Ensalada César', p: 400, d: 'Lechuga, crotones, parmesano, pechuga a la plancha y aderezo César.' },
        { n: 'Fruit lover', p: 595, d: 'Lechuga, fresas, queso de cabra, nuez caramelizada, manzana, pollo a la plancha y aderezo fruit lover.' },
        { n: 'Caprese', p: 400, d: 'Tomate, mozzarella, lechuga, pesto y vinagre balsámico.' },
        { n: 'Green chicken salad', p: 475, d: 'Lechuga, tomate, nuez, duraznos, vinagre balsámico, pesto y pollo a la plancha.' }
      ]
    },
    {
      id: 'wraps',
      nombre: 'Wraps',
      items: [
        { n: 'Wrap Margarita', p: 450, d: 'Tortilla de harina, lechuga, tomate, mozzarella, jamón de pechuga de pavo, pollo a la plancha, balsámico y pesto.' },
        { n: 'Wrap chicken honey mustard', p: 450, d: 'Tortilla de harina, lechuga, tomate, queso danés, cebolla, pimiento morrón, pollo a la plancha y aderezo honey mustard.' }
      ]
    },
    {
      id: 'fajitas',
      nombre: 'Fajitas',
      items: [
        { n: 'Fajitas mixtas', p: 390, d: 'Tres tortillas de harina con pollo en pasta, queso danés y pimiento morrón.' },
        { n: 'Fajitas de pollo y queso', p: 390, d: 'Tres tortillas de harina con pollo en pasta y queso danés.' }
      ]
    },
    {
      id: 'hamburguesas',
      nombre: 'Hamburguesas',
      nota: '150 g de carne de res',
      items: [
        { n: 'Hamburguesa clásica', p: 390, d: '150 g de carne de res, lechuga, tomate, cebolla y aderezo de la casa.' },
        { n: 'Cheeseburger', p: 410, d: '150 g de carne de res, queso cheddar, lechuga, tomate, cebolla y aderezo de la casa.' },
        { n: 'Bacon cheeseburger', p: 450, d: '150 g de carne de res, queso cheddar, bacon, lechuga, tomate, cebolla y aderezo de la casa.' }
      ]
    }
  ];
})();
