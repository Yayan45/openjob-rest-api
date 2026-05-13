const bcrypt = require("bcrypt");

const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const InvariantError = require("../../../exceptions/invariant-error");

const NotFoundError = require("../../../exceptions/not-found-error");

const AuthenticationError = require("../../../exceptions/authentication-error");

class UserRepository {
  async verifyAvailableEmail(email) {
    const query = {
      text: `
        SELECT email
        FROM users
        WHERE email = $1
      `,
      values: [email],
    };

    const result = await pool.query(query);

    if (result.rows.length > 0) {
      throw new InvariantError("Email already exists");
    }
  }

  async addUser({ name, email, password, role }) {
    await this.verifyAvailableEmail(email);

    const id = `user-${nanoid(16)}`;

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = {
      text: `
        INSERT INTO users(
          id,
          name,
          email,
          password,
          role
        )
        VALUES($1, $2, $3, $4, $5)
        RETURNING id
      `,
      values: [id, name, email, hashedPassword, role],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getUserById(id) {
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
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("User not found");
    }

    return result.rows[0];
  }

  async verifyUserCredential(email, password) {
    const query = {
      text: `
        SELECT
          id,
          password
        FROM users
        WHERE email = $1
      `,
      values: [email],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new AuthenticationError("Invalid credentials");
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      throw new AuthenticationError("Invalid credentials");
    }

    return user.id;
  }
}

module.exports = UserRepository;
