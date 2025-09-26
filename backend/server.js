require("dotenv").config(); // Load env variables
const app = require("./app");
const { connectDatabase } = require("./config/database");
const cloudinary = require("cloudinary");

// Connect Database
connectDatabase();

// Cloudinary Config (fixed variable names)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Define PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
