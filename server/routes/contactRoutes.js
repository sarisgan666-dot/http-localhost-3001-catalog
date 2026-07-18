const express = require("express");
const router = express.Router();

// Send contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // In a real application, you would send an email here
    console.log("Contact message received:", { name, email, message });

    res.status(200).json({
      message: "Thank you for your message. We will get back to you soon!",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
