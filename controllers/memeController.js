const Meme = require("../models/Meme");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

exports.createMeme = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "fail",
        message: "Please upload an image"
      });
    }

    const uploadFromBuffer = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "memes",
            resource_type: "image" // 🔥 important
          },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
    };

    const result = await uploadFromBuffer();

    const meme = await Meme.create({
      caption: req.body.caption,
      image: result.secure_url,
      user: req.user._id
    });

    res.status(201).json({
      status: "success",
      meme
    });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);

    res.status(500).json({
      status: "error",
      message: "Image upload failed",
      error: err.message
    });
  }
};



// ✅ Get All Memes (Feed)
exports.getAllMemes = async (req, res) => {
  const memes = await Meme.find()
    .populate("user", "username email")
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: "success",
    results: memes.length,
    memes
  });
};

exports.toggleLike = async (req, res) => {
  try {
    const memeId = req.params.id;
    const userId = req.user._id;

    // 1️⃣ Find meme
    const meme = await Meme.findById(memeId);
    if (!meme) {
      return res.status(404).json({
        status: "fail",
        message: "Meme not found"
      });
    }

    // 2️⃣ Check if already liked
    const alreadyLiked = meme.likes.includes(userId);

    // 3️⃣ Toggle like
    if (alreadyLiked) {
      await Meme.findByIdAndUpdate(memeId, {
        $pull: { likes: userId }
      });

      return res.status(200).json({
        status: "success",
        message: "Meme unliked"
      });
    } else {
      await Meme.findByIdAndUpdate(memeId, {
        $addToSet: { likes: userId }
      });

      return res.status(200).json({
        status: "success",
        message: "Meme liked"
      });
    }
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message
    });
  }
};
