const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    enum: ["MDF", "Wood", "Iron", "Glass"],
    default: "MDF",
    required: true,
  },
  image: {
    type: String,
  },
  dimensions: {
    type: String,
    default: "200x90",
  },
  width: {
    type: Number,
    default: 90,
  },
  height: {
    type: Number,
    default: 200,
  },
  color: {
    type: String,
    default: "Royal Blue & Gold",
  },
  barcode: {
    type: String,
    unique: true,
    required: true,
    default: function() {
      return Math.floor(100000000000 + Math.random() * 900000000000).toString(); // 12-digit random barcode
    }
  },
  stockArrived: {
    type: Number,
    default: 0,
  },
  stockSold: {
    type: Number,
    default: 0,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model("Product", ProductSchema);
