const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class ApplicationRepository {
  async addApplication(userId, payload) {
    const { job_id, cover_letter, status = "pending" } = payload;

    const id = `application-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO applications(
          id,
          user_id,
          job_id,
          cover_letter,
          status
        )
        VALUES($1, $2, $3, $4, $5)
        RETURNING id
      `,
      values: [id, userId, job_id, cover_letter, status],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getApplications() {
    const query = {
      text: `
        SELECT
          applications.*,
          users.name AS user_name,
          jobs.title AS job_title
        FROM applications
        JOIN users
          ON applications.user_id = users.id
        JOIN jobs
          ON applications.job_id = jobs.id
        ORDER BY applications.created_at DESC
      `,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getApplicationById(id) {
    const query = {
      text: `
        SELECT *
        FROM applications
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }

    return result.rows[0];
  }

  async getApplicationsByUser(userId) {
    const query = {
      text: `
        SELECT *
        FROM applications
        WHERE user_id = $1
      `,
      values: [userId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getApplicationsByJob(jobId) {
    const query = {
      text: `
        SELECT *
        FROM applications
        WHERE job_id = $1
      `,
      values: [jobId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async updateApplicationById(id, payload) {
    const currentApplication = await this.getApplicationById(id);

    const updatedApplication = {
      job_id: payload.job_id ?? currentApplication.job_id,

      cover_letter: payload.cover_letter ?? currentApplication.cover_letter,

      status: payload.status ?? currentApplication.status,
    };

    const query = {
      text: `
      UPDATE applications
      SET
        job_id = $1,
        cover_letter = $2,
        status = $3
      WHERE id = $4
      RETURNING id
    `,
      values: [
        updatedApplication.job_id,
        updatedApplication.cover_letter,
        updatedApplication.status,
        id,
      ],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }
  }

  async deleteApplicationById(id) {
    const query = {
      text: `
        DELETE FROM applications
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }
  }
}

module.exports = ApplicationRepository;
