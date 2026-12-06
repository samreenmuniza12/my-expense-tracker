const express = require("express");
const rateLimit = require("express-rate-limit");
const transactionUpdateRateLimit = require("../middleware/transactionUpdateRateLimit");

const {
  addExpense,
  updateExpense,
  getAllExpense,
  deleteExpense,
  downloadExpenseExcel,
} = require("../controllers/expenseController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
const limitExpenseUpdates = rateLimit({
  ...transactionUpdateRateLimit,
  message: { message: "Too many expense edits. Please try again in a minute." },
});

router.post("/add", protect, addExpense);
router.get("/get", protect, getAllExpense);
router.get("/downloadexcel", protect, downloadExpenseExcel);
router.put("/:id", limitExpenseUpdates, protect, updateExpense);
router.delete("/:id", protect, deleteExpense);

module.exports = router;