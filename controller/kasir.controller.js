const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

module.exports = {
  getAll: async (req, res) => {
    res.json(await prisma.user.findMany());
  },

  delete: async (req, res) => {
    const { id } = req.params;
    await prisma.user.delete({ where: { id: Number(id) }});
    res.json({ message: "User deleted" });
  }
};
