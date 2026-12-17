const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB Atlas ('test' database)
// Replace <username> and <password> with your MongoDB Atlas username and password
MONGO_URI = 'mongodb+srv://shanjaykarthickmec19_db_user:Shanjay12@mern.5boizf5.mongodb.net/ecommerce'

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
        // Removes old indexes in 'items' so you can add multiple orders
        Order.syncIndexes();
    })
    .catch((err) => console.log("DB Error:", err));

// 2. Order Schema & Model
const orderSchema = new mongoose.Schema({
    orderId: String,
    customerName: String,
    productName: String,
    price: Number,
    image: String,
    status: { type: String, default: "Order Placed" }
});

// Saves data into the 'items' collection in MongoDB Compass
const Order = mongoose.model("Order", orderSchema, "items");

// 3. API Routes

// Get all orders
app.get("/orders", async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a new order
app.post("/orders", async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.json(newOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update order status
app.put("/orders/:id", async (req, res) => {
    try {
        const updated = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server on port 5000
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});