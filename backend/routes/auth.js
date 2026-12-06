const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcryptjs");

// USER REGISTRATION
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required!"
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, hashedPassword], (err, result) => {
            if (err) {
    console.log("Registration database error:", err);

    if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
            message: "Email already registered!"
        });
    }

    return res.status(500).json({
        message: err.message
    });
}
            res.status(201).json({
                message: "Registration successful!"
            });
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong!"
        });
    }
});

module.exports = router;
// USER LOGIN
router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required!"
        });
    }

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Login failed!"
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        const user = results[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        res.json({
            message: "Login successful!",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    });
});