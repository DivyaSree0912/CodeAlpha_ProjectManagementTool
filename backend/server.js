const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const cors = require("cors");
const { notFound, errorHandler } = require("./middleware/errorHandler");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Project Management Tool Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);
app.use(notFound);
app.use(errorHandler);

const port = Number(process.env.PORT) || 5000;
if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is required. Configure backend/.env.");
  process.exitCode = 1;
} else if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is required. Configure backend/.env.");
  process.exitCode = 1;
} else {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB Connected");
      app.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    })
    .catch((error) => {
      console.error("Unable to connect to MongoDB:", error.message);
      process.exitCode = 1;
    });
}