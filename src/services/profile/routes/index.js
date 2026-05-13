const express = require("express");

const ProfileRepository = require("../repositories/profile-repositories");

const ProfileController = require("../controllers/profile-controllers");

const auth = require("../../../middlewares/auth");

const router = express.Router();

const repository = new ProfileRepository();

const controller = new ProfileController(repository);

router.get("/", auth, controller.getProfile);

router.get("/applications", auth, controller.getMyApplications);

router.get("/bookmarks", auth, controller.getMyBookmarks);

module.exports = router;
