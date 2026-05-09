let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Carlos",
        edad: 30
    }
};

function mostrarPropietario({ propietario: { nombre, edad } }) {
    return "Propietario: " + nombre + ", edad: " + edad;
}

console.log(mostrarPropietario(carro));