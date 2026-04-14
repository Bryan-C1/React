import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

router.get("/detalle_ventas/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      p.nombre,
      p.precio,
      dv.cantidad,
      (p.precio * dv.cantidad) AS total
    FROM detalle_ventas dv
    JOIN productos p ON dv.id_producto = p.id_producto
    WHERE dv.id_venta = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

export default router;