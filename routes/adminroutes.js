const express = require("express");
const adminrouter = express.Router();
const { createDoctor, stats, adminBookAppointment } = require('../controllers/admincontroller');
const verifyToken = require('../middlewares/authmiddleware');
const checkRole = require('../middlewares/rolemiddleware');

adminrouter.post("/doctors", verifyToken, checkRole('admin'), createDoctor);
adminrouter.get("/stats", verifyToken, checkRole('admin'), stats);
adminrouter.post("/appointments", verifyToken, checkRole('admin'), adminBookAppointment);

module.exports = adminrouter;