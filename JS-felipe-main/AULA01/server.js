import { createServer } from "node:http";
const server = createServer((req, res) => {
    res.writeHead(200, {"content-type": "text/plain'"});
    res.end("Ola mundo!\n");
});

server.listen(3000, "127.0.0.1",() => {
    console.log("Servidor rodando em http://127.0.0.1:3000");
});