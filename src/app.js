const express = require("express");
const cors = require("cors");
const cityRoutes = require("./routes/cityRoutes");

const app = express();

app.use(express.json()); 

app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,       
      "http://localhost:5173",         
    ],
    methods: ["GET"],                 
  })
);

app.use("/api/cities", cityRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

module.exports = app;