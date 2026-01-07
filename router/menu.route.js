const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const auth = require("../middleware/auth.middleware");
const controller = require("../controller/menu.controller");

router.get("/", controller.getAll);
router.post("/", auth(["admin"]), upload.single("image"), controller.create);
router.put("/:id", auth(["admin"]), upload.single("image"), controller.update);
router.delete("/:id", auth(["admin"]), controller.delete);

module.exports = router;
