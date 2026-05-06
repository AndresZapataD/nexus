import Vehiculo from "./Vehiculo.js";
class Moto extends Vehiculo {
    constructor(marca, modelo, año, cilindraje) {
        super(marca, modelo, año);
        this.cilindraje = cilindraje;
    }

    esDeAltoCC() {
        if (this.cilindraje > 500) {
            return true;
        } else {            return false;
        }
    }
    
}

let moto1 = new Moto("Honda", "CBR600RR", 2019, 400);
console.log(moto1.describir());
console.log(`Antiguedad: ${moto1.calcularAntiguedad()} años`);
console.log(`¿Es de alto cilindraje? ${moto1.esDeAltoCC() ? "Sí" : "No"}`);