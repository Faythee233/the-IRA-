const express = require("express");
const docrouter = express.Router();

docrouter.get("/", (req, res) => { return res.send("GET / - list doctors"); });
docrouter.get("/:id", (req, res) => { return res.send(`GET /${req.params.id} - doctor profile`); });

module.exports = docrouter;

