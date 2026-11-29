const express = require("express");

const router = express.Router();

const { gpuController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", gpuController.getAll);

router.get("/:id", gpuController.getById);


router.post("/", gpuController.create);

router.patch("/:id", gpuController.update);

router.delete("/:id", gpuController.remove);

module.exports = router;
