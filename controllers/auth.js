const bcrypt = require("bcryptjs");
const { pool } = require("../db");

async function register(req, res) {
  try {
    const { email, username, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (email, username, password) VALUES ($1, $2, $3) RETURNING id, email, username, created_at",
      [email, username, hash],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.detail });
  }
}

module.exports = register;
