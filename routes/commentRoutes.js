const express = require("express");
const commentController = require("../controllers/commentController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Add comment to meme
router.post("/:id/comments", protect, commentController.addComment);

// Get all comments of a meme
router.get("/:id/comments", commentController.getComments);

module.exports = router;
