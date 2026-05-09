let carro = {
    marca: "Toyota",
    modelo: "2018",
    propietario: {
        nombre: "Jhon",
        edad: 25
    }
};

let { propietario: { nombre, edad } } = carro;

console.log(nombre);
console.log(edad);