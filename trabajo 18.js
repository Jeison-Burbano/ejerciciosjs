let persona = {
    nombre: "Jhon",
    edad: 25,
    profesion: "Piloto"
};

let copia = { ...persona };

copia.nombre = "Pedro";

console.log(persona);
console.log(copia);