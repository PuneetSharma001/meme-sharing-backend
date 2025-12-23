# Meme Sharing Backend API

A RESTful backend API for a meme sharing platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- User authentication (Signup / Login)
- JWT-based protected routes
- Meme upload with image support
- Cloudinary integration for image storage
- Like & comment system
- Secure password hashing
- Centralized error handling
- RESTful API architecture

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT Authentication
- Multer
- Cloudinary
- Postman (API testing)

## 📁 Project Structure

config/
controllers/
middlewares/
models/
routes/
utils/
app.js
server.js


## 🔐 Authentication

- JWT token required for protected routes
- Token passed via Authorization header:



## 📌 API Endpoints (Sample)

- POST `/api/auth/signup`
- POST `/api/auth/login`
- GET `/api/memes`
- POST `/api/memes`
- PATCH `/api/memes/:id/like`
- POST `/api/memes/:id/comments`

## ▶️ Run Locally

```bash
npm install
npm run dev

🧪 API Testing

All APIs tested using Postman.
