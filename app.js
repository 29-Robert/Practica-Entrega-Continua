const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo</title>
        </head>
        <body>
            <h1>¡Hola Mundo!</h1>
            <p>Aplicación web con Node.js y Docker.</p>
        </body>
        </html>
    `);
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Servidor iniciado en http://localhost:3000");
});
