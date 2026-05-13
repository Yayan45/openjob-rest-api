const Joi = require("joi");

const CreateApplicationSchema = Joi.object({
  job_id: Joi.string().required(),

  cover_letter: Joi.string().allow("").optional(),

  status: Joi.string().optional(),
}).unknown();

const UpdateApplicationSchema = Joi.object({
  job_id: Joi.string(),

  cover_letter: Joi.string().allow(""),

  status: Joi.string(),
}).unknown();

module.exports = {
  CreateApplicationSchema,
  UpdateApplicationSchema,
};
