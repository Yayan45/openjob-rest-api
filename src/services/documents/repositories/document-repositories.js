const { nanoid } = require("nanoid");

const pool = require("../../../database/pool");

const NotFoundError = require("../../../exceptions/not-found-error");

class DocumentRepository {
  async addDocument(userId, file) {
    const id = `document-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO documents(
          id,
          user_id,
          filename,
          filepath
        )
        VALUES($1, $2, $3, $4)
        RETURNING id
      `,
      values: [id, userId, file.filename, file.path],
    };

    const result = await pool.query(query);

    return result.rows[0];
  }

  async getDocuments() {
    const result = await pool.query(`
        SELECT *
        FROM documents
        ORDER BY created_at DESC
      `);

    return result.rows;
  }

  async getDocumentById(id) {
    const query = {
      text: `
        SELECT *
        FROM documents
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Document not found");
    }

    return result.rows[0];
  }

  async deleteDocumentById(id) {
    const query = {
      text: `
        DELETE FROM documents
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Document not found");
    }
  }
}

module.exports = DocumentRepository;
