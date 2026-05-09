let usuario = {
    nombre: "Carlos",
    edad: 30,
    profesion: "Ingeniero"
};

function mostrarDatos({ nombre, edad }) {
    console.log(nombre);
    console.log(edad);
}

mostrarDatos(usuario);