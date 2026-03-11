// VAMOS A USAR EL MÓDULO FS PARA CREAR Y LEER ARCHIVOS
// EN SU VERSION ASINCRONA SIN PROMESAS, RECIBE UN CALLBACK, USADO
// PARA MANEJAR EL ERROR Y, EN CASOS, ALGUNA OPERACION MAS

// import fs from "fs";
// import fsPromises from "fs/promises";


// fs.writeFile("textos/saludo.txt", "hola chicos como andan", { encoding: "utf-8" }, (error) => {
//     if (error.errno == -4058) {
//         fs.mkdir("textos", (err) => {
//             if (err) console.log(error)
//             else console.log("aca podria reintentar escribir")
//         })
//     }
// })

// EL MODULO FS TIENE SU VERSION CON PROMESAS, USARLO SIEMPRE QUE SE
// PUEDA

// const file = await fsPromises.writeFile("saludo.txt", "hola chicos como estan (con promesas)", { encoding: "utf-8" });

// console.log(file);
// ESTAREMOS USANDO ESTE MÓDULO PARA HACER NUESTRAS PRIMERAS PERSISTENCIAS
// DE DATOS EN EL EJERCICIO PROPUESTO
