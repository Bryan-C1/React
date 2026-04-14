import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/db.js";

import clientesRoutes from "./routes/clientesRoutes.js";
import productosRoutes from "./routes/productosRoutes.js";
import ventasRoutes from "./routes/ventasRoutes.js"; // ✅ NUEVO
import comprasRoutes from "./routes/comprasRoutes.js";
import proveedorRoutes from "./routes/proveedorRoutes.js";
import loginRoutes from "./routes/loginRoutes.js";
import detalleVentasRoutes from "./routes/detalle_ventasRoutes.js";
import detalleComprasRoutes from "./routes/detalle_ComprasRoutes.js";
import DashboardRoutes from "./routes/dashboardRoutes.js";



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 👇 RUTAS
app.use("/api", clientesRoutes);
app.use("/api", productosRoutes);
app.use("/api", ventasRoutes); // ✅ NUEVO
app.use("/api", comprasRoutes);
app.use("/api", proveedorRoutes);
app.use("/api", loginRoutes);
app.use("/api", detalleVentasRoutes);
app.use("/api", detalleComprasRoutes);
app.use("/api", DashboardRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT);
});