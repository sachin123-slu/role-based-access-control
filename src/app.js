const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req , res)=>{
  res.send("AI RESUME BACKEND IS RUNNING")
})

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

module.exports = app;