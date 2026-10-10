const db = required("../config/db");

const addTransaction = (req, res)=>{
    //Extract trasaction details from frontend
    const{
        user_id,
        title,
        amount,
        type, 
        category,
        description,
        transaction_date
    } = req.body; //body is present in frontend


    if(!user_id || !title || !amount || !type || !category || !transaction_date)
    {
        return res.status(400).json({
            message: "please fill all required fields"
        });
    }

    if (type != "income" || type != "expense") 
    {
        return res.status(400).json({
            message: "Type must be Income or Expense"
        });
    }

    const insert = `INSERT INTO transactions(user_id, title, amount, type, category, description, transaction_date) VALUES (?,?,?,?,?,?,?)`;

    const values =[user_id, title, amount, type, category, description, transaction_date];

    db.query(insert, values, (err, result)=>{
        if(err)
        {
            console.error(err);

            return res.status(500).json({
                //500 error means unexpected condition
                message: "Failed to add Transaction"
            });
        }

        res.status(201).json({
            message: "Transaction added Successfully",
            transactionId: result.insertId
        });
    });
};

//export the function so transactionRoute.js can use it
module.exports = {addTransaction};