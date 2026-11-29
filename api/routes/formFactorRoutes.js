const express = require("express");

const router = express.Router();

const { formFactorController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", formFactorController.getAll);

router.get("/:id", formFactorController.getById);

router.post("/", formFactorController.create);

router.patch("/:id", formFactorController.update);

router.delete("/:id", formFactorController.remove);

module.exports = router;
