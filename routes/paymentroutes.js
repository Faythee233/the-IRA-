const express = require("express");
const paymentrouter = express.Router();
const { initialize, history, webhook } = require('../controllers/paymentcontroller');
const verifyToken = require('../middlewares/authmiddleware');

paymentrouter.post("/initialize", verifyToken, initialize);
paymentrouter.get("/history", verifyToken, history);
paymentrouter.post("/webhook", webhook); // Webhook - no auth (Paystack calls it)

module.exports = paymentrouter;

