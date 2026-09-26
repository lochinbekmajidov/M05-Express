const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); 

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fastfood_db";
mongoose
    .connect(MONGO_URI)
    .then(() => console.log("MongoDB muvaffaqiyatli ulandi"))
    .catch((err) => console.error("MongoDB ulanishda xatolik:", err));


const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, default: "BURGER" },
    badge: { type: String, default: "" },
    img: { type: String, default: "" }
});

const OrderSchema = new mongoose.Schema({
    items: Array,
    totalAmount: Number,
    paymentType: String,
    status: { type: String, default: "completed" },
    createdAt: { type: Date, default: Date.now }
});

const ExpenseSchema = new mongoose.Schema({
    title: String,
    amount: Number,
    date: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", ProductSchema);
const Order = mongoose.model("Order", OrderSchema);
const Expense = mongoose.model("Expense", ExpenseSchema);


app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/api/products", async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put("/api/products/:id", async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedProduct);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete("/api/products/:id", async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/api/expenses", async (req, res) => {
    try {
        const newExpense = new Expense(req.body);
        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post("/api/orders", async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 7. Statistika va Hisobotlar
app.get("/api/admin/stats", async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        // Kunlik va Oylik Tushumlar
        const dailySales = await Order.aggregate([
            { $match: { createdAt: {$gte: today }, status: "completed" } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        const monthlySales = await Order.aggregate([
            { $match: { createdAt: {$gte: startOfMonth }, status: "completed" } },
            { $group: { _id: null, total: { $sum: "$totalAmount" } } }
        ]);

        // Kunlik va Oylik Rashodlar
        const dailyExpenses = await Expense.aggregate([
            { $match: { date: {$gte: today } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const monthlyExpenses = await Expense.aggregate([
            { $match: { date: {$gte: startOfMonth } } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const dayRev = dailySales[0]?.total || 0;
        const dayExp = dailyExpenses[0]?.total || 0;
        const monthRev = monthlySales[0]?.total || 0;
        const monthExp = monthlyExpenses[0]?.total || 0;

        res.json({
            daily: { revenue: dayRev, expense: dayExp, profit: dayRev - dayExp },
            monthly: { revenue: monthRev, expense: monthExp, profit: monthRev - monthExp }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "admin.html"));
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server muvaffaqiyatli ishga tushdi: http://localhost:${PORT}`);
    console.log(`Admin Panel manzili: http://localhost:${PORT}/admin`);
});