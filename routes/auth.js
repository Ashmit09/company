const express = require("express");
const { signup, login, inviteUser } = require("../controllers/authController");
const { authMiddleware } = require("../Middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// Protected route for inviting new users
router.post("/invite", authMiddleware, inviteUser);

module.exports = router;
