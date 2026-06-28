const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const connectDB = require("./config/db");
const projectRoutes = require("./routes/projectRoutes");
const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Portfolio Backend is Running Successfully 🚀"
    });
});

app.use("/api/projects", projectRoutes);

// Handle Invalid Routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`====================================`);
    console.log(` Server is running on Port ${PORT}`);
    console.log(` http://localhost:${PORT}`);
    console.log(`====================================`);
});