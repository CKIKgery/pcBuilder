const express = require("express");

const router = express.Router();

const { motherboardController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", motherboardController.getAll);

router.get("/:id", motherboardController.getById);


router.post("/", motherboardController.create);

router.patch("/:id", motherboardController.update);

router.delete("/:id", motherboardController.remove);

module.exports = router;
