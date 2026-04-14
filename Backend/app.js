import express from "express";
import cors from "cors";
import clientesRoutes from "./routes/clientes.routes.js";
import loginRoutes from "./routes/loginRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/clientes", clientesRoutes);
app.use("/api", loginRoutes);

export default app;