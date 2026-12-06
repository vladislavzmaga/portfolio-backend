const Joi = require("joi");

const skillName = Joi.string().trim().min(1).max(50);

const skillsSchema = Joi.object({
  hard: Joi.array().items(skillName).max(50).required(),
  soft: Joi.array().items(skillName).max(50).required(),
});

module.exports = skillsSchema;
