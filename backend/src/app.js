const organizationRoutes = require("./routes/organizationRoutes");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const queueRoutes = require("./routes/queueRoutes");
const projectRoutes = require("./routes/projectRoutes");
const jobRoutes=require("./routes/jobRoutes");
const executionRoutes = require("./routes/executionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");


const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Distributed Job Scheduler API"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/queues", queueRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/jobs",jobRoutes);
app.use("/api/executions", executionRoutes);
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;