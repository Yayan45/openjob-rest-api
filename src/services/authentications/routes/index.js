const express = require("express");

const UserRepository = require("../../users/repositories/user-repositories");

const AuthenticationRepository = require("../repositories/authentication-repositories");

const AuthenticationController = require("../controllers/authentication-controllers");

const validate = require("../../../middlewares/validate");
const auth = require("../../../middlewares/auth");

const { LoginSchema, RefreshTokenSchema } = require("../validator/schema");

const router = express.Router();

const userRepository = new UserRepository();

const authenticationRepository = new AuthenticationRepository();

const controller = new AuthenticationController(
  userRepository,
  authenticationRepository,
);

router.post("/", validate(LoginSchema), controller.postAuthentication);

router.put("/", validate(RefreshTokenSchema), controller.putAuthentication);

router.delete("/", auth, controller.deleteAuthentication);

module.exports = router;
