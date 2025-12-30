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

app.post("/student", async (req, res) => {
    try {
        const { name, course, email, phone } = req.body;

        const sql = "INSERT INTO student (name, course, email, phone) VALUES (?, ?, ?, ?)";

        const [result] = await db.execute(sql, [
            name,
            course,
            email,
            phone
        ]);

        res.status(201).json({
            message: "Student created successfully",
            studentId: result.insertId
        });
        
    } catch (err) {
        console.error("Insert error:", err);
        res.status(500).json({
            message: "Failed to create student"
        });
    }
});

app.get("/read/:id", async (req, res) => {
    try {
        const studentId = Number(req.params.id);

        if (isNaN(studentId)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const sql = "SELECT * FROM student WHERE id = ?";
        const [[student]] = await db.execute(sql, [studentId]);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json(student);
    } catch (err) {
        console.error("Query error:", err);
        res.status(500).json({ message: "Database error" });
    }
});

app.put("/student/:id", async (req, res) => {
    try {
        const studentId = Number(req.params.id);
        const { name, course, email, phone } = req.body;

        if (isNaN(studentId)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const sql = `
            UPDATE student
            SET name = ?, course = ?, email = ?, phone = ?
            WHERE id = ?
        `;

        const [result] = await db.execute(sql, [
            name,
            course,
            email,
            phone,
            studentId
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully" });

    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json({ message: "Failed to update student" });
    }
});


/* Start Server */
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});