const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class CompanyRepository {
  async addCompany({ name, location, description }) {
    const id = `company-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO companies
        VALUES($1, $2, $3, $4)
        RETURNING id
      `,
      values: [id, name, location, description],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getCompanies() {
    const query = {
      text: `
        SELECT *
        FROM companies
        ORDER BY created_at DESC
      `,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getCompanyById(id) {
    const query = {
      text: `
        SELECT *
        FROM companies
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Company not found");
    }

    return result.rows[0];
  }

  async updateCompanyById(id, { name, location, description }) {
    const query = {
      text: `
        UPDATE companies
        SET
          name = $1,
          location = $2,
          description = $3
        WHERE id = $4
        RETURNING id
      `,
      values: [name, location, description, id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Company not found");
    }
  }

  async deleteCompanyById(id) {
    const query = {
      text: `
        DELETE FROM companies
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Company not found");
    }
  }
}

module.exports = CompanyRepository;
