import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

router.get("/clientes", (req, res) => {
  const sql = "SELECT * FROM clientes";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error en la consulta" });
    }

    res.json(result);
  });
});

router.post("/clientes", (req, res) => {
  console.log("BODY:", req.body);

  const { nombre, apellido, telefono, correo } = req.body;

  const sql = "INSERT INTO clientes (nombre, apellido, telefono, correo) VALUES (?, ?, ?, ?)";

  db.query(sql, [nombre, apellido, telefono, correo], (err, result) => {
    if (err) {
      console.error("ERROR MYSQL:", err); // 👈 IMPORTANTE
      return res.status(500).json({ error: err.sqlMessage });
    }

    res.json({ message: "Cliente creado", id: result.insertId });
  });
});

router.put("/clientes/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, telefono, correo } = req.body;

  const sql = "UPDATE clientes SET nombre=?, apellido=?, telefono=?, correo=? WHERE id_cliente=?";

  db.query(sql, [nombre, apellido, telefono, correo, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al actualizar" });
    }

    res.json({ message: "Cliente actualizado" });
  });
});


router.delete("/clientes/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM clientes WHERE id_cliente=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al eliminar" });
    }

    res.json({ message: "Cliente eliminado" });
  });
});

export default router;