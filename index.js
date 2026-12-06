require("dotenv").config();
const express = require("express");
const { pool } = require("./db");
const usersRoutes = require("./routes/users");
const authRoutes = require("./routes/auth");
const skillsRoutes = require("./routes/skills");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Сервер працює" });
});

app.use("/users", usersRoutes);

app.use("/auth", authRoutes);

app.use("/skills", skillsRoutes);

const PORT = process.env.PORT || 4848;

async function start() {
  try {
    await pool.query("SELECT NOW()");
    console.log("База даних підключена");

    app.listen(PORT, () => {
      console.log(`Сервер запущено на http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Не вдалось підключитись до бази:", err.message);
    process.exit(1);
  }
}

start();
