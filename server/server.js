const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MongoMemoryServer } = require("mongodb-memory-server");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("public/uploads"));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes")); // Changed from menus
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

// Basic route
app.get("/api", (req, res) => {
  res.json({ message: "Royal Doors API" });
});

const PORT = process.env.PORT || 5000;

// Setup MongoDB Memory Server and connect
const startServer = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log("In-Memory MongoDB connected at", mongoUri);
    
    // Seed Database
    const Product = require("./models/Product");
    const User = require("./models/User");

    // 1. Seed Products (Doors)
    const mockProducts = [
      { name: "Royal Elegance Gold", description: "Premium MDF door with gold trims and luxury finish.", price: 2500000, category: "MDF", width: 90, height: 200, dimensions: "90x200 cm", image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=600&auto=format&fit=crop", color: "Royal Blue", barcode: "123456789012", stockArrived: 10, stockSold: 2 },
      { name: "Classic Oak Mastery", description: "Solid oak wood door with deep textures for a classic interior.", price: 3200000, category: "Wood", width: 100, height: 210, dimensions: "100x210 cm", image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600&auto=format&fit=crop", color: "Dark Oak", barcode: "123456789013", stockArrived: 5, stockSold: 0 },
      { name: "Modern Glass Panel", description: "Sleek glass panel door perfect for modern offices and homes.", price: 1800000, category: "Glass", width: 80, height: 200, dimensions: "80x200 cm", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop", color: "Frosted White", barcode: "123456789014", stockArrived: 20, stockSold: 15 },
      { name: "Armored Titan Security", description: "Heavy duty iron door for exterior security with premium matte finish.", price: 4500000, category: "Iron", width: 110, height: 210, dimensions: "110x210 cm", image: "https://images.unsplash.com/photo-1621293954908-907159247fc8?q=80&w=600&auto=format&fit=crop", color: "Matte Black", barcode: "123456789015", stockArrived: 8, stockSold: 4 },
      { name: "Vintage Walnut Heritage", description: "Authentic walnut wood door bringing a sense of vintage luxury.", price: 3800000, category: "Wood", width: 95, height: 205, dimensions: "95x205 cm", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop", color: "Walnut", barcode: "123456789016", stockArrived: 12, stockSold: 3 },
      { name: "Minimalist White MDF", description: "Clean, unblemished white MDF door for minimalist interiors.", price: 1500000, category: "MDF", width: 85, height: 200, dimensions: "85x200 cm", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop", color: "Pure White", barcode: "123456789017", stockArrived: 30, stockSold: 21 },
      { name: "Imperial Bronze Iron", description: "Unbreakable iron door detailed with majestic bronze accents.", price: 5200000, category: "Iron", width: 120, height: 220, dimensions: "120x220 cm", image: "https://plus.unsplash.com/premium_photo-1678129328227-10656a3e2a22?q=80&w=600&auto=format&fit=crop", color: "Bronze", barcode: "123456789018", stockArrived: 3, stockSold: 1 },
      { name: "Panoramic Crystal Clear", description: "Full-frame glass door for uninterrupted views and light flow.", price: 2900000, category: "Glass", width: 100, height: 210, dimensions: "100x210 cm", image: "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd2b?q=80&w=600&auto=format&fit=crop", color: "Clear", barcode: "123456789019", stockArrived: 6, stockSold: 2 }
    ];
    await Product.deleteMany({});
    await Product.insertMany(mockProducts);

    // 2. Seed Admin
    await User.deleteMany({});
    await User.create({
      name: "Admin",
      email: "admin@royaldoors.uz",
      password: "admin123",
      role: "super_admin"
    });

    console.log("Mock data seeded successfully (Admin, Doors).");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
};

startServer();
