const express = require("express");
const docrouter = express.Router();
const { listDoctors, getDoctor } = require('../controllers/doctorcontroller');
const verifyToken = require('../middlewares/authmiddleware');

// List doctors - public
docrouter.get("/", listDoctors);
// Get doctor profile - authenticated
docrouter.get("/:id", verifyToken, getDoctor);

module.exports = docrouter;

