const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register a new user
router.post("/register", async (req, res) => {
  try {
    const { name, phone, role } = req.body;

    if (!name || !phone || !role) {
      return res.status(400).json({
        message: "Name, phone and role are required."
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ phone });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists.",
        user: existingUser
      });
    }

    const user = await User.create({
      name,
      phone,
      role
    });

    res.status(201).json({
      message: "User registered successfully.",
      user
    });

  } catch (error) {
    console.error("Register Error:", error);

    res.status(500).json({
      message: "Failed to register user."
    });
  }
});


// Request OTP
router.post("/request-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        message: "Phone number is required."
      });
    }

    // Demo OTP
    console.log(`Demo OTP for ${phone}: 1234`);

    res.json({
      message: "OTP sent successfully.",
      demoOtp: "1234"
    });

  } catch (error) {
    console.error("OTP Request Error:", error);

    res.status(500).json({
      message: "Failed to send OTP."
    });
  }
});


// Verify OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        message: "Phone number and OTP are required."
      });
    }

    // Demo OTP
    if (otp !== "1234") {
      return res.status(401).json({
        message: "Invalid OTP."
      });
    }

    const user = await User.findOne({ phone });

    res.json({
      message: "OTP verified successfully.",
      token: "demo-backend-token",
      user: user || null,
      isNewUser: !user
    });

  } catch (error) {
    console.error("OTP Verification Error:", error);

    res.status(500).json({
      message: "Failed to verify OTP."
    });
  }
});


module.exports = router;
