const { pool } = require("../db");

async function getUsers(req, res) {
  console.log("nvcjnvujenvkujwenbvi");
  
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

module.exports = { getUsers };
