class UserController {
  constructor(repository) {
    this.repository = repository;

    this.postUser = this.postUser.bind(this);
    this.getUserById = this.getUserById.bind(this);
  }

  async postUser(req, res, next) {
    try {
      const user = await this.repository.addUser(req.body);

      return res.status(201).json({
        status: "success",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await this.repository.getUserById(req.params.id);

      return res.json({
        status: "success",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
