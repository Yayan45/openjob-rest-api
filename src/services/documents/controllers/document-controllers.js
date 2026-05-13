class DocumentController {
  constructor(repository) {
    this.repository = repository;

    this.postDocument = this.postDocument.bind(this);

    this.getDocuments = this.getDocuments.bind(this);

    this.getDocumentById = this.getDocumentById.bind(this);

    this.deleteDocument = this.deleteDocument.bind(this);
  }

  async postDocument(req, res, next) {
    try {
      const document = await this.repository.addDocument(req.user.id, req.file);

      return res.status(201).json({
        status: "success",
        data: document,
      });
    } catch (error) {
      next(error);
    }
  }

  async getDocuments(req, res, next) {
    try {
      const documents = await this.repository.getDocuments();

      return res.json({
        status: "success",
        data: {
          documents,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getDocumentById(req, res, next) {
    try {
      const document = await this.repository.getDocumentById(req.params.id);

      return res.json({
        status: "success",
        data: document,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteDocument(req, res, next) {
    try {
      await this.repository.deleteDocumentById(req.params.id);

      return res.json({
        status: "success",
        message: "Document deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DocumentController;
