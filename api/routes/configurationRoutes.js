const express = require("express");

const router = express.Router();

const { configurationController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", configurationController.getConfigurations);


router.get("/:id", configurationController.getConfiguration);


router.get("/:id/compatible/:type", configurationController.getCompatibleParts);


router.post("/", configurationController.createConfiguration);


router.patch("/:id", configurationController.updateConfiguration);

router.delete("/:id", configurationController.deleteConfiguration);

module.exports = router;
