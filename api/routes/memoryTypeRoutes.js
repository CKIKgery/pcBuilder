const express = require("express");

const router = express.Router();

const { memoryTypeController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", memoryTypeController.getAll);

router.get("/:id", memoryTypeController.getById);


router.post("/", memoryTypeController.create);

router.patch("/:id", memoryTypeController.update);

router.delete("/:id", memoryTypeController.remove);

module.exports = router;
