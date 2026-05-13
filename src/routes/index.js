const express = require("express");

const auth = require("../middlewares/auth");

const router = express.Router();

router.get("/protected", auth, (req, res) => {
  return res.json({
    status: "success",
    data: {
      user: req.user,
    },
  });
});

module.exports = router;
