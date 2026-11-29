const express = require("express");

const router = express.Router();

const { caseController } = require("../controllers");

const { isUserLoggedIn, isUserAdmin } = require("../middlewares/authHandler");


router.get("/", caseController.getAll);

router.get("/:id", caseController.getById);


router.post("/", caseController.create);

router.patch("/:id",  caseController.update);

router.delete("/:id", caseController.remove);

module.exports = router;
