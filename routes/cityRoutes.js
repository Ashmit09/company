const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../Middleware/authMiddleware");
const {
  createCity,
  getCities,
  updateCity,
  deleteCity,
} = require("../controllers/cityController");

router.post("/", authMiddleware, createCity);
router.get("/", getCities);
router.put("/:id", authMiddleware, updateCity);
router.delete("/:id", authMiddleware, deleteCity);

module.exports = router;
