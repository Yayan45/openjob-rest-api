const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class JobRepository {
  async addJob(payload) {
    const {
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    } = payload;

    const id = `job-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO jobs(
          id,
          company_id,
          category_id,
          title,
          description,
          job_type,
          experience_level,
          location_type,
          location_city,
          salary_min,
          salary_max,
          is_salary_visible,
          status
        )
        VALUES(
          $1,$2,$3,$4,$5,$6,
          $7,$8,$9,$10,$11,
          $12,$13
        )
        RETURNING id
      `,
      values: [
        id,
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
      ],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getJobs(filters) {
    const { title, companyName } = filters;

    let queryText = `
      SELECT
        jobs.*,
        companies.name AS company_name,
        categories.name AS category_name
      FROM jobs
      JOIN companies
        ON jobs.company_id = companies.id
      JOIN categories
        ON jobs.category_id = categories.id
    `;

    const values = [];

    if (title) {
      values.push(`%${title}%`);

      queryText += `
        WHERE jobs.title ILIKE $1
      `;
    }

    if (companyName) {
      values.push(`%${companyName}%`);

      if (title) {
        queryText += `
          AND companies.name ILIKE $2
        `;
      } else {
        queryText += `
          WHERE companies.name ILIKE $1
        `;
      }
    }

    queryText += `
      ORDER BY jobs.created_at DESC
    `;

    const result = await pool.query({
      text: queryText,
      values,
    });

    return result.rows;
  }

  async getJobById(id) {
    const query = {
      text: `
        SELECT
          jobs.*,
          companies.name AS company_name,
          categories.name AS category_name
        FROM jobs
        JOIN companies
          ON jobs.company_id = companies.id
        JOIN categories
          ON jobs.category_id = categories.id
        WHERE jobs.id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Job not found");
    }

    return result.rows[0];
  }

  async getJobsByCompany(companyId) {
    const query = {
      text: `
        SELECT *
        FROM jobs
        WHERE company_id = $1
      `,
      values: [companyId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getJobsByCategory(categoryId) {
    const query = {
      text: `
        SELECT *
        FROM jobs
        WHERE category_id = $1
      `,
      values: [categoryId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async updateJobById(id, payload) {
    const currentJob = await this.getJobById(id);

    const updatedJob = {
      company_id: payload.company_id ?? currentJob.company_id,

      category_id: payload.category_id ?? currentJob.category_id,

      title: payload.title ?? currentJob.title,

      description: payload.description ?? currentJob.description,

      job_type: payload.job_type ?? currentJob.job_type,

      experience_level: payload.experience_level ?? currentJob.experience_level,

      location_type: payload.location_type ?? currentJob.location_type,

      location_city: payload.location_city ?? currentJob.location_city,

      salary_min: payload.salary_min ?? currentJob.salary_min,

      salary_max: payload.salary_max ?? currentJob.salary_max,

      is_salary_visible:
        payload.is_salary_visible ?? currentJob.is_salary_visible,

      status: payload.status ?? currentJob.status,
    };

    const query = {
      text: `
      UPDATE jobs
      SET
        company_id = $1,
        category_id = $2,
        title = $3,
        description = $4,
        job_type = $5,
        experience_level = $6,
        location_type = $7,
        location_city = $8,
        salary_min = $9,
        salary_max = $10,
        is_salary_visible = $11,
        status = $12
      WHERE id = $13
      RETURNING id
    `,
      values: [
        updatedJob.company_id,
        updatedJob.category_id,
        updatedJob.title,
        updatedJob.description,
        updatedJob.job_type,
        updatedJob.experience_level,
        updatedJob.location_type,
        updatedJob.location_city,
        updatedJob.salary_min,
        updatedJob.salary_max,
        updatedJob.is_salary_visible,
        updatedJob.status,
        id,
      ],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Job not found");
    }
  }

  async deleteJobById(id) {
    const query = {
      text: `
        DELETE FROM jobs
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Job not found");
    }
  }
}

module.exports = JobRepository;
