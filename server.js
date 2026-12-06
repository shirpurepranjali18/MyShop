const express = require("express");
const db = require("./backend/config/db");
const productsRoute = require("./backend/routes/products");
const authRoute = require("./backend/routes/auth");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/products", productsRoute);
app.use("/api/auth", authRoute);

// Serve frontend files
app.use(express.static(__dirname));

// Test backend route
app.get("/api", (req, res) => {
    res.send("MyShop Backend is running!");
});

// Start server
app.listen(PORT, () => {
    console.log(`MyShop server running at http://localhost:${PORT}`);
});