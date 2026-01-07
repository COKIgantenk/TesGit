const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const prisma = new PrismaClient();
const SECRET = "COFFEE-SECRET";

module.exports = {
  register: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      const hashed = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: { name, email, password: hashed, role }
      });

      res.json({ message: "Register success", user });
    } catch (err) {
      res.status(400).json({ error: "Email already exists" });
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) return res.status(404).json({ error: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(403).json({ error: "Wrong password" });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET);

    res.json({ message: "Login success", token });
  },

  //Get all users (admin only)
  getAll: async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
  },

  //Update user
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, email, password, role } = req.body;

      const data = { name, email, role };

      // Kalau user update password, hash dulu
      if (password) {
        data.password = await bcrypt.hash(password, 10);
      }

      const updatedUser = await prisma.user.update({
        where: { id: Number(id) },
        data
      });

      res.json({ message: "User updated", updatedUser });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  //Delete user
  delete: async (req, res) => {
    try {
      const { id } = req.params;

      await prisma.user.delete({
        where: { id: Number(id) }
      });

      res.json({ message: "User deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
