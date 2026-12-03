const express = require("express");
const { getUsers, getMe } = require("../controllers/users");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.get("/", getUsers);
router.get("/me", requireAuth, getMe);

module.exports = router;
