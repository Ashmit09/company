const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Import routes
const authRoutes = require("./routes/auth");
const brandRoutes = require("./routes/brandRoutes");
const cityRoutes = require("./routes/cityRoutes");
const customerRoutes = require("./routes/customerRoutes");
const locationRoutes = require("./routes/locationRoutes");

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/cities", cityRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/locations", locationRoutes);

// ✅ Connect to MySQL
sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL Connected...");
    return sequelize.sync({ alter: true }); // auto updates schema
  })
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.error("❌ DB Error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
