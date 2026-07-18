const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// @desc    Create new order
// @route   POST /api/orders
// @access  Public
router.post("/", async (req, res) => {
  const { customerName, phone, address, items, totalAmount } = req.body;

  if (items && items.length === 0) {
    return res.status(400).json({ message: "No order items" });
  }

  try {
    const order = new Order({
      customerName,
      phone,
      address,
      items,
      totalAmount,
    });

    const createdOrder = await order.save();

    // Increment stockSold for each product
    const Product = require("../models/Product");
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stockSold: item.quantity } });
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("items.product").sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Admin
router.put("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
