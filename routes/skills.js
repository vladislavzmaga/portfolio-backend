const express = require("express");
const { saveSkills, getMySkills } = require("../controllers/skills");
const requireAuth = require("../middleware/requireAuth");
const validate = require("../middleware/validate");
const skillsSchema = require("../validators/skills");

const router = express.Router();

router.get("/me", requireAuth, getMySkills);
router.put("/", requireAuth, validate(skillsSchema), saveSkills);

module.exports = router;
