const express = require("express");

const multer = require("multer");

const auth = require("../../../middlewares/auth");

const DocumentRepository = require("../repositories/document-repositories");

const DocumentController = require("../controllers/document-controllers");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

const repository = new DocumentRepository();

const controller = new DocumentController(repository);

router.get("/documents", controller.getDocuments);

router.get("/documents/:id", controller.getDocumentById);

router.post(
  "/documents",
  auth,
  upload.single("document"),
  controller.postDocument,
);

router.delete("/documents/:id", auth, controller.deleteDocument);

module.exports = router;
