// CREAR APLICACION EXPRESS PARA CHAT DESDE CERO
import express from "express";
import { __dirname } from "./utils.js";
// IMPORTAMOS EL SOCKET.IO
import { Server } from "socket.io";
import viewsRouter from "./routes/views.router.js";
import { engine } from "express-handlebars";

const app = express();

app.use(express.static(__dirname + "/public"));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use("/", viewsRouter);

const httpServer = app.listen(3000, () => {
    console.log("server en puerto 3000");
});

const socketServer = new Server(httpServer);

socketServer.on("connection", (clientSocket) => {
    // console.log("se ha conectado un cliente", clientSocket.id);
    clientSocket.on("new-message", (message) => {
        socketServer.emit("send-message", { message, id: clientSocket.id }) //el server manda a todos
        // clientSocket.emit("send-message", message) //el server manda al emisor
        // clientSocket.broadcast.emit("send-message", message) //envia a todos MENOS al emisor
    })
    clientSocket.broadcast.emit("new-user-connected", clientSocket.id)
});