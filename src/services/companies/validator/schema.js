const Joi = require("joi");

const CompanySchema = Joi.object({
  name: Joi.string().required(),

  location: Joi.string().required(),

  description: Joi.string().allow("").optional(),
});

module.exports = {
  CompanySchema,
};
