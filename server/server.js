import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors'
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const app = express();
const PORT = process.env.PORT || 8800;

/* Middleware */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);
app.use(express.json());

/* MySQL Pool */
const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "crud",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

/* Test DB Connection */
(async () => {
    try {
        const conn = await db.getConnection();
        console.log("MySQL connected");
        conn.release();
    } catch (err) {
        console.error("MySQL connection failed:", err.message);
    }
})();

/* Routes */
app.get("/", (req, res) => {
    res.json({ status: "API is running." });
});

/* Error Handler */
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal server error" });
});

app.get("/student", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM student");
        res.json(rows);
    } catch (err) {
        console.error("Query error:", err);
        res.status(500).json({ error: "Database error" });
    }
});

/* Start Server */
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});