// SI EL TIPO DE PROYECTO USA COMMON, CUANDO IMPORTEMOS Y EXPORTEMOS
// MÓDULOS USAREMOS UNA FUNCION LLAMADA "require"
// EN CAMBIO, SI USAMOS MODULE, IMPORTAMOS CON LA PALABRA RESERVADA
// "import".

// VAMOS A ESTRA TRABAJANDO CON EL SISTEMA DE ARCHIVOS, ASÍ QUE
// IMPORTAREMOS EL MÓDULO NATIVO "fs" (FILE SYSTEM)

// ------------------------
// // ASÍ SE HARÍA EN COMMON
// const fs = require("fs");
// ------------------------
// // ASI SE HARÍA EN MODULE
// import fs from "fs";

// ------------------------
// VEREMOS ALTERNATIVAS SOBRE IMPORTAR Y EXPORTAR FUNCIONALIDADES
// A LO LARGO DEL CURSO, ASI COMO LOS IMPORTS DINÁMICOS

// const operaciones = require("./5-modulos-propios");
// console.log(operaciones.sumar(1, 3));

// const { sumar } = require("./5-modulos-propios")
// console.log(sumar(1, 3));

// import operaciones from "./5-modulos-propios.js";
// import { sumar } from "./5-modulos-propios.js";

// console.log(operaciones.sumar(1, 3));
// console.log(sumar(1, 3));

