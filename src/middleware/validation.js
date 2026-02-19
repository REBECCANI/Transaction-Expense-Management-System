// Transaction validation middleware
const validateTransaction = (req, res, next) => {
  const { title, amount, type } = req.body;

  // Check required fields
  if (!title || !amount || !type) {
    return res.status(400).json({
      error: "Missing required fields: title, amount, type"
    });
  }

  // Validate title
  if (typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({
      error: "Title must be a valid string"
    });
  }

  // Validate amount
  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({
      error: "Amount must be a positive number"
    });
  }

  // Validate transaction type
  if (!["income", "expense"].includes(type)) {
    return res.status(400).json({
      error: "Type must be 'income' or 'expense'"
    });
  }

  next(); // move to controller if valid
};

module.exports = { validateTransaction };
