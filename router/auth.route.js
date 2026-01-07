const express = require("express");
const router = express.Router();
const authController = require("../controller/auth.controller");
const auth = require("../middleware/auth.middleware");

// Register — hanya admin
router.post("/register", auth(["admin", "kasir"]), authController.register);

// Login — semua role bisa
router.post("/login", authController.login);

// Get all users — admin only
router.get("/:id", auth(["admin", "kasir"]), authController.getAll);

// Update user — admin only
router.put("/:id", auth(["admin", "kasir"]), authController.update);

// Delete user — admin only
router.delete("/:id", auth(["admin", "kasir"]), authController.delete);

module.exports = router;
