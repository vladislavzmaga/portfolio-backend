
const getUsers = require("./controllers/index")

const express = require("express");
const { pool } = require("./db");

const app = express();
app.use(express.json() );

app.get("/", (req, res) => {
  console.log("nvjitnbuirtnb");

  res.json({ message: "Сервер працює" });
});

const PORT = process.env.PORT || 4848;

app.get("/users", getUsers => {});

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
