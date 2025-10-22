const express = require("express") ; 
const { sequelize } = require("./models");

const dotenv = require("dotenv") ;


dotenv.config() ; 
const app = express() ; 

app.use(express.json()) ; // middleware like req comes with json body 

const authRoutes = require("./routes/auth") ;
app.use("/api/auth",authRoutes) ;

const brandRoutes = require("./routes/brandRoutes");
app.use("/api/brands", brandRoutes);

// Connect to MySQL
sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL Connected...");
    return sequelize.sync(); // creates tables if not exist
  })
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.log("❌ DB Error:", err));

const PORT = process.env.PORT || 5000 ;
app.listen(PORT , () => console.log(`Server running on port ${PORT}`)) ;