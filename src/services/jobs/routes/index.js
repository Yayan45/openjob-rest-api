const express = require("express");

const JobRepository = require("../repositories/job-repositories");

const JobController = require("../controllers/jobs-controllers");

const validate = require("../../../middlewares/validate");

const auth = require("../../../middlewares/auth");

const { CreateJobSchema, UpdateJobSchema } = require("../validator/schema");

const router = express.Router();

const repository = new JobRepository();

const controller = new JobController(repository);

router.post("/", auth, validate(CreateJobSchema), controller.postJob);

router.get("/", controller.getJobs);

router.get("/company/:companyId", controller.getJobsByCompany);

router.get("/category/:categoryId", controller.getJobsByCategory);

router.get("/:id", controller.getJobById);

router.put("/:id", auth, validate(UpdateJobSchema), controller.putJob);

router.delete("/:id", auth, controller.deleteJob);

module.exports = router;
