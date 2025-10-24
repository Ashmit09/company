const express = require("express");
const { createLocation, getAllLocations, getLocationById } = require("../controllers/locationController");
const { authMiddleware } = require("../Middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createLocation);
router.get("/", authMiddleware, getAllLocations);
router.get("/:id", authMiddleware, getLocationById);

module.exports = router;
