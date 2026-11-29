const express = require("express");

const router = express.Router();

const { socketController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", socketController.getAll);

router.get("/:id", socketController.getById);


router.post("/", socketController.create);

router.patch("/:id", socketController.update);

router.delete("/:id", socketController.remove);

module.exports = router;
