const express = require("express");
const User = require("../models/User");

const router = express.Router();

// @desc    Register a new user (waiter)
// @route   POST /api/users
// @access  Private/Admin
router.post("/", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "waiter",
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all users (waiters)
// @route   GET /api/users
// @access  Private/Admin
router.get("/", async (req, res) => {
  try {
    const users = await User.find({ role: "waiter" }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
