
const express = require("express");
const router = express.Router();

const { getUserProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// Protected profile route
router.get("/profile", protect, getUserProfile);

module.exports = router;
