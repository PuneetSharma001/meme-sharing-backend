const Comment = require("../models/Comment");
const Meme = require("../models/Meme");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");

exports.addComment = catchAsync(async (req, res, next) => {
  const meme = await Meme.findById(req.params.id);

  if (!meme) {
    return next(new AppError("Meme not found", 404));
  }

  const comment = await Comment.create({
    text: req.body.text,
    user: req.user._id,
    meme: meme._id
  });

  res.status(201).json({
    status: "success",
    comment
  });
});


// ✅ Get comments for a meme
exports.getComments = async (req, res) => {
  try {
    const memeId = req.params.id;

    const comments = await Comment.find({ meme: memeId })
      .populate("user", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: comments.length,
      comments
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message
    });
  }
};
