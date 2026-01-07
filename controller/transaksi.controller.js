const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

module.exports = {
  createTransaction: async (req, res) => {
    try {
      const { customerName, orderType, items, paymentMethod, kasirId } = req.body;

      let total = 0;

      // Loop setiap item untuk cek diskon
      for (const item of items) {

        // Ambil data menu sesuai menuId
        const menu = await prisma.menu.findUnique({
          where: { id: item.menuId }
        });

        if (!menu) {
          return res.status(400).json({ error: `Menu dengan ID ${item.menuId} tidak ditemukan` });
        }

        // Harga default
        let finalPrice = item.price;

        // ---------- RULE DISKON ----------
        // Jika menu bernama "soto" dan qty >= 2 → diskon 10% per qty
        if (menu.name.toLowerCase() === "soto" && item.qty >= 2) {
          const discount = item.price * 0.10; // 10%
          finalPrice = item.price - discount;
        }

        // Hitung total setelah diskon
        total += finalPrice * item.qty;

        // Replace harga item agar tersimpan harga setelah diskon
        item.finalPrice = finalPrice;
      }

      // Simpan transaksi
      const transaction = await prisma.transaksi.create({
        data: {
          customerName,
          orderType,
          kasirId,
          paymentMethod,
          total,
          details: {
            create: items.map(item => ({
              menuId: item.menuId,
              qty: item.qty,
              price: item.finalPrice
            }))
          }
        },
        include: { details: true }
      });

      res.json({
        message: "Transaction success",
        transaction
      });

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getDailyReport: async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const report = await prisma.transaksi.findMany({
        where: { createdAt: { gte: today } },
        include: { details: true }
      });

      res.json(report);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getMonthlyReport: async (req, res) => {
  try {
    // Ambil bulan dari URL parameter
    const month = Number(req.params.month);

    // Validasi input bulan (1-12)
    if (month < 1 || month > 12) {
      return res.status(400).json({ error: "Bulan harus antara 1 - 12" });
    }

    // Tahun otomatis pakai tahun sekarang
    const year = new Date().getFullYear();

    // Tentukan tanggal awal & akhir bulan
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    // Query berdasarkan range tanggal
    const report = await prisma.transaksi.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lt: endDate,
        }
      },
      include: { details: true }
    });

    // Jika tidak ada data → tampilkan pesan
    if (report.length === 0) {
      return res.json({
        message: `Tidak ada transaksi pada bulan ${month} tahun ${year}.`,
        data: []
      });
    }

    res.json({
      message: `Laporan transaksi bulan ${month} tahun ${year}`,
      totalTransaksi: report.length,
      data: report
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}}
