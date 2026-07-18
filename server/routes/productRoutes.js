const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");

// Configure Multer for image upload
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "public/uploads/");
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5000000 }, // 5MB limit
  fileFilter(req, file, cb) {
    const filetypes = /jpg|jpeg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb("Error: Images Only!");
    }
  },
});

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get product by barcode
router.get("/barcode/:barcode", async (req, res) => {
  try {
    const product = await Product.findOne({ barcode: req.params.barcode });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (with image upload)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category, width, height, color, stockArrived, barcode } = req.body;
    
    // Create new product object
    const newProductData = {
      name,
      description,
      price: Number(price),
      category,
      width: Number(width) || 90,
      height: Number(height) || 200,
      dimensions: `${width || 90}x${height || 200} cm`,
      color: color || "Royal Blue & Gold",
      stockArrived: Number(stockArrived) || 0,
      stockSold: 0
    };

    if (barcode) newProductData.barcode = barcode;

    if (req.file) {
      newProductData.image = `/uploads/${req.file.filename}`;
    }

    const product = new Product(newProductData);
    const savedProduct = await product.save();
    
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update product
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Update fields
    const fieldsToUpdate = ["name", "description", "price", "category", "width", "height", "color", "inStock", "stockArrived", "stockSold", "barcode"];
    fieldsToUpdate.forEach(field => {
      if (req.body[field] !== undefined) {
        if(field === "width" || field === "height" || field === "stockArrived" || field === "stockSold" || field === "price") {
           product[field] = Number(req.body[field]);
        } else {
           product[field] = req.body[field];
        }
      }
    });

    if (req.body.width || req.body.height) {
       product.dimensions = `${product.width}x${product.height} cm`;
    }

    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
