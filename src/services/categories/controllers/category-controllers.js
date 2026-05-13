class CategoryController {
  constructor(repository) {
    this.repository = repository;

    this.postCategory = this.postCategory.bind(this);

    this.getCategories = this.getCategories.bind(this);

    this.getCategoryById = this.getCategoryById.bind(this);

    this.putCategory = this.putCategory.bind(this);

    this.deleteCategory = this.deleteCategory.bind(this);
  }

  async postCategory(req, res, next) {
    try {
      const category = await this.repository.addCategory(req.body);

      return res.status(201).json({
        status: "success",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCategories(req, res, next) {
    try {
      const categories = await this.repository.getCategories();

      return res.json({
        status: "success",
        data: {
          categories,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getCategoryById(req, res, next) {
    try {
      const category = await this.repository.getCategoryById(req.params.id);

      return res.json({
        status: "success",
        data: category,
      });
    } catch (error) {
      next(error);
    }
  }

  async putCategory(req, res, next) {
    try {
      await this.repository.updateCategoryById(req.params.id, req.body);

      return res.json({
        status: "success",
        message: "Category updated",
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      await this.repository.deleteCategoryById(req.params.id);

      return res.json({
        status: "success",
        message: "Category deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CategoryController;
