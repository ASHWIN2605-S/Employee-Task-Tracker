const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
    res.send("Backend running ✅");
});

// login route (mock)
app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "admin@example.com" && password === "123456") {
        return res.json({ success: true, role: "admin" });
    }

    res.status(401).json({ success: false, message: "Invalid credentials" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000 🚀");
});

app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;

    // Admin login
    if (email === "admin@example.com" && password === "123456") {
        return res.json({ success: true, role: "admin" });
    }

    // Staff login
    if (email === "staff@tasktracker.com" && password === "123456") {
        return res.json({ success: true, role: "staff" });
    }

    // Invalid
    res.status(401).json({ success: false, message: "Invalid credentials" });
});
