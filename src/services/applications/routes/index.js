const express = require("express");

const ApplicationRepository = require("../repositories/application-repositories");

const ApplicationController = require("../controllers/application-controllers");

const validate = require("../../../middlewares/validate");

const auth = require("../../../middlewares/auth");

const {
  CreateApplicationSchema,
  UpdateApplicationSchema,
} = require("../validator/schema");

const router = express.Router();

const repository = new ApplicationRepository();

const controller = new ApplicationController(repository);

router.post(
  "/",
  auth,
  validate(CreateApplicationSchema),
  controller.postApplication,
);

router.get("/", auth, controller.getApplications);

router.get("/user/:userId", auth, controller.getApplicationsByUser);

router.get("/job/:jobId", auth, controller.getApplicationsByJob);

router.get("/:id", auth, controller.getApplicationById);

router.put(
  "/:id",
  auth,
  validate(UpdateApplicationSchema),
  controller.putApplication,
);

router.delete("/:id", auth, controller.deleteApplication);

module.exports = router;
