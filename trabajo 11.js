let carro = {
    marca: "ford",
    modelo: "2025",
    propietario: {
        nombre: "ps yo",
        edad: 25
    }
};

carro.propietario.edad = 30;

console.log(carro.propietario.edad);

let copia = Object.assign({}, carro);// la verdad este no lo entrendi

console.log(copia);