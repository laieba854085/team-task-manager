require("dns").setServers(["8.8.8.8","1.1.1.1"]);
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use(cors());

// ✅ Use config DB
connectDB();

// Routes
app.use("/api/auth", require("./routes/Auth"));
app.use("/api/projects", require("./routes/project"));
app.use("/api/tasks", require("./routes/task"));

app.listen(process.env.PORT || 5000, () =>
  console.log("Server running")
);