const express = require("express");

const errorHandler = require("./api/middlewares/errorHandler");

const cookieParser = require("cookie-parser");

const app = express();

const api = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

const routes = require("./api/routes");

app.use("/api", api);

api.use("/auth", routes.authRoutes);

api.use("/users", routes.userRoutes);

api.use("/configurations", routes.configurationRoutes);

api.use("/sockets", routes.socketRoutes);

api.use("/memory-types", routes.memoryTypeRoutes);

api.use("/form-factors", routes.formFactorRoutes);

api.use("/cpus", routes.cpuRoutes);

api.use("/motherboards", routes.motherboardRoutes);

api.use("/rams", routes.ramRoutes);

api.use("/gpus", routes.gpuRoutes);

api.use("/psus", routes.psuRoutes);

api.use("/cases", routes.caseRoutes);

app.use(...errorHandler);

module.exports =
{
    app,
    api,
}
