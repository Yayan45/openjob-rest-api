const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class CategoryRepository {
  async addCategory({ name }) {
    const id = `category-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO categories(
          id,
          name
        )
        VALUES($1, $2)
        RETURNING id
      `,
      values: [id, name],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getCategories() {
    const query = {
      text: `
        SELECT *
        FROM categories
        ORDER BY created_at DESC
      `,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getCategoryById(id) {
    const query = {
      text: `
        SELECT *
        FROM categories
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Category not found");
    }

    return result.rows[0];
  }

  async updateCategoryById(id, { name }) {
    const query = {
      text: `
        UPDATE categories
        SET name = $1
        WHERE id = $2
        RETURNING id
      `,
      values: [name, id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Category not found");
    }
  }

  async deleteCategoryById(id) {
    const query = {
      text: `
        DELETE FROM categories
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Category not found");
    }
  }
}

module.exports = CategoryRepository;
