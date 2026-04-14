import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "Bryan",
  password: "123456789",
  database: "ventas"
});

db.connect((err) => {
  if (err) {
    console.log("❌ Error de conexión:", err);
  } else {
    console.log("✅ Conectado a MySQL");
  }
});