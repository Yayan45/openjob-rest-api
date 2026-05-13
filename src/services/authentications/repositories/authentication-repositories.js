const pool = require("../../../database/pool");

const InvariantError = require("../../../exceptions/invariant-error");

class AuthenticationRepository {
  async addToken(token) {
    const query = {
      text: `
        INSERT INTO authentications
        VALUES($1)
      `,
      values: [token],
    };

    await pool.query(query);
  }

  async verifyToken(token) {
    const query = {
      text: `
        SELECT token
        FROM authentications
        WHERE token = $1
      `,
      values: [token],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new InvariantError("Refresh token not found");
    }
  }

  async deleteToken(token) {
    const query = {
      text: `
        DELETE FROM authentications
        WHERE token = $1
      `,
      values: [token],
    };

    await pool.query(query);
  }
}

module.exports = AuthenticationRepository;
