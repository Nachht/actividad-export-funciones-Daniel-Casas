class Usuario {
    constructor (nombre, email, rol){
        this.nombre = nombre;
        this.email = email;
        this.rol = "Cliente"
        this.activo = true;
    }

    saludo(){
        return `Hola ${this.nombre}, actualmente tienes el rol de ${this.rol}.`;

    }

    desactivar(){
        this.activo = false;
        return `El cliente ha sido desactivado`;
    }

    resumen(){
        return `Nombre: ${this.nombre}, email: ${this.email}, rol: ${this.rol}, activo: ${this.activo}`;
        
    }

}

let cliente1 = new Usuario ("Sarah Magdiel", "magdiel123@gmail.com");
let cliente2 = new Usuario ("Valentina Carrillo", "tinacarrillo23@gmail.com");
/*
console.log(cliente1.saludo());
console.log(cliente1.resumen());

console.log(cliente2.saludo());
console.log(cliente2.resumen());
*/

class UsuarioVIP extends Usuario{

    constructor(nombre, email, membresia){

        super(nombre, email)

        this.rol = "Cliente VIP"
        this.membresia = membresia;
    }

    saludo(){
        return `Hola ${this.nombre}, actualmente tienes el rol de ${this.rol} con una membresia ${this.membresia}.`;

    }

    beneficios(){

        if(this.membresia === "Gold"){
            return "Descuentos exclusivos y soporte prioritario.";
        }

        else if(this.membresia === "Platinum"){
            return "Acceso a descuentos exclusivos, soporte prioritario y envios gratis.";
        }

        else{
            return "Beneficios basicos para miembros VIP.";
        }
    }
}

let clienteVIP1 = new UsuarioVIP("Diego Benitez", "diegoben123@gmail.com", "Gold");
let clienteVIP2 = new UsuarioVIP("Cristian Lopez", "lopez32@gmail.com", "Platinum");

/*
console.log(clienteVIP1.saludo());

console.log(clienteVIP1.resumen());

console.log(clienteVIP1.desactivar());

console.log(clienteVIP1.resumen());
*/

module.exports = {Usuario, UsuarioVIP};