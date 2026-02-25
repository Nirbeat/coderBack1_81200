// LANZAMIENTO DE ERRORES
// siempre que haya un error podemos (y debemos) lanzar el error
// el error es una instancia de clase, y se le puede pasar un 
// mensaje de error. Ese mensaje podemos mostrarlo en consola
// throw new Error("error de prueba para los chicos de backend 1");
// console.log("linea despues del error");

// USO DE TRY/CATCH
// dentro del bloque try se intenta hacer algo, si eso falla se lanza
// error y se captura y maneja en el catch
// try {
//     console.log("se intenta hacer alguna lógica, pero aparece un error")
//     throw new Error("error de prueba");
// } catch (error) {
//     console.log("mensaje luego de atrapar el error");
//     console.log(error.message);
// }

// en este ejemplo lanzamos error si se intenta dividir por cero
class OperacionesMatemáticas {
    sumar(num1, num2) {
        return num1+num2;
    }
    restar(num1, num2) {
        return num1-num2;
    }
    multiplicar(num1, num2) {
        return num1*num2;
    }
    dividir(num1, num2) {
        if(num2 == 0){
            throw new Error("no se puede dividir por cero")
        }else return num1/num2;
    }
}

const operador = new OperacionesMatemáticas();

try {
    console.log(operador.dividir(3,0));
    console.log(operador.dividir(4,2));
} catch (error) {
    console.log(error.message);
    console.log("intente dividir por otro valor")
    console.log(operador.dividir(4,2));
    
}