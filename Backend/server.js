import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import studentRouter from "./studentRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

// Connect DB FIRST
connectDB().then(() => {
  console.log("Database ready!");

  // Test Route
  app.get("/", (req, res) => {
    res.send("Backend Working 🚀");
  });

  // API Routes
  app.use("/api/student", studentRouter);

  // Start Server
  app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
  });
});
