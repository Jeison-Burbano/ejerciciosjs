function mostrarLibro({ titulo, autor: { nombre }, editorial: { nombre: editorial } }) {
    console.log("El libro " + titulo + " fue escrito por " + nombre + " y publicado por " + editorial);
}

let libro = {
    titulo: "cien años de soledad",
    autor: {
        nombre: "gabriel garcía márquez"
    },
    editorial: {
        nombre: "Alfaguara"
    }
};

mostrarLibro(libro);