// TIPOS DE VARIABLES

// VAR
// en desuso, define variables globales que escapan al scope
// var numero = 1;

// LET
// variable moderna, permite reasignación de valores, conserva scope
// let numero1 = 1;
// console.log(numero1);
// numero1 = 5;
// console.log(numero1);

// CONST
// define un valor constante, es decir, no se puede reasignar
// lo que sí se puede hacer es mutarlo
// const numero1 = 1;
// console.log(numero1);
// numero1 = 5;
// console.log(numero1);

// ---------------------------------------------------------//
// CREAR UNA VARIABLE PARA CADA TIPO DE DATO

// NUMBER
// los numeros pueden operarse matematicamente
// se recomienda iniciarlos con let   
// let numero = 1;
// numero ++;

// console.log(numero);

// STRING
// las cadenas de texto tienen muchas propiedades
// (buscar caracteres o subcadenas, concatenar, etc)
// se recomienda iniciarlos con let   
// let cadena = "hola";
// console.log(cadena);

// BOOLEAN
// define solo verdadero o falso
// se recomienda iniciarlos con let   
// let verdadero = true;
// let falso = false;

// let estado = true;
// estado = false;

// console.log(estado)

// NULL
// indica que la posición de memoria está vacía
// se recomienda iniciarlos con let   
// let memoria = null;

// UNDEFINED
// indica que el dato es indefinido, es decir,existe, pero se desconoce
// su valor   
// se recomienda iniciarlos con let
// let dato;   
// console.log(dato)

// ARRAY
// conjunto de valores, si bien en JS se puede pasar cualquier tipo 
// de dato en un array, es una mala práctica hacerlo
// dependiendo el uso, se recomienda iniciarlo con let o const
// const array = [1,2,"hola", true, null, undefined, {}];
// console.log(array);

// OBJECT
// conjunto de claves-valor
// casi obligatorio declararlo con const
// existen objetos literales y objetos como instancia de clase
// const objeto = {
//     clave : "valor",
//     numero : 3
// }

// console.log(objeto.clave);
// objeto.clave = "otro valor";
// console.log(objeto.clave);

// ----------------------------------------------------------------//
// SCOPE (ALCANCE) DE VARIABLES
// las llaves delimitan bloques de código, y las variables dentro
// de un bloque no deberían poder "escapar" del bloque, es decir,
// no deberian ser accesibles desde fuera
// VAR escapa del bloque (excepto en funciones)
// LET y CONST no lo hacen

// let y = 3;
// if(true){
//     var x = "valor";
//     console.log(y);
//     const z = false;
// }

// console.log(x);
// console.log(z);
