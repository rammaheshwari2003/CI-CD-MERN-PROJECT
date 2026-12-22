const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const connectDB = require("./src/config/db");

const taskRoutes = require("./src/routes/Task.route");

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("Backend Running");
});

app.get("/api/health", (req, res) => {
    res.json({ success: true, message: "Backend is working" });
});

app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async() => {
   try {
    await connectDB();
    app.listen(PORT, ()=>{
        console.log(`Server running on port ${PORT}`);
    });
   } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
   }
};

startServer();