const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/uploads", express.static("uploads"));

app.use("/auth", require("./router/auth.route"));
app.use("/menu", require("./router/menu.route"));
app.use("/kasir", require("./router/kasir.route"));
app.use("/transaksi", require("./router/transaksi.route"));

app.listen(3000, () => console.log("API running on http://localhost:3000"));
