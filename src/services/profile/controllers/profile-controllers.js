class ProfileController {
  constructor(repository) {
    this.repository = repository;

    this.getProfile = this.getProfile.bind(this);

    this.getMyApplications = this.getMyApplications.bind(this);

    this.getMyBookmarks = this.getMyBookmarks.bind(this);
  }

  async getProfile(req, res, next) {
    try {
      const profile = await this.repository.getProfile(req.user.id);

      return res.json({
        status: "success",
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyApplications(req, res, next) {
    try {
      const applications = await this.repository.getMyApplications(req.user.id);

      return res.json({
        status: "success",
        data: {
          applications,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyBookmarks(req, res, next) {
    try {
      const bookmarks = await this.repository.getMyBookmarks(req.user.id);

      return res.json({
        status: "success",
        data: {
          bookmarks,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ProfileController;
