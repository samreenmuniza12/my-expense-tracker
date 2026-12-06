const express = require("express");
const { isIP } = require("node:net");
const rateLimit = require("express-rate-limit");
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
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    keyGenerator: (req) => {
        const vercelIp = process.env.VERCEL === "1" && req.get("x-vercel-forwarded-for");
        return rateLimit.ipKeyGenerator(vercelIp && isIP(vercelIp) ? vercelIp : req.ip);
    },
    message: { message: "Too many income edits. Please try again in a minute." },
});

router.post("/add", protect, addIncome);
router.get("/get", protect, getAllIncome);
router.get("/downloadexcel", protect, downloadIncomeExcel);
router.put("/:id", limitIncomeUpdates, protect, updateIncome);
router.delete("/:id", protect, deleteIncome);

module.exports = router;