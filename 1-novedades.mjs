// ES6

// IMPORTACIÓN DE MÓDULOS
// LO VEMOS CON EL PROYECTO TODO EL TIEMPO, TENGAN CALMA
// require("") cambia por import

// // TEMPLATE STRINGS
// const edad = 36;
// console.log(`el profesor tiene ${edad} años
//     y es de argentina`);
// console.log("el profesor tiene " + edad + " años");

// // VALORES POR DEFECTO EN LOS ARGUMENTOS DE FUNCIONES
// function sumar(a, b = 3) {
//     return a + b;
// }
// console.log(sumar(1, undefined));

// function mostrarObjeto({ nombre = "maxi", edad }) {
//     return {
//         nombre, edad
//     }
// }
// console.log(mostrarObjeto({ nombre: "eduardo", edad: 36 }));

// // DESTRUCTURACION EN OBJETOS Y ARRAYS
// const array = [1, 2, 3];
// // const num1 = array[0];
// const [num1, , num3] = array;
// console.log(num3)
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };
// const { edad, pais } = obj;
// console.log(edad, pais);

// SPREAD Y REST PARA ARRAYS
// const array = [1, 2, 3, 4, 5];
// let arrayCopia = [];

// for (let i = 0; i < array.length; i++) {
//     arrayCopia.push(array[i]);
// }

// arrayCopia = [...array];
// console.log(arrayCopia);

// let ultimos3 = [];

// let [num1, num2, ...ultimos3] = array;
// console.log(ultimos3);

// PROMESAS EN REEMPLAZO DE CALLBACKS (ver asincronismo.js, callback.js, promesas.js)
// VER EJEMPLO DE "CALLBACK HELL" EN LAS DIAPOSITIVAS PARA ENTENDER EL PROBLEMA
// QUE SOLUCIONAN LAS PROMESAS
// const dividir = require("./4-promesas.js");

// const valor1 = 4;
// const valor2 = 0;

// dividir(valor1, valor2)
//     .then((resultado) => console.log(`el resultado de la division es ${resultado}`))
//     .catch((error) => console.log(error));

// -----------------------------------------------------------------
// ES7

// OPERADOR EXPONENCIAL
// const numero = 2;
// const cuadrado = Math.pow(numero, 2);
// const cuadrado = numero ** 2;
// const cubo = numero ** 3;
// console.log(cubo);
// console.log(cuadrado);

// METODO INCLUDES PARA ARRAY Y STRING
// const array = [1, 2, 3, 4, 5];
// console.log(array.includes(2));
// const saludo = "hola chicos de coder";
// console.log(saludo.includes("chicos"));

// -----------------------------------------------------------------
// ES8

// entries, keys y values de Object
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };

// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));

// ASYNC AWAIT PARA PROMESAS EN FUNCION
// ACA HAY UN EJEMPO DE IMPORTACION EN COMMONJS
// const dividir = require("./4-promesas.js");
// async function resultadoDivision() {
//     return await dividir(4, 2);
// }

// resultadoDivision()
//     .then(resultado => console.log(resultado))
//     .catch(error => console.log(error));
// -----------------------------------------------------------------
// ES9

// SPREAD Y REST PARA OBJETOS
// SPREAD => COPIA PROPIEDADES DENTRO DE UN OBJETO DENTRO DE OTRO
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };
// const objCopia = { ...obj };

// const datosAmpliados = { lenguaje: "JS", ...obj };

// console.log(datosAmpliados);

// REST =>EXTRAE PROPIEDADES A OTRO OBJETO
// const obj = { nombre: "maxi", edad: 36, lenguaje: "js" };
// const { lenguaje, ...datosPersonales } = obj;
// console.log(datosPersonales);

// -----------------------------------------------------------------
// ES10

// trimStart y trimEnd
// const string = "      hola     "
// console.log(string.length)
// console.log(string.trim().length);
// console.log(string.trimStart().length);
// console.log(string.trimEnd().length);

// -----------------------------------------------------------------
// ES11

// IMPORT DINÁMICO

// OPERADORES NULLISH (?? Y ||)
// VALORES FALSIES: 0, "", null, undefined, false, NaN
// let numero = false;

// const copia1Numero = numero || 3; //este funciona para todos los falsies
// const copia2Numero = numero ?? 3; //este solo funciona contra null o undefined
// console.log(copia1Numero);
// console.log(copia2Numero);
// -----------------------------------------------------------------

// ES12

// PROPIEDADES PRIVADAS DE CLASE

// class Persona {
//     #nroCuenta = 1234;
//     constructor(nombre, nroCuenta) {
//         this.nombre = nombre;
//         this.#nroCuenta = nroCuenta;
//     }
//     getNroCuenta() {
//         return this.#nroCuenta;
//     }
// }

// const persona1 = new Persona("maxi");
// persona1.

// -----------------------------------------------------------------
// ES13

// CAMPOS Y METODOS ESTATICOS
// class Persona {
//     static nroCuenta = 1234;
//     constructor(nombre) {
//         this.nombre = nombre;
//     }
// }

// TOP LEVEL AWAIT (YA NO ES OBLIGATORIO ESTAR DENTRO DE UNA FUNCION)// const dividir = require("./4-promesas.js");
import dividir from "./4-promesas.js";

async function resultadoDivision() {
    return await dividir(4, 2);
}

const resultado = await resultadoDivision();
console.log(resultado);

