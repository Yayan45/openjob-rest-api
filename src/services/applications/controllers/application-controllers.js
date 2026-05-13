class ApplicationController {
  constructor(repository) {
    this.repository = repository;

    this.postApplication = this.postApplication.bind(this);

    this.getApplications = this.getApplications.bind(this);

    this.getApplicationById = this.getApplicationById.bind(this);

    this.getApplicationsByUser = this.getApplicationsByUser.bind(this);

    this.getApplicationsByJob = this.getApplicationsByJob.bind(this);

    this.putApplication = this.putApplication.bind(this);

    this.deleteApplication = this.deleteApplication.bind(this);
  }

  async postApplication(req, res, next) {
    try {
      const application = await this.repository.addApplication(
        req.user.id,
        req.body,
      );

      return res.status(201).json({
        status: "success",
        data: application,
      });
    } catch (error) {
      next(error);
    }
  }

  async getApplications(req, res, next) {
    try {
      const applications = await this.repository.getApplications();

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

  async getApplicationById(req, res, next) {
    try {
      const application = await this.repository.getApplicationById(
        req.params.id,
      );

      return res.json({
        status: "success",
        data: application,
      });
    } catch (error) {
      next(error);
    }
  }

  async getApplicationsByUser(req, res, next) {
    try {
      const applications = await this.repository.getApplicationsByUser(
        req.params.userId,
      );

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

  async getApplicationsByJob(req, res, next) {
    try {
      const applications = await this.repository.getApplicationsByJob(
        req.params.jobId,
      );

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

  async putApplication(req, res, next) {
    try {
      await this.repository.updateApplicationById(req.params.id, req.body);

      return res.json({
        status: "success",
        message: "Application updated",
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteApplication(req, res, next) {
    try {
      await this.repository.deleteApplicationById(req.params.id);

      return res.json({
        status: "success",
        message: "Application deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ApplicationController;
