const express = require("express");
const route = express.Router();

const { getBudgets, addBudget} = require("./BudgetController");

router.get("/", getBudgets);
router.post("/", addBudget);

module.exports = router;