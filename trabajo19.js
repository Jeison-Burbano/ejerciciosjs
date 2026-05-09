let persona = {
    nombre: "jader",
    edad: 25,
    direccion: {
        ciudad: "popayan",
        barrio: "la paz"
    }
};

let copia = {
    ...persona,
    direccion: { ...persona.direccion }
};

copia.direccion.ciudad = "Cali";

console.log(persona);
console.log(copia);