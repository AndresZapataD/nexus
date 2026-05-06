class Vehiculo {
    #anio;

    constructor(marca, modelo, anio) {
        this.marca = marca;
        this.modelo = modelo;
        this.#anio = anio;
    }

    describir() {
        return `Vehículo: ${this.#anio} ${this.marca} ${this.modelo}`;
    }

    calcularAntiguedad() {
        const anioActual = new Date().getFullYear();
        return anioActual - this.#anio;
    }

    get anio() {
        return this.#anio;
    }

    set anio(valor) {
        if (valor < 1900 || valor > 2026) {
            throw new Error("Año invalido");
        }
        this.#anio = valor;
    }
}

export default Vehiculo;