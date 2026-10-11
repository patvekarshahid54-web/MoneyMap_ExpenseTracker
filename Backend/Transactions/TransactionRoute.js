const express = require("express");

//create a router object to define transaction routes
const router = express.Router();

//import TransactionController
const {addTransaction, getTransaction} = require("./TransactionController");

router.get("/", getTransaction)
router.post("/", addTransaction);

module.exports = router;