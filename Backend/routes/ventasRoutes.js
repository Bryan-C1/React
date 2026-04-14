import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// 🔄 OBTENER VENTAS (CON NOMBRE DEL CLIENTE)
router.get("/ventas", (req, res) => {
  const sql = `
    SELECT 
      v.id_venta,
      v.id_cliente,
      v.fecha,
      v.total,
      c.nombre AS nombre_cliente
    FROM ventas v
    JOIN clientes c ON v.id_cliente = c.id_cliente
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error en la consulta" });
    }

    res.json(result);
  });
});

// ➕ CREAR VENTA
router.post("/ventas", (req, res) => {
  const { id_cliente, fecha, total } = req.body;

  const sql = "INSERT INTO ventas (id_cliente, fecha, total) VALUES (?, ?, ?)";

  db.query(sql, [id_cliente, fecha, total], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al crear venta" });
    }

    res.json({ message: "Venta creada", id: result.insertId });
  });
});

// ✏️ ACTUALIZAR VENTA
router.put("/ventas/:id", (req, res) => {
  const { id } = req.params;
  const { id_cliente, fecha, total } = req.body;

  const sql = `
    UPDATE ventas 
    SET id_cliente=?, fecha=?, total=? 
    WHERE id_venta=?
  `;

  db.query(sql, [id_cliente, fecha, total, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al actualizar venta" });
    }

    res.json({ message: "Venta actualizada" });
  });
});

// 🗑 ELIMINAR VENTA
router.delete("/ventas/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM ventas WHERE id_venta=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al eliminar venta" });
    }

    res.json({ message: "Venta eliminada" });
  });
});

export default router;