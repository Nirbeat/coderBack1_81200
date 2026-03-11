// CREAMOS UN SERVER SENCILLO CON EL MODULO NATIVO HTTP
import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" })
    res.end("hola chicos");
});

server.listen(2808, () => {
    console.log("server levantado en puerto 3000");
});