import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// 🔄 OBTENER PRODUCTOS
router.get("/productos", (req, res) => {
  const sql = "SELECT * FROM productos";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error en la consulta" });
    }

    res.json(result);
  });
});

// ➕ CREAR PRODUCTO
router.post("/productos", (req, res) => {
  const { nombre, precio, tipo, descripcion } = req.body;

  const sql = "INSERT INTO productos (nombre, precio, tipo, descripcion) VALUES (?, ?, ?, ?)";

  db.query(sql, [nombre, precio, tipo, descripcion], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al crear producto" });
    }

    res.json({ message: "Producto creado", id: result.insertId });
  });
});

// ✏️ ACTUALIZAR PRODUCTO
router.put("/productos/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, precio, tipo, descripcion } = req.body;

  const sql = "UPDATE productos SET nombre=?, precio=?, tipo=?, descripcion=? WHERE id_producto=?";

  db.query(sql, [nombre, precio, tipo, descripcion, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al actualizar" });
    }

    res.json({ message: "Producto actualizado" });
  });
});

// 🗑 ELIMINAR PRODUCTO
router.delete("/productos/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM productos WHERE id_producto=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al eliminar" });
    }

    res.json({ message: "Producto eliminado" });
  });
});

export default router;