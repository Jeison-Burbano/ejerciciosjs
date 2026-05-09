
trabajo 1.

La diferencia entre let, var y const es que con let puedo cambiar el valor cuando quiera, 
con const no puedo cambiarlo porque queda fijo,
y var es una forma antigua que casi no se usa porque puede causar problemas.

La variable edad es un número, porque guarda un valor numérico.

Y una variable es básicamente eso, un espacio donde guardo datos para usarlos más adelante en el programa.

trabajo 2.

Una función es como un bloque de código que guardo para usarlo cuando lo necesite, y se ejecuta cuando la llamo.

Un return es lo que uso para devolver un resultado desde la función, es decir, para que la función me entregue un valor.

Si una función no tiene return, igual se ejecuta, pero no devuelve ningún valor

trabajo.3

Los parámetros son las variables que pongo en la función.

Los argumentos son los valores que le paso cuando la llamo.

La diferencia es que los parámetros son lo que la función espera, y los argumentos son los datos reales que le envío.

trabajo.5

Un objeto es como una forma de guardar varios datos relacionados en un solo lugar, por ejemplo la información de una persona.

Una propiedad es cada dato que tiene el objeto, como nombre, edad o profesión.

Para acceder a una propiedad uso el punto

tranajo.6
una nueva propiedad se agrega escribiendo el nombre del objeto, un punto y el nombre de la propiedad, y luego le asigno un valor.

Sí, se puede modificar un objeto declarado con const, porque const no deja cambiar el objeto completo, pero sí permite cambiar o agregar propiedades dentro de él

trabajo 7

Enviamos el objeto completo porque así podemos acceder a todos sus datos dentro de la función, no solo a uno.

La ventaja es que no tengo que enviar cada dato por separado, sino que con un solo objeto tengo toda la información organizada y es más fácil trabajar con ella.

trabajo 8

Para acceder a una propiedad dentro de otro objeto se usa el punto varias veces, por ejemplo:
estudiante.notas.matematicas

Primero entro al objeto principal, luego al objeto interno y después a la propiedad que quiero.

trabajo 9

Para acceder al nombre del propietario uso el punto varias veces, primero entro al carro, luego al propietario y después al nombre.

trabajo10-js

si la propiedad no existe puede dar error si intento entrar a algo que no está definido.

Es importante validar los datos para evitar errores en el programa y asegurarse de que la información exista antes de usarla.

trabaj0 12

La desestructuración es una forma de sacar datos de un objeto y guardarlos en variables directamente.

La ventaja es que no tengo que escribir persona.nombre o persona.profesion cada vez, sino que uso las variables directamente y el código queda más corto y claro.

trabajo 13.

Si el nombre de la variable no coincide con la propiedad, no va a encontrar el valor y va a dar error.

No es obligatorio usar el mismo nombre, puedo cambiarlo usando otro nombre

trabajo 14

Se usan llaves dentro de llaves porque estoy sacando datos de un objeto que está dentro de otro objeto.

El anidamiento en desestructuración significa que estoy accediendo a propiedades que están dentro de otros objetos.

trabajo 15

Desestructurar en el parámetro significa que saco directamente los datos del objeto en la función, sin tener que usar el punto dentro de ella.

La ventaja es que el código queda más limpio y uso las variables directamente.

trabajo 16

No necesito usar el punto dentro del return porque ya saqué los datos en el parámetro, entonces puedo usar las variables directamente.

Si el objeto no tiene esa propiedad, puede dar error  porque no encuentra los datos.

trabajo 17

El renombramiento es guardar una propiedad con otro nombre.

Sirve para usar nombres más claros o evitar repetir variables.

trabajo 18

El operador spread (...) sirve para copiar o expandir los datos de un objeto o arreglo en otro.

La copia es superficial, porque solo copia el primer nivel del objeto, si hay objetos dentro, esos se siguen compartiendo.

trabajo 19

Se debe copiar también el objeto interno porque si no, ambos objetos van a compartir la misma referencia en memoria, y cualquier cambio afectaría a los dos.

Si no lo haces, cuando cambies la propiedad interna en la copia, también se cambiará en el objeto original, lo que puede generar errores.

trabajo 20

No es muy recomendable hacer desestructuración muy larga porque el código se vuelve difícil de leer y entender.

Es mejor dividir la desestructuración cuando el objeto es muy grande o tiene muchos niveles, para que el código sea más claro.

Algunos errores comunes son equivocarse en los nombres de las propiedades, no respetar la estructura del objeto o intentar acceder a algo que no existe, lo que puede generar errores.