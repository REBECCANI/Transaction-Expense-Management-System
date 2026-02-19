require("dotenv").config();
const express = require("express");
const pool = require("./config/db");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Transaction API running 🚀");
});

app.use("/transactions", transactionRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
