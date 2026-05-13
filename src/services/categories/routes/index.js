const express = require("express");

const CategoryRepository = require("../repositories/category-repositories");

const CategoryController = require("../controllers/category-controllers");

const validate = require("../../../middlewares/validate");

const auth = require("../../../middlewares/auth");

const { CategorySchema } = require("../validator/schema");

const router = express.Router();

const repository = new CategoryRepository();

const controller = new CategoryController(repository);

router.post("/", auth, validate(CategorySchema), controller.postCategory);

router.get("/", controller.getCategories);

router.get("/:id", controller.getCategoryById);

router.put("/:id", auth, validate(CategorySchema), controller.putCategory);

router.delete("/:id", auth, controller.deleteCategory);

module.exports = router;
