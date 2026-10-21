const db = require("../config/db");

//get budget for user
const getBudget = (req, res) =>{
    const {user_id} = req.query;

    if(!user_id)
    {
        return res.status(400).json({
            message: "User id is required"
        });
    }

    const display = `SELECT id, user_id, category, amount, month, created_at FROM budgets WHERE id=? ORDER BY month DESC`;

    db.query(display, [user_id], (err, results) =>{
        if(err)
        {
            console.error("Get budget error:", err);
            return res.status(500).json({
                message: "Failed to fetch budget",
                error: err.message
            });
        }

        return res.status(200).json(results);
    });
}

//Add new Budget
const addBudget = (req, res)=>{
    const {user_id, category, amount, month} = req.body;

    if(!user_id || !category || amount === undefined || amount === null || !month)
    {
        return res.status(400).json({
            message: "All Field are required to fill"
        })
    }

    if(!Number.isFinite(Number(amount)) || Number(amount) <= 0)
    {
        return res.status(400).json({
            message: "Budget should be greater then 0"
        })
    }

    //store first day of transaction of selected month
     if (!/^\d{4}-\d{2}$/.test(month)) 
    {
        return res.status(400).json({
            message: "Month must be in YYYY-MM format"
        });
    }

    const budgetMonth = `${month}-01`;

    const insert = `INSERT INTO budgets (user_id, category, amount, month) values (?,?,?,?)`;

    db.query(insert, [user_id, category.trim(), Number(amount), budgetMonth], (err, result)=>{
        if(err)
        {
            if(err.code === "ER_DUP_ENTRY")
            {

                return res.status(409).json({
                    message: "Budget alredy exist for this month"
                });
            }
  
            console.error("Add buget error", err);
            
            return res.status(500).json({
                message: "failed to add budget",
                error: err.message
            });
        }

        return res.status(201).json({
            message: "Budget Added Successfully",
            budgetId: result.insertId
        });
    });
};

module.exports = {getBudget, addBudget}