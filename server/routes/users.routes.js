const express = require("express");
const usersController = require("../controllers/users.controller.js");

const router = express.Router();

router.get("/", usersController.getAllUsersController);
router.get("/:id", usersController.getOneUsersController);
router.post("/", usersController.createUsersController);
router.patch("/:id", usersController.updateUsersController);
router.delete("/:id", usersController.deleteUsersController);

module.exports = router;