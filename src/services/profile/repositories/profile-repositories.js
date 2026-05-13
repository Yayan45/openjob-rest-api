const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class ProfileRepository {
  async getProfile(userId) {
    const query = {
      text: `
        SELECT
          id,
          name,
          email,
          role
        FROM users
        WHERE id = $1
      `,
      values: [userId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("User not found");
    }

    return result.rows[0];
  }

  async getMyApplications(userId) {
    const query = {
      text: `
      SELECT
        applications.*,
        jobs.title AS job_title
      FROM applications
      JOIN jobs
        ON applications.job_id = jobs.id
      WHERE applications.user_id = $1
      ORDER BY applications.created_at DESC
    `,
      values: [userId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getMyBookmarks(userId) {
    const query = {
      text: `
      SELECT
        bookmarks.*,
        jobs.title AS job_title
      FROM bookmarks
      JOIN jobs
        ON bookmarks.job_id = jobs.id
      WHERE bookmarks.user_id = $1
      ORDER BY bookmarks.created_at DESC
    `,
      values: [userId],
    };

    const result = await pool.query(query);

    return result.rows;
  }
}

module.exports = ProfileRepository;
