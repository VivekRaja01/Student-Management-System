import path from "path";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();
const app = express();

// --- Middleware ---
app.use(express.json());
app.use(cors());

// --- MongoDB Connection ---
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

// --- Routes ---
app.use("/api/students", studentRoutes);

// --- Health Check Route ---
const __dirname = path.resolve();
if(process.env.NODE_ENV === "production"){
  const frontendPath = path.join(__dirname, "- -","frontend","dist");
  app.use(express.static(frontendPath));
  app.use("*", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  })
}
app.get("/", (req, res) => {
  res.send("🚀 Student Management Backend is Running Successfully!");
});

// --- Error Handling Middleware ---
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.message);
  res.status(500).json({ message: "Server Error", error: err.message });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
