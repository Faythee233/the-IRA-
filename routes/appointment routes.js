const express = require("express");
const apptrouter = express.Router();

apptrouter.post("/", (req, res) => { return res.send("POST / - book appointment"); });
apptrouter.get("/id", (req, res) => { return res.send("GET /me - my appointments"); });
apptrouter.get("/doctor/:id", (req, res) => { return res.send(`GET /doctor/${req.params.id} - doctor appointments`); });
apptrouter.put("/:id/cancel", (req, res) => { return res.send(`PUT /${req.params.id}/cancel - cancel appointment`); });

module.exports = apptrouter;