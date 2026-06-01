const express = require("express");
const apptrouter = express.Router();
const { bookAppointment, getAppointmentsForPatient, getAppointmentsForDoctor, cancelAppointment } = require('../controllers/appointcontroller');
const verifyToken = require('../middlewares/authmiddleware');

apptrouter.post("/", verifyToken, bookAppointment);
apptrouter.get("/id", verifyToken, getAppointmentsForPatient);
apptrouter.get("/doctor/:id", verifyToken, getAppointmentsForDoctor);
apptrouter.put("/:id/cancel", verifyToken, cancelAppointment);

module.exports = apptrouter;

// 4tknight