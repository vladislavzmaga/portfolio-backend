const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  const token = header.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Потрібна авторизація" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Недійсний або прострочений токен" });
  }
}

module.exports = requireAuth;
