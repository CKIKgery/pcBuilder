const db = require("../db");

const services = require("../services")(db);

const createCrudController = require("./createCrudController");

module.exports =
{
    socketController: createCrudController(services.socketService, { name: "Socket" }),
    memoryTypeController: createCrudController(services.memoryTypeService, { name: "Memory type" }),
    formFactorController: createCrudController(services.formFactorService, { name: "Form factor" }),

    cpuController: createCrudController(services.cpuService, { name: "Processor" }),
    motherboardController: createCrudController(services.motherboardService, { name: "Motherboard" }),
    ramController: createCrudController(services.ramService, { name: "Memory" }),
    gpuController: createCrudController(services.gpuService, { name: "Graphics card" }),
    psuController: createCrudController(services.psuService, { name: "Power supply" }),
    caseController: createCrudController(services.caseService, { name: "Case" }),

    authController: require("./authController")(services),
    userController: require("./userController")(services),
    configurationController: require("./configurationController")(services),
}
