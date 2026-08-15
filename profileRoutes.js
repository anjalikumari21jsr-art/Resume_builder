const express = require("express");

const {
  getProfile,
  updateProfile
} = require("../controllers/profileController");

const router = express.Router();

// Get user profile
router.get("/:userId", getProfile);

// Create / update user profile
router.put("/:userId", updateProfile);

module.exports = router;