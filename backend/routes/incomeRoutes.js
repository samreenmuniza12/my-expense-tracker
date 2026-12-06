const express = require("express");
const rateLimit = require("express-rate-limit");
const transactionUpdateRateLimit = require("../middleware/transactionUpdateRateLimit");
const {
    addIncome,
    updateIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel,
} = require("../controllers/incomeController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
const limitIncomeUpdates = rateLimit({
    ...transactionUpdateRateLimit,
    message: { message: "Too many income edits. Please try again in a minute." },
});

router.post("/add", protect, addIncome);
router.get("/get", protect, getAllIncome);
router.get("/downloadexcel", protect, downloadIncomeExcel);
router.put("/:id", limitIncomeUpdates, protect, updateIncome);
router.delete("/:id", protect, deleteIncome);

module.exports = router;