import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// LISTAR COMPRAS
router.get("/compras", (req, res) => {
  const sql = `
    SELECT c.id_compra, c.fecha, c.total, c.id_proveedor, p.nombre AS proveedor
    FROM compras c
    JOIN proveedores p ON c.id_proveedor = p.id_proveedor
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// CREAR COMPRA
router.post("/compras", (req, res) => {
  const { proveedor_id, fecha, detalles } = req.body;

  db.query(
    "INSERT INTO compras (id_proveedor, fecha, total) VALUES (?, ?, 0)",
    [proveedor_id, fecha],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const compraId = result.insertId;
      let completados = 0;
      let total = 0;

      if (detalles.length === 0) return res.json({ message: "Compra guardada correctamente" });

      detalles.forEach((item) => {
        const subtotal = Number(item.cantidad) * Number(item.precio);
        total += subtotal;

        db.query(
          "INSERT INTO detalle_compra (id_compra, id_producto, cantidad) VALUES (?, ?, ?)",
          [compraId, item.producto_id, item.cantidad],
          (err2) => {
            if (err2) console.error(err2);
            completados++;
            if (completados === detalles.length) {
              db.query(
                "UPDATE compras SET total = ? WHERE id_compra = ?",
                [total, compraId],
                () => res.json({ message: "Compra guardada correctamente" })
              );
            }
          }
        );
      });
    }
  );
});

// ACTUALIZAR COMPRA
router.put("/compras/:id", (req, res) => {
  const { id } = req.params;
  const { proveedor_id, fecha, detalles } = req.body;

  db.query(
    "UPDATE compras SET id_proveedor = ?, fecha = ? WHERE id_compra = ?",
    [proveedor_id, fecha, id],
    (err) => {
      if (err) return res.status(500).json(err);

      db.query("DELETE FROM detalle_compra WHERE id_compra = ?", [id], (err2) => {
        if (err2) return res.status(500).json(err2);

        if (!detalles || detalles.length === 0)
          return res.json({ message: "Compra actualizada correctamente" });

        let completados = 0;
        let total = 0;

        detalles.forEach((item) => {
          const subtotal = Number(item.cantidad) * Number(item.precio);
          total += subtotal;

          db.query(
            "INSERT INTO detalle_compra (id_compra, id_producto, cantidad) VALUES (?, ?, ?)",
            [id, item.producto_id, item.cantidad],
            (err3) => {
              if (err3) console.error(err3);
              completados++;
              if (completados === detalles.length) {
                db.query(
                  "UPDATE compras SET total = ? WHERE id_compra = ?",
                  [total, id],
                  () => res.json({ message: "Compra actualizada correctamente" })
                );
              }
            }
          );
        });
      });
    }
  );
});

// ELIMINAR COMPRA
router.delete("/compras/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM detalle_compra WHERE id_compra = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    db.query("DELETE FROM compras WHERE id_compra = ?", [id], (err2) => {
      if (err2) return res.status(500).json(err2);
      res.json({ message: "Compra eliminada correctamente" });
    });
  });
});

export default router;