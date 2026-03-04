// CREACION MANUAL DEL METODO MAP COMO FUNCION Y COMO MÉTODO
// un callback es un argumento de una función que es también una función

// const array = [1, 2, 3];

// function map(array, callback) {
//     const nuevoArray = [];
//     for (let i = 0; i < array.length; i++) {
//         nuevoArray.push(callback(array[i]))
//     }
//     return nuevoArray;
// }

// console.log(map(array, (num) => num * 2));

class CustomArray {
    constructor(...args) {
        this.args = args;
    }

    map(callback) {
        let newArray = [];
        for (let i = 0; i < this.args.length; i++) {
            newArray.push(callback(this.args[i]))
        }
        return newArray;
    }
}

const array = new CustomArray(1, 2, 3, 4)

const doble = array.map((num) => num * 2);

console.log(doble);
// const doble = array.map((num) => {
//     return num * 2;
// })
// console.log(doble);