// app.js
import express from "express";
import dotenv from "dotenv";
import logger from "morgan";
import cookieParser from "cookie-parser";
import createError from "http-errors";
import connectDB from "./config/db-connection.js";
import userRouter from "./routes/userRoutes.js";
import fs from 'fs'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/users", userRouter);
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the backend server!" });
});
app.use((req, res, next) => {
  next(createError(404, "Route Not Found"));
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;