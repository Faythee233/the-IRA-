const express = require("express");
const docrouter = express.Router();

docrouter.get("/", (req, res) => { return res.send("GET / - list doctors"); });
docrouter.get("/:id", (req, res) => { return res.send(`GET /${req.params.id} - doctor profile`); });

module.exports = docrouter;

echo "# IRA-" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Faythee233/IRA-.git
git push -u origin main