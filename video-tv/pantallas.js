/* Fec@fe · video del menú para la TV del local.
   Cada pantalla tiene sus secciones y productos con el texto tal como estaba en el video anterior.
   El precio NO se escribe aquí: sale de public/js/menu-data.js buscando el nombre en la caja (`caja`).
   Solo lleva `p` fijo un producto que todavía no tiene precio confirmado en la caja (ver `nota`). */
module.exports = {
  aviso: 'ITBIS no incluido',
  pantallas: [
    {
      foto: 'fotos/sandwiches.jpg', segundos: 10,
      secciones: [{
        titulo: 'Sandwiches', items: [
          { n: 'Pollo y queso al pesto', d: 'Pollo en pasta, queso cheddar, lechuga, tomate y pesto.', caja: 'Pollo y queso' },
          { n: 'Friends', d: 'Queso mozzarella, pollo en pasta, pimientos, salami genoa, jamón de pavo ahumado, lechuga, tomate y pesto.', caja: 'Friends' },
          { n: 'Fecafe', d: 'Queso danés, jamón de pavo ahumado, salami genoa, lechuga, tomate y pesto.', caja: 'Fecafe' },
        ],
      }],
    },
    {
      foto: 'fotos/sandwiches.jpg', segundos: 10,
      secciones: [{
        titulo: 'Sandwiches', items: [
          { n: 'BLT House', d: 'Queso cheddar, bacon, jamón de pavo ahumado, cebolla y aderezo blt.', caja: 'BLT House' },
          { n: 'Cubano de pollo', d: 'Queso danés, pechuga de pollo, pepinillos, cebolla y aderezo cubano.', caja: 'Cubano' },
          { n: 'Chicken honey mustard', d: 'Queso danés, pollo a la plancha, pimientos, cebolla, tomate, lechuga y aderezo honey mustard.', caja: 'Chicken honey mustard' },
        ],
      }],
    },
    {
      foto: 'fotos/wraps.jpg', segundos: 10,
      secciones: [{
        titulo: 'Wraps', items: [
          { n: 'Margarita', d: 'Tortilla de harina, lechuga, tomate, queso mozzarella, jamón de pechuga de pavo, pollo a la plancha, vinagre balsámico y pesto.', caja: 'Wrap Margarita' },
          { n: 'Chicken honey mustard', d: 'Tortilla de harina, lechuga, tomate, queso danés, pollo a la plancha, pimientos, cebolla y aderezo honey mustard.', caja: 'Wrap chicken honey mustard' },
          { n: 'César', d: 'Tortilla de harina, lechuga, pollo a la plancha, queso parmesano y aderezo césar.', caja: 'Wrap César' },
        ],
      }],
    },
    {
      foto: 'fotos/wraps.jpg', segundos: 12, apretada: true,
      secciones: [{
        titulo: 'Ensaladas', items: [
          { n: 'Margarita', d: 'Lechuga, tomate, queso mozzarella, jamón de pechuga de pavo, vinagre balsámico, pechuga a la plancha y pesto.', caja: 'Ensalada Margarita' },
          { n: 'Cesar', d: 'Lechuga, crotones, queso parmesano, pechuga a la plancha y aderezo césar.', caja: 'Ensalada César' },
          { n: 'Fruit lover', d: 'Lechuga, fresas, queso de cabra, nuez caramelizada, manzanas, pollo a la plancha y aderezo fruit lover.', caja: 'Ensalada fruit lover' },
          { n: 'Capressa', d: 'Tomate, queso mozzarella, lechuga, pesto y vinagre balsámico.', caja: 'Ensalada capressa' },
          { n: 'Green chicken salad', d: 'Lechuga, tomate, nuez, duraznos, vinagre balsámico, pesto y pollo a la plancha.', caja: 'Ensalada green chicken' },
        ],
      }],
    },
    {
      foto: 'fotos/hamburguesa.jpg', segundos: 12, menuSolo: true, apretada: true,
      secciones: [{
        titulo: 'Fajitas', items: [
          { n: 'Mixtas', d: 'Tres unidades de tortilla de harina, pollo en pasta, queso danés, pimiento morrón.', caja: 'Fajitas mixtas' },
          { n: 'Pollo', d: 'Tres unidades de tortilla de harina, pollo en pasta, queso danés.', caja: 'Fajitas pollo' },
        ],
      }, {
        titulo: 'Hamburguesas', items: [
          { n: 'Hamburguer', d: '150 gramos de carnes de res, lechuga, tomate, cebolla y aderezo.', caja: 'Hamburguesa' },
          { n: 'Cheeseburguer', d: '150 gramos de carne de res, queso cheddar, lechuga, tomate, cebolla y aderezo.', caja: 'Cheeseburger' },
          { n: 'Bacon cheeseburguer', d: '150 gramos de carne de res, queso cheddar, bacon, lechuga, tomate, cebolla y aderezo.', caja: 'Bacon cheeseburger' },
        ],
      }],
    },
    {
      foto: 'fotos/frappe.jpg', segundos: 12, lista: true,
      secciones: [{
        titulo: 'Frappes', items: [
          { n: 'Frappuccino', caja: 'Frapuccino' },
          { n: 'Caramel', caja: 'Frappé caramel' },
          { n: 'Caramel canela', caja: 'Frappé caramel canela' },
          { n: 'Mocha', caja: 'Frappé mocha' },
          { n: 'Baileys', caja: 'Frappé Baileys' },
          { n: 'Snickers', caja: 'Frappé Snickers' },
          { n: 'Twix', caja: 'Frappé Twix' },
          { n: 'Brownie', caja: 'Frappé brownie' },
          { n: 'M&M', caja: 'Frappé M&M' },
          { n: 'Oreo', caja: 'Frappé Oreo' },
        ],
      }],
    },
    {
      foto: 'fotos/banana-bread.jpg', segundos: 24, lista: true, hueco: 170,
      secciones: [{
        titulo: 'Bakery', items: [
          { n: 'Kinder levain cookie', caja: 'Kinder levain chocolate' },
          { n: 'Smores levain cookie', caja: "S'mores levain" },
          { n: 'Red velvet cream cheese cookie', caja: 'Red velvet levain' },
          { n: 'Guayaba pecan cookie', caja: 'Guayaba / avena / pecan' },
          { n: 'Lemon pound cake', caja: 'Lemon pound cake (slide)' },
          { n: 'Chocolate banana bread', caja: 'Chocolate banana bread (slide)' },
        ],
      }],
    },
  ],
};
