import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

router.get("/dashboard", (req, res) => {
  const resultado = {};
  let completados = 0;

  const queries = {
    productos: "SELECT COUNT(*) AS total FROM productos",
    ventas:    "SELECT COUNT(*) AS total FROM ventas",
    compras:   "SELECT COUNT(*) AS total FROM compras",
    egresos:   "SELECT COALESCE(SUM(total), 0) AS total FROM compras",
  };

  const keys = Object.keys(queries);

  keys.forEach((key) => {
    db.query(queries[key], (err, rows) => {
      if (err) return res.status(500).json(err);
      resultado[key] = Number(rows[0].total);
      completados++;
      if (completados === keys.length) {
        res.json(resultado);
      }
    });
  });
});

// Ventas por mes para la gráfica
router.get("/dashboard/ventas-mes", (req, res) => {
  const sql = `
    SELECT 
      MONTH(fecha) AS mes,
      COUNT(*) AS total
    FROM ventas
    WHERE YEAR(fecha) = YEAR(CURDATE())
    GROUP BY MONTH(fecha)
    ORDER BY mes
  `;
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

export default router;