const express = require("express");
const paymentrouter = express.Router();

paymentrouter.post("/initialize", (req, res) => { return res.send("POST /initialize - start payment"); });
paymentrouter.get("/history", (req, res) => { return res.send("GET /history - payment history"); });
paymentrouter.post("/webhook", (req, res) => { return res.send("POST /webhook - payment webhook"); });

module.exports = paymentrouter;

