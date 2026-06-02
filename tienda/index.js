const { Usuario, UsuarioVIP } = require("./usuario");
const { Producto, ProductoDigital } = require("./producto");

//usuarios
let cliente = new Usuario("Daniel Perez", "daniel34@gmail.com");
let administrador = new Usuario("Laura Gomez", "laura53@gmail.com", "Administrador");
let vip = new UsuarioVIP("Carlos Ruiz", "carlos23@gmail.com", "Gold");

//Productos
let producto1 = new Producto("Mouse Gamer", 120000, "Tecnología");
let producto2 = new Producto("Cuaderno", 10000, "Papelería");

//Productos digitales
let productoDigital1 = new ProductoDigital("Curso JavaScript", 80000, "Mensual");
let productoDigital2 = new ProductoDigital("Curso Node.js", 150000, "De por vida");

console.log(administrador.desactivar());
console.log(administrador.resumen());

console.log("Precio con descuento:", producto1.aplicarDescuento(20));


console.log(producto1.tarjeta());
console.log(producto2.tarjeta());
console.log(productoDigital1.tarjeta());
console.log(productoDigital2.tarjeta());

console.log(cliente.resumen());
console.log(administrador.resumen());
console.log(vip.resumen());