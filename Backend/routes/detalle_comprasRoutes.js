import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

router.get("/detalle_compras/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT 
      d.id_producto,
      pr.nombre AS producto,
      pr.precio,
      d.cantidad,
      (pr.precio * d.cantidad) AS subtotal
    FROM detalle_compra d
    JOIN productos pr ON d.id_producto = pr.id_producto
    WHERE d.id_compra = ?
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