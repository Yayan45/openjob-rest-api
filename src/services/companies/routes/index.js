const express = require("express");

const CompanyRepository = require("../repositories/company-repositories");

const CompanyController = require("../controllers/company-controllers");

const validate = require("../../../middlewares/validate");

const auth = require("../../../middlewares/auth");

const { CompanySchema } = require("../validator/schema");

const router = express.Router();

const repository = new CompanyRepository();

const controller = new CompanyController(repository);

router.post("/", auth, validate(CompanySchema), controller.postCompany);

router.get("/", controller.getCompanies);

router.get("/:id", controller.getCompanyById);

router.put("/:id", auth, validate(CompanySchema), controller.putCompany);

router.delete("/:id", auth, controller.deleteCompany);

module.exports = router;
