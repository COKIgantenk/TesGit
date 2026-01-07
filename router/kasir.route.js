const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { getAll, delete: remove } = require("../controller/kasir.controller");

router.get("/", auth(["admin"]), getAll);
router.delete("/:id", auth(["admin"]), remove);

module.exports = router;
