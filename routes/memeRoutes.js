const express = require("express");
const memeController = require("../controllers/memeController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  upload.single("image"), // 👈 image field name
  memeController.createMeme
);

router.get("/", memeController.getAllMemes);

router.patch(
  "/:id/like",
  protect,
  memeController.toggleLike
);


module.exports = router;
