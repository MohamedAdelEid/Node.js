import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import { UserRouter, PostRouter, CommentRouter } from "./Routes/index.js";

dotenv.config();

const app = express();

app.use(express.json());

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/iti_day4";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected successfully!");
  })
  .catch((err) => {
    console.error("connection error");
  });

// Routes
app.use("/users", UserRouter);
app.use("/posts", PostRouter);
app.use("/comments", CommentRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is Listening on Port: ${PORT}`);
});
