const express = require("express");
const register = require("../controllers/auth");
const validate = require("../middleware/validate");
const registerSchema = require("../validators/auth");

const router = express.Router();

router.post("/register", validate(registerSchema), register);

module.exports = router;
