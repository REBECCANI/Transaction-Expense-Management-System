const express = require("express");
const router = express.Router();

const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");

const { validateTransaction } = require("../middleware/validation");


// CREATE transaction
router.post("/", validateTransaction, createTransaction);

// GET all transactions
router.get("/", getTransactions);

// UPDATE transaction
router.put("/:id", validateTransaction, updateTransaction);

// DELETE transaction
router.delete("/:id", deleteTransaction);

module.exports = router;
