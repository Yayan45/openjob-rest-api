const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const InvariantError = require("../../../exceptions/invariant-error");

const NotFoundError = require("../../../exceptions/not-found-error");

class BookmarkRepository {
  async addBookmark(userId, jobId) {
    const checkQuery = {
      text: `
        SELECT id
        FROM bookmarks
        WHERE user_id = $1
        AND job_id = $2
      `,
      values: [userId, jobId],
    };

    const checkResult = await pool.query(checkQuery);

    if (checkResult.rows.length) {
      throw new InvariantError("Bookmark already exists");
    }

    const id = `bookmark-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO bookmarks(
          id,
          user_id,
          job_id
        )
        VALUES($1, $2, $3)
        RETURNING id
      `,
      values: [id, userId, jobId],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getBookmarkById(bookmarkId, jobId) {
    const query = {
      text: `
        SELECT *
        FROM bookmarks
        WHERE id = $1
        AND job_id = $2
      `,
      values: [bookmarkId, jobId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Bookmark not found");
    }

    return result.rows[0];
  }

  async getBookmarks(userId) {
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

  async deleteBookmark(userId, jobId) {
    const query = {
      text: `
        DELETE FROM bookmarks
        WHERE user_id = $1
        AND job_id = $2
        RETURNING id
      `,
      values: [userId, jobId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Bookmark not found");
    }
  }
}

module.exports = BookmarkRepository;
