let carro = {
    marca: "ford",
    modelo: "2025",
    propietario: {
        nombre: "ps yo",
        edad: 25
    }
};

function mostrarCarro(carro) {
    console.log(carro.marca);
    console.log(carro.propietario.nombre);
}

mostrarCarro(carro);
