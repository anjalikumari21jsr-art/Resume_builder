const express = require("express");
const cors = require("cors");

const app = express();

require("./config/db");

// Import authentication routes
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");

app.use(cors());
app.use(express.json());

// Authentication API
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

// Test backend
app.get("/", (req, res) => {
  res.json({
    message: "ResumeAI Job Portal Backend is running"
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});