import express from "express";
import fs from "fs";

class UsersManager {
    constructor(path) {
        if (!fs.existsSync(path)) {
            fs.writeFileSync(path, "[]");
            this.path = path;
        }
        this.path = path;
    }

    getAllUsers() {
        let users = fs.readFileSync(this.path, "utf-8");
        users = JSON.parse(users);
        return users;
    }

    createUser(user) {
        let users = this.getAllUsers();
        users.push(user);
        fs.writeFileSync(this.path, JSON.stringify(users));
        return users;
    }

    getUserById(id) {
        return fs.readFileSync(this.path, "utf-8").find(user => user.id === id);
    }

    updateUser(id, user) {
        fs.writeFileSync(this.path, JSON.stringify(user));
    }

    deleteUser(id) {
        fs.writeFileSync(this.path, JSON.stringify(user));
    }
}

const app = express();

// 4 verbos HTTP
// get, post, put, delete => CRUD
// create, read, update, delete

// app.get("/", async (req, res) => {
//     res.status(201).send("hola, la peticion respondio bien")
// });

// UN ENDPOINT PARA CADA TIPO DE RECURSO

app.use((req, res, next) => {
    req.usersManager = new UsersManager("./users.json");
    next();
});

app.get("/api/users",
    (req, res, next) => {
        res.saludo = "hola";
        next();
    },
    async (req, res, next) => {
        // obtengo todos los usuarios
        try {
            const users = req.usersManager.getAllUsers();
            console.log(res.saludo);
            res.json(users);
        } catch (error) {
            next(error);
        }
    });

app.use(express.json(),
    express.urlencoded({ extended: true })
);

app.post("/api/users", async (req, res) => {
    // creo un usuario
    const user = req.body;
    const users = req.usersManager.createUser(user);
    res.json(users);
});

app.put("/api/users", async (req, res) => {
    // actualizo un usuario
});

app.delete("/api/users", async (req, res) => {
    // borro un usuario
});

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});