const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

module.exports = {
  getAll: async (req, res) => {
    res.json(await prisma.menu.findMany());
  },

  create: async (req, res) => {
    const { name, price, category } = req.body;
    const image = req.file ? req.file.filename : null;

    const menu = await prisma.menu.create({
      data: { name, price: Number(price), category, image }
    });

    res.json(menu);
  },

  update: async (req, res) => {
    const { name, price, category } = req.body;
    const image = req.file ? req.file.filename : null;

    const menu = await prisma.menu.update({
      where: { id: Number(req.params.id) },
      data: { name, price: Number(price), category, image }
    });

    res.json(menu); 
  },

  delete: async (req, res) => {
    await prisma.menu.delete({ where: { id: Number(req.params.id) }});
    res.json({ message: "Menu deleted" });
  }
};
