import Vehiculo from "./Vehiculo.js";

class Camion extends Vehiculo {
    constructor(marca, modelo, año, capacidadToneladas) {
        super(marca, modelo, año);
        this.capacidadToneladas = capacidadToneladas;
    }

    puedeTransportar(peso) {
        if (peso <= this.capacidadToneladas) {
            return true;
        } else {
            return false;
        }
    }
}

let camion1 = new Camion("Volvo", "FH16", 2018, 25);
console.log(camion1.describir());
console.log(`Antiguedad: ${camion1.calcularAntiguedad()} años`);
console.log(`¿Puede transportar 20 toneladas? ${camion1.puedeTransportar(20) ? "Sí" : "No"}`);
console.log(`¿Puede transportar 30 toneladas? ${camion1.puedeTransportar(30) ? "Sí" : "No"}`);