
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import chatbotRoutes from "./routes/chatbot.route.js";
import cors from 'cors';

dotenv.config();

const app = express();

// body parser BEFORE routes
app.use(express.json());
app.use(cors())

// connect DB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// mount router
app.use("/bot/v1", chatbotRoutes);

// DEBUG route – must work at GET /ping
app.get("/ping", (req, res) => {
  console.log("PING route hit");
  res.json({ ok: true });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});