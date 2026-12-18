const { pool } = require("../db");
const upperFirstLetter = require("../helpers/upperFirstLetter");

async function saveSkills(req, res) {
  const hard = req.body.hard.map(upperFirstLetter);
  const soft = req.body.soft.map(upperFirstLetter);
  let client;

  try {
    client = await pool.connect();
    await client.query("BEGIN");

    await client.query("DELETE FROM skills WHERE user_id = $1", [req.userId]);

    for (const skill of hard) {
      await client.query(
        "INSERT INTO skills (user_id, name, category) VALUES ($1, $2, 'hard')",
        [req.userId, skill],
      );
    }

    for (const skill of soft) {
      await client.query(
        "INSERT INTO skills (user_id, name, category) VALUES ($1, $2, 'soft')",
        [req.userId, skill],
      );
    }

    await client.query("COMMIT");
    res.json({ hard, soft });
  } catch (err) {
    console.error(err);

    if (!client) {
      return res.status(500).json({ error: "Не вдалось підключитись до бази" });
    }

    await client.query("ROLLBACK");
    res.status(500).json({ error: "Помилка сервера" });
  } finally {
    if (!client) return;
    client.release();
  }
}

// async function getMySkills(req, res) {
//   try {
//     const data = await pool.query(
//       "SELECT name, category FROM skills WHERE user_id = $1 ORDER BY id",
//       [req.userId],
//     );

//     const hard = data.rows
//       .filter((s) => s.category === "hard")
//       .map((s) => s.name);
//     const soft = data.rows
//       .filter((s) => s.category === "soft")
//       .map((s) => s.name);

//     res.json({ hard, soft });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Помилка сервера" });
//   }
// }

module.exports = saveSkills;
