class BookmarkController {
  constructor(repository) {
    this.repository = repository;

    this.postBookmark = this.postBookmark.bind(this);

    this.getBookmarkById = this.getBookmarkById.bind(this);

    this.getBookmarks = this.getBookmarks.bind(this);

    this.deleteBookmark = this.deleteBookmark.bind(this);
  }

  async postBookmark(req, res, next) {
    try {
      const bookmark = await this.repository.addBookmark(
        req.user.id,
        req.params.jobId,
      );

      return res.status(201).json({
        status: "success",
        data: bookmark,
      });
    } catch (error) {
      next(error);
    }
  }

  async getBookmarkById(req, res, next) {
    try {
      const bookmark = await this.repository.getBookmarkById(
        req.params.id,
        req.params.jobId,
      );

      return res.json({
        status: "success",
        data: bookmark,
      });
    } catch (error) {
      next(error);
    }
  }

  async getBookmarks(req, res, next) {
    try {
      const bookmarks = await this.repository.getBookmarks(req.user.id);

      return res.json({
        status: "success",
        data: {
          bookmarks,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteBookmark(req, res, next) {
    try {
      await this.repository.deleteBookmark(req.user.id, req.params.jobId);

      return res.json({
        status: "success",
        message: "Bookmark deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = BookmarkController;
