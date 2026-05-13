class JobController {
  constructor(repository) {
    this.repository = repository;

    this.postJob = this.postJob.bind(this);

    this.getJobs = this.getJobs.bind(this);

    this.getJobById = this.getJobById.bind(this);

    this.getJobsByCompany = this.getJobsByCompany.bind(this);

    this.getJobsByCategory = this.getJobsByCategory.bind(this);

    this.putJob = this.putJob.bind(this);

    this.deleteJob = this.deleteJob.bind(this);
  }

  async postJob(req, res, next) {
    try {
      const job = await this.repository.addJob(req.body);

      return res.status(201).json({
        status: "success",
        data: job,
      });
    } catch (error) {
      next(error);
    }
  }

  async getJobs(req, res, next) {
    try {
      const jobs = await this.repository.getJobs({
        title: req.query.title,
        companyName: req.query["company-name"],
      });

      return res.json({
        status: "success",
        data: {
          jobs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getJobById(req, res, next) {
    try {
      const job = await this.repository.getJobById(req.params.id);

      return res.json({
        status: "success",
        data: job,
      });
    } catch (error) {
      next(error);
    }
  }

  async getJobsByCompany(req, res, next) {
    try {
      const jobs = await this.repository.getJobsByCompany(req.params.companyId);

      return res.json({
        status: "success",
        data: {
          jobs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getJobsByCategory(req, res, next) {
    try {
      const jobs = await this.repository.getJobsByCategory(
        req.params.categoryId,
      );

      return res.json({
        status: "success",
        data: {
          jobs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putJob(req, res, next) {
    try {
      await this.repository.updateJobById(req.params.id, req.body);

      return res.json({
        status: "success",
        message: "Job updated",
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteJob(req, res, next) {
    try {
      await this.repository.deleteJobById(req.params.id);

      return res.json({
        status: "success",
        message: "Job deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = JobController;
