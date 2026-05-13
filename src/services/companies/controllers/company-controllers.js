class CompanyController {
  constructor(repository) {
    this.repository = repository;

    this.postCompany = this.postCompany.bind(this);

    this.getCompanies = this.getCompanies.bind(this);

    this.getCompanyById = this.getCompanyById.bind(this);

    this.putCompany = this.putCompany.bind(this);

    this.deleteCompany = this.deleteCompany.bind(this);
  }

  async postCompany(req, res, next) {
    try {
      const company = await this.repository.addCompany(req.body);

      return res.status(201).json({
        status: "success",
        data: company,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCompanies(req, res, next) {
    try {
      const companies = await this.repository.getCompanies();

      return res.json({
        status: "success",
        data: {
          companies,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getCompanyById(req, res, next) {
    try {
      const company = await this.repository.getCompanyById(req.params.id);

      return res.json({
        status: "success",
        data: company,
      });
    } catch (error) {
      next(error);
    }
  }

  async putCompany(req, res, next) {
    try {
      await this.repository.updateCompanyById(req.params.id, req.body);

      return res.json({
        status: "success",
        message: "Company updated",
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCompany(req, res, next) {
    try {
      await this.repository.deleteCompanyById(req.params.id);

      return res.json({
        status: "success",
        message: "Company deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CompanyController;
