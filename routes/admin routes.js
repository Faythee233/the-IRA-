const express = require("express");
const adminrouter = express.Router();

adminrouter.post("/doctors", (req, res) => { return res.send("POST /doctors - create doctor account"); });
adminrouter.get("/stats", (req, res) => { return res.send("GET /stats - admin stats"); });
adminrouter.post("/appointments", (req, res) => { return res.send("POST /appointments - admin book appointment"); });

module.exports = adminrouter;