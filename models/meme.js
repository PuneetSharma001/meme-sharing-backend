const mongoose = require("mongoose");

const memeSchema = new mongoose.Schema(
  {
    caption: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String, // will store image URL later
      default: ""
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Meme", memeSchema);
