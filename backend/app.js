const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();

// Load environment variables (only in development)
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: "backend/config/config.env" });
}

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());

// Import Routes
const post = require("./routes/post");
const user = require("./routes/user");

// Routes
app.use("/api/v1", post);
app.use("/api/v1", user);

// Serve frontend only in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend/build/index.html"));
  });
}

module.exports = app;
