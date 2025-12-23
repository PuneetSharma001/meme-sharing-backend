const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "API is running" });
});
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const memeRoutes = require("./routes/memeRoutes");

// 👇 register meme routes
app.use("/api/memes", memeRoutes);

const commentRoutes = require("./routes/commentRoutes");
// 👇 register comment routes
app.use("/api/memes", commentRoutes);

const AppError = require("./utils/AppError");

app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

const errorMiddleware = require("./middlewares/errorMiddleware");
//// 👇 must be LAST middleware
app.use(errorMiddleware);



module.exports = app;
