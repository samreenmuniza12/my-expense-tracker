const xlsx = require('xlsx');
const { isObjectIdOrHexString } = require('mongoose');
const Expense = require('../models/Expense');

// Add Expense Source 
exports.addExpense = async (req, res) => {
   const userId = req.user.id;

    try {
      const { icon, category, amount, date } = req.body;
        if (!category || !amount) {
            return res.status(400).json({ message: "Category and Amount required." });
        }
        
        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount: Number(amount),
            date: new Date(date)
        });
        
        await newExpense.save();
        res.status(200).json(newExpense);   
    } catch (error) {
        res.status(500).json({message: "Server Error", error: error.message});
    }
}

exports.updateExpense = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Authorization denied" });
    }
    const { id } = req.params;
    const { category, amount, date, icon = "" } = req.body || {};

    if (!isObjectIdOrHexString(id)) {
        return res.status(400).json({ message: "Invalid expense ID" });
    }
    if (typeof category !== "string" || !category.trim()) {
        return res.status(400).json({ message: "Category is required" });
    }
    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ message: "Amount should be a valid number greater than 0" });
    }
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: "A valid date is required" });
    }
    const expenseDate = new Date(date);
    if (!Number.isFinite(expenseDate.getTime()) || expenseDate.toISOString().slice(0, 10) !== date) {
        return res.status(400).json({ message: "A valid date is required" });
    }
    if (typeof icon !== "string") {
        return res.status(400).json({ message: "Invalid icon" });
    }

    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            { $set: { category: category.trim(), amount, date: expenseDate, icon } },
            { returnDocument: "after", runValidators: true }
        );
        if (!expense) {
            return res.status(404).json({ message: "Expense entry not found" });
        }
        return res.json(expense);
    } catch {
        return res.status(500).json({ message: "Could not update expense. Please try again." });
    }
};

// Get All Expense Source 
exports.getAllExpense = async (req, res) => {
    const userId = req.user.id 
    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 }); 
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}

// Delete Expense Source 
exports.deleteExpense = async (req, res) => {
   try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: "Expense deleted successfully" });   
   } catch (error) {
        res.status(500).json({ message: "Server Error" });
   }
}

// Download Expense Source as Excel
exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 }); 
        
        const data = expense.map(item => ({
            Category: item.category,
            Amount: item.amount,
            Date: item.date,
        }));
        
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Expenses");
        xlsx.writeFile(wb, 'expense_details.xlsx');
        res.download('expense_details.xlsx');
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}