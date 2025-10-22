const express = require("express");

const { authMiddleware } = require("../Middleware/authMiddleware");
const {
  createBrand,
  getAllBrands,
  updateBrand,
  deleteBrand
} = require("../controllers/brandController");

const router = express.Router();

router.post("/", authMiddleware, createBrand);
router.get("/", authMiddleware, getAllBrands);
router.put("/:id", authMiddleware, updateBrand);
router.delete("/:id", authMiddleware, deleteBrand);

module.exports = router;
