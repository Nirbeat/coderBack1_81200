// FUNCION TRADICIONAL
// function fn(){
//     console.log(this) //vemos el contexto
//     /**logica */
// }

// ARGUMENTOS
// valores pasados a los paréntesis
// se puede acceder a ellos mediante la propiedad arguments
// dentro de la función
// function saludo(nombre){
//     console.log("hola " + nombre);
// }

// saludo("Uriel");
// saludo("Nora");

// ARROW FUNCTION
// a diferencia de las tradicionales, carecen de contexto propio (this)
// y heredan el del bloque que las precede
// tienen también return implícito si no usamos las llaves 
// const fn = ()=>1; //return implicito
// console.log(fn())

// const fn = () => {
//     console.log(this) //no tiene contexto
// }
// fn()

// --------------------------------------------------//
// ACTIVIDAD
// -CREAR UNA FUNCION QUE PERMITA SUMAR DOS NÚMEROS ALMACENADOS
// EN VARIABLES

// function sumar(num1, num2){
//     /**un monton de logica */
//     return num1+num2;
// }

// console.log(sumar(1,2));
// sumar(3,5);