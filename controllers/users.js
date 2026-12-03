const { pool } = require("../db");

async function getUsers(req, res) {
  try {
    const result = await pool.query(
      "SELECT id, email, username, created_at FROM users",
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Помилка бази даних" });
  }
}

async function getMe(req, res) {
  try {
    const data = await pool.query(
      "SELECT id, email, username, created_at FROM users WHERE id = $1",
      [req.userId],
    );

    const user = data.rows[0];

    if (!user) {
      return res.status(404).json({ error: "Користувача не знайдено" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Помилка сервера" });
  }
}

module.exports = { getUsers, getMe };
