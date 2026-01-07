const express = require("express");
const router = express.Router();
const transaksiController = require("../controller/transaksi.controller");

router.post("/", transaksiController.createTransaction);
router.get("/laporan/harian", transaksiController.getDailyReport);
router.get("/laporan/bulanan/:month", transaksiController.getMonthlyReport);


module.exports = router;
