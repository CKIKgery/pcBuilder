const express = require("express");

const router = express.Router();

const { ramController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", ramController.getAll);

router.get("/:id", ramController.getById);


router.post("/", ramController.create);

router.patch("/:id", ramController.update);

router.delete("/:id", ramController.remove);

module.exports = router;
