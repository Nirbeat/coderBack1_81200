// MOSTRAR DIFERENCIA ENTRE ASINCRONÍA Y SINCRONÍA
let numero;
numero = 1;
setTimeout(() => {
    numero = 3
    console.log(numero)
}, 5000);

console.log(numero);