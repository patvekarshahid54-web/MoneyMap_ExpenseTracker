const express = require("express");

//create a router object to define transaction routes
const router = express.Router();

//import TransactionController
const {addTransaction, getTransaction, updateTransaction} = require("./TransactionController");

//display transaction
router.get("/", getTransaction);

//insert transaction
router.post("/", addTransaction);

//update transaction
router.put("/", updateTransaction);

module.exports = router;