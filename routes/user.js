const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const validate = require("../middleware/validate");
const skillsSchema = require("../validators/skills");
const getMe = require("../controllers/users");
const saveSkills = require("../controllers/skills");

const router = express.Router();

router.use(requireAuth);

router.get("/", getMe);
router.put("/skills", validate(skillsSchema), saveSkills);

module.exports = router;
