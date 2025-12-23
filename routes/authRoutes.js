const express = require("express");
const { signup, login } = require("../controllers/authController");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

const { protect } = require("../middlewares/authMiddleware");

router.get("/me", protect, (req, res) => {
  res.status(200).json({
    status: "success",
    user: req.user
  });
});


module.exports = router;
