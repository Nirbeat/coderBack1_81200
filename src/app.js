// CREAR APLICACION EXPRESS PARA CHAT DESDE CERO
import express from "express";
import { __dirname } from "./utils.js";
// IMPORTAMOS EL SOCKET.IO
import viewsRouter from "./routes/views.router.js";
import { engine } from "express-handlebars";
const app = express();

app.use(express.static(__dirname + "/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use("/", viewsRouter);

app.listen(3000, () => {
    console.log("server en puerto 3000");
});