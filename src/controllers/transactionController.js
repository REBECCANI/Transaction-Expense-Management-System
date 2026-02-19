const pool = require("../config/db");


// CREATE transaction
exports.createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category } = req.body;

    const result = await pool.query(
      `INSERT INTO transactions (title, amount, type, category)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [title, amount, type, category]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET all transactions
exports.getTransactions = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM transactions ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// UPDATE transaction
exports.updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, type, category } = req.body;

    const result = await pool.query(
      `UPDATE transactions
       SET title=$1, amount=$2, type=$3, category=$4
       WHERE id=$5 RETURNING *`,
      [title, amount, type, category, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// DELETE transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM transactions WHERE id=$1", [id]);

    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
