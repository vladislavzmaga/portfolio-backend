const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
const { pool } = require("../db");
const createToken = require("../helpers/token");

async function register(req, res) {
  try {
    const { email, username, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const data = await pool.query(
      "INSERT INTO users (email, username, password) VALUES ($1, $2, $3) RETURNING id, email, username, created_at",
      [email, username, hash],
    );

    const user = data.rows[0];
    const token = createToken(user.id);

    res.status(201).json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.detail, });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const data = await pool.query(
      "SELECT id, email, username, password FROM users WHERE email = $1",
      [email],
    );
    // console.log(data.rows);

    const user = data.rows[0];

    if (!user) {
      return res.status(401).json({ error: "Невірний email або пароль" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: "Невірний email або пароль" });
    }

    const token = createToken(user.id);

    res.json({
      token,
      user: { id: user.id, email: user.email, username: user.username },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Помилка сервера" });
  }
}

module.exports = { register, login };
