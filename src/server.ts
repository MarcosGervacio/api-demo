import { crearApi } from "./api";

const puerto = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
  throw new Error("PORT debe ser un número entero entre 1 y 65535");
}
const servidor = crearApi();
servidor.listen(puerto, "0.0.0.0", () => {
  console.log("api-demo disponible en el puerto " + puerto);
});
process.once("SIGTERM", () => servidor.close());
process.once("SIGINT", () => servidor.close());
