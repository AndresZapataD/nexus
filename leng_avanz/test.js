import Vehiculo from './Vehiculo.js';

const vehiculo1 = new Vehiculo("Toyota", "Corolla", 2020);

console.log(vehiculo1.describir());
console.log(`Antigüedad: ${vehiculo1.calcularAntiguedad()} años`);

vehiculo1.anio = 2022;
console.log("Nuevo año:", vehiculo1.anio);

try {
    vehiculo1.anio = 1800;
} catch (error) {
    console.log("Error:", error.message);
}