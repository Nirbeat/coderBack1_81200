// CREAR UNA ENTIDAD QUE PERMITA HACER LAS OPERACIONES DE CREAR
// Y LEER REGISTROS DE USUARIOS EN UN ARCHIVO JSON
import fsPromises from "fs/promises";
import fs from "fs";

class UserManager {

    constructor() {
        if (!fs.existsSync("users.json")) {
            fs.writeFileSync("users.json", JSON.stringify([]), { encoding: "utf-8" })
        }
    }

    async addUser(user) {
        let users = await fsPromises.readFile("users.json", { encoding: "utf-8" });

        users = JSON.parse(users);
        users.push(user);

        await fsPromises.writeFile("users.json", JSON.stringify(users), { encoding: "utf-8" });
    }

    async getUsers() {
        return await fsPromises.readFile("users.json", { encoding: "utf-8" })
    }
}

new UserManager().addUser({
    nombre: "Juan",
    apellido: "Bagnardi"
})

console.log(await new UserManager().getUsers())