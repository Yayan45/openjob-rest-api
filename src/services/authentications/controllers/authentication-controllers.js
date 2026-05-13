const tokenManager = require("../../../security/token-manager");

class AuthenticationController {
  constructor(userRepository, authenticationRepository) {
    this.userRepository = userRepository;

    this.authenticationRepository = authenticationRepository;

    this.postAuthentication = this.postAuthentication.bind(this);

    this.putAuthentication = this.putAuthentication.bind(this);

    this.deleteAuthentication = this.deleteAuthentication.bind(this);
  }

  async postAuthentication(req, res, next) {
    try {
      const { email, password } = req.body;

      const id = await this.userRepository.verifyUserCredential(
        email,
        password,
      );

      const accessToken = tokenManager.generateAccessToken({
        id,
      });

      const refreshToken = tokenManager.generateRefreshToken({
        id,
      });

      await this.authenticationRepository.addToken(refreshToken);

      return res.json({
        status: "success",
        data: {
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await this.authenticationRepository.verifyToken(refreshToken);

      const decoded = tokenManager.verifyRefreshToken(refreshToken);

      const accessToken = tokenManager.generateAccessToken({
        id: decoded.id,
      });

      return res.json({
        status: "success",
        data: {
          accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await this.authenticationRepository.verifyToken(refreshToken);

      await this.authenticationRepository.deleteToken(refreshToken);

      return res.json({
        status: "success",
        message: "Logout success",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthenticationController;
