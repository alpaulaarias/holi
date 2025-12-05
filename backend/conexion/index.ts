import cors from "cors";
import express from "express";
import { Pool } from "pg";

const app = express();
app.use(cors());
app.use(express.json());

// 🔵 CONEXIÓN A POSTGRES
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "carpirito",
  password: "123",
  port: 5432,
});

// Confirmación de conexión
pool.connect()
  .then(() => console.log("📌 PostgreSQL conectado correctamente"))
  .catch((err) => console.error("❌ Error conectando a Postgres:", err));


// ===================================================
// ✅ 1. Registrar usuario
// ===================================================
app.post("/api/users", async (req, res) => {
  try {
    const { first_name, last_name, cedula, email } = req.body;

    if (!first_name || !last_name || !cedula || !email) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const result = await pool.query(
      `INSERT INTO users (first_name, last_name, cedula, email)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [first_name, last_name, cedula, email]
    );

    res.json({ id: result.rows[0].id });
  } catch (error) {
    console.error("❌ Error registrando usuario:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});


// ===================================================
// ✅ 2. Obtener usuario por CÉDULA o ID del QR
// ===================================================
app.post("/api/qr/scan", async (req, res) => {
  try {
    const { id, cedula } = req.body;

    if (!id || !cedula) {
      return res.status(400).json({ error: "Faltan datos del QR" });
    }

    const result = await pool.query(
      `SELECT id, first_name, last_name, email, cedula
       FROM users
       WHERE id = $1 AND cedula = $2`,
      [id, cedula]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ Error buscando datos del QR:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});


// ===================================================
// ✅ 3. Registrar asistencia
// ===================================================
app.post("/api/attendance", async (req, res) => {
  try {
    const { user_id, device_info } = req.body;

    if (!user_id || !device_info) {
      return res.status(400).json({ error: "Datos incompletos" });
    }

    const result = await pool.query(
      `INSERT INTO attendance (user_id, device_info)
       VALUES ($1, $2)
       RETURNING id, created_at`,
      [user_id, device_info]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("❌ Error registrando asistencia:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
});


// ===================================================
// 🚀 Servidor
// ===================================================
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});

export {};
