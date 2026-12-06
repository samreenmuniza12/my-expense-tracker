const xlsx = require('xlsx');
const { isObjectIdOrHexString } = require('mongoose');
const Income = require('../models/Income');

// Add Income Source 
exports.addIncome = async (req, res) => {
    const userId = req.user.id;
    
    try {
        const { icon, source, amount, date } = req.body;
        //Validation check for the missing fields
        if (!source || !amount || !date) {
            return res.status(400).json({ message: "All fields are required." });
        }
        
        const newIncome = new Income({
            userId,  
            icon,
            source,
            amount: Number(amount),
            date: new Date(date)       
        });
        
        await newIncome.save();
        res.status(200).json(newIncome);   
    } catch (error) {
        res.status(500).json({message: "Server Error"});
    }
}

exports.updateIncome = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "Authorization denied" });
    }
    const { id } = req.params;
    const { source, amount, date, icon = "" } = req.body || {};

    if (!isObjectIdOrHexString(id)) {
        return res.status(400).json({ message: "Invalid income ID" });
    }
    if (typeof source !== "string" || !source.trim()) {
        return res.status(400).json({ message: "Source is required" });
    }
    if (!Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ message: "Amount should be a valid number greater than 0" });
    }
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: "A valid date is required" });
    }
    const incomeDate = new Date(date);
    if (!Number.isFinite(incomeDate.getTime()) || incomeDate.toISOString().slice(0, 10) !== date) {
        return res.status(400).json({ message: "A valid date is required" });
    }
    if (typeof icon !== "string") {
        return res.status(400).json({ message: "Invalid icon" });
    }

    try {
        const income = await Income.findOneAndUpdate(
            { _id: id, userId: req.user.id },
            { $set: { source: source.trim(), amount, date: incomeDate, icon } },
            { returnDocument: "after", runValidators: true }
        );
        if (!income) {
            return res.status(404).json({ message: "Income entry not found" });
        }
        return res.json(income);
    } catch {
        return res.status(500).json({ message: "Could not update income. Please try again." });
    }
};

//Get All Income Source
exports.getAllIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({ userId }).sort({ date: -1 }); 
        res.json(income);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}

// Delete Income Source 
exports.deleteIncome = async (req, res) => {
    try {
        await Income.findByIdAndDelete(req.params.id);
        res.json({ message: "Income source deleted successfully" });   
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}

// Download Income Source as Excel
exports.downloadIncomeExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({ userId }).sort({ date: -1 }); 
        //Prepare data for excel
        const data = income.map(item => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date,
        }));
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Income");
        xlsx.writeFile(wb, 'income_details.xlsx');
        res.download('income_details.xlsx');
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
}