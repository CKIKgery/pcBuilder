const express = require("express");

const router = express.Router();

const { psuController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", psuController.getAll);

router.get("/:id", psuController.getById);


router.post("/",psuController.create);

router.patch("/:id", psuController.update);

router.delete("/:id", psuController.remove);

module.exports = router;
