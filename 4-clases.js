// CLASE QUE PERMITE HACER LAS 4 OPERACIONES MATEMÁTICAS BÁSICAS
class Operaciones{
    numero = 3; //propiedad
    sumar(num){ //metodo
        console.log(this.numero + num)
    }
}

const instancia1 = new Operaciones();
const instancia2 = new Operaciones();
instancia1.sumar(3);
instancia2.sumar(1);

// INSTANCIA DE CLASE
// la clase es una "plantilla" para crear objetos con las mismas 
// propiedades y métodos, y se instancian con la palabra "new"

// EJEMPLO DE HERENCIA DE CLASES
// cuando una clase hereda de otra (clase hija), adquiere 
// automáticamente las propiedades de la otra clase (clase padre)

class Persona{
    constructor(nombre, aNacimiento, dni){
        this.nombre = nombre;
        this.aNacimiento = aNacimiento;
        this.dni = dni;
    }
    hablar(){

    }
    caminar(){

    }
    comer(){

    }
}

const persona1 = new Persona("Maxi", 1989, 34000000);
const persona2 = new Persona("Laura", 2000, 44000000);

console.log(persona1.nombre);
console.log(persona2.nombre);

// Empleado puede acceder a las props y metodos de Persona
class Empleado extends Persona{
    constructor(nombre, aNacimiento, dni, empleo){
        super(nombre, aNacimiento,dni);//llama al constructor de Persona
        this.empleo = empleo;
    }

    trabajar(){

    }
}

const empleado = new Empleado("Maxi", 1989, 34000000, "profesor");