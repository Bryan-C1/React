import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

router.post("/login", (req, res) => {
  const { correo, password } = req.body;

  const sql = `
    SELECT * 
    FROM usuarios 
    WHERE LOWER(TRIM(correo)) = LOWER(TRIM(?)) 
    AND TRIM(password) = TRIM(?)
  `;

  db.query(sql, [correo, password], (err, result) => {
    if (err) return res.status(500).json({ error: "Error en servidor" });

    if (result.length > 0) {
      res.json({ success: true, user: result[0] });
    } else {
      res.status(401).json({ success: false, message: "Credenciales incorrectas" });
    }
  });
});

// 🆕 NUEVO: registro
router.post("/registro", (req, res) => {
  const { nombre, correo, password } = req.body;

  db.query("SELECT * FROM usuarios WHERE correo = ?", [correo], (err, result) => {
    if (err) return res.status(500).json({ error: "Error en servidor" });

    if (result.length > 0) {
      return res.json({ success: false, message: "El correo ya está registrado" });
    }

    db.query(
      "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)",
      [nombre, correo, password],
      (err) => {
        if (err) return res.status(500).json({ error: "Error al registrar" });
        res.json({ success: true });
      }
    );
  });
});

export default router;