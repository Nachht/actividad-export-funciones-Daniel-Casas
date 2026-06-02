class Producto {
    constructor(nombre, precio, categoria){
        this.nombre = nombre;
        this.precio = Number(precio);
        this.categoria = categoria;
    }

    calcularTotal(){
        return this.precio * 1.19;

    }

    aplicarDescuento(porcentaje){
        return this.precio - (this.precio * porcentaje / 100);

    }

    resumen(){
        return `Nombre: ${this.nombre}, categoría: ${this.categoria}, precio base: ${this.precio}`;

    }

    tarjeta(){
        return `Producto: ${this.nombre}, categoría: ${this.categoria}, precio con IVA: ${this.calcularTotal()}`;

    }
}

class ProductoDigital extends Producto {

    constructor(nombre, precio, licencia){

        super(nombre, precio, "Digital");

        this.licencia = licencia;
    }

    calcularTotal(){
        return this.precio;
        
    }

    tarjeta(){
        return `Producto: ${this.nombre}, licencia: ${this.licencia}, precio: ${this.calcularTotal()}`;

    }
}

let producto1 = new Producto( "Mouse Gamer", 120000, "Tecnología");
let producto2 = new Producto("Cuaderno", 10000, "Papelería");

/*
console.log(producto1.tarjeta());
console.log(producto2.tarjeta());

console.log(producto1.aplicarDescuento(10));
console.log(producto1.resumen());
*/

let productoDigital1 = new ProductoDigital("Curso de JavaScript", 80000, "De por vida");

/*
console.log(productoDigital1.calcularTotal());

console.log(producto1.tarjeta());
console.log(productoDigital1.tarjeta());
*/

module.exports = {Producto, ProductoDigital};