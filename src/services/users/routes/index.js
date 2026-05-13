const express = require("express");

const UserRepository = require("../repositories/user-repositories");
const UserController = require("../controllers/user-controllers");

const validate = require("../../../middlewares/validate");

const { UserSchema } = require("../validator/schema");

const router = express.Router();

const repository = new UserRepository();

const controller = new UserController(repository);

router.post("/", validate(UserSchema), controller.postUser);

router.get("/:id", controller.getUserById);

module.exports = router;
