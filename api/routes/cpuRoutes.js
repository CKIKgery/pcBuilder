const express = require("express");

const router = express.Router();

const { cpuController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");

router.get("/", cpuController.getAll);

router.get("/:id", cpuController.getById);

router.post("/", cpuController.create);

router.patch("/:id", cpuController.update);

router.delete("/:id", cpuController.remove);

module.exports = router;
