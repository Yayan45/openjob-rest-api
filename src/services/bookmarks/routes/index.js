const express = require("express");

const BookmarkRepository = require("../repositories/bookmark-repositories");

const BookmarkController = require("../controllers/bookmark-controllers");

const auth = require("../../../middlewares/auth");

const router = express.Router();

const repository = new BookmarkRepository();

const controller = new BookmarkController(repository);

router.post("/jobs/:jobId/bookmark", auth, controller.postBookmark);

router.get("/jobs/:jobId/bookmark/:id", auth, controller.getBookmarkById);

router.delete("/jobs/:jobId/bookmark", auth, controller.deleteBookmark);

router.get("/bookmarks", auth, controller.getBookmarks);

module.exports = router;
