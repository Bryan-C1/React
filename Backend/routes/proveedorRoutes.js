import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// 🔄 OBTENER PROVEEDORES
router.get("/proveedores", (req, res) => {
  const sql = "SELECT * FROM proveedores";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error en la consulta" });
    }

    res.json(result);
  });
});

// ➕ CREAR PROVEEDOR
router.post("/proveedores", (req, res) => {
  const { nombre, apellido, correo, direccion, telefono } = req.body;

  const sql = `
    INSERT INTO proveedores 
    (nombre, apellido, correo, direccion, telefono) 
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nombre, apellido, correo, direccion, telefono],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Error al crear proveedor" });
      }

      res.json({ message: "Proveedor creado", id: result.insertId });
    }
  );
});

// ✏️ ACTUALIZAR PROVEEDOR
router.put("/proveedores/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, correo, direccion, telefono } = req.body;

  const sql = `
    UPDATE proveedores 
    SET nombre=?, apellido=?, correo=?, direccion=?, telefono=? 
    WHERE id_proveedor=?
  `;

  db.query(
    sql,
    [nombre, apellido, correo, direccion, telefono, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Error al actualizar proveedor" });
      }

      res.json({ message: "Proveedor actualizado" });
    }
  );
});

// 🗑 ELIMINAR PROVEEDOR
router.delete("/proveedores/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM proveedores WHERE id_proveedor=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al eliminar proveedor" });
    }

    res.json({ message: "Proveedor eliminado" });
  });
});

export default router;