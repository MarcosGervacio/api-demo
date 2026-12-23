import { createServer, type Server } from "node:http";

export function crearApi(): Server {
  return createServer((req, res) => {
    const ruta = (req.url ?? "/").split("?")[0];
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      res.writeHead(405).end(JSON.stringify({ error: "Método no permitido" }));
    } else if (ruta === "/health") {
      res.writeHead(200).end(JSON.stringify({ status: "ok" }));
    } else if (ruta === "/") {
      res.writeHead(200).end(JSON.stringify({ servicio: "api-demo", estado: "activo" }));
    } else {
      res.writeHead(404).end(JSON.stringify({ error: "Ruta inexistente" }));
    }
  });
}
