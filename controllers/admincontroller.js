const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Payment = require('../models/Payment');
const bcrypt = require('bcryptjs');

const createDoctor = async (req, res) => {
	try {
		const { name, email, password, phone, gender, dob } = req.body;
		if (!name || !email || !password) return res.status(400).json({ error: 'Missing required fields' });
		const hashed = await bcrypt.hash(password, 10);
		const user = new User({ name, email: email.toLowerCase(), password: hashed, role: 'doctor', phone, gender, dob });
		await user.save();
		const u = user.toObject(); delete u.password;
		res.status(201).json({ doctor: u });
	} catch (err) {
		if (err && err.code === 11000) return res.status(409).json({ error: 'Email already exists' });
		res.status(500).json({ error: err.message });
	}
};

const stats = async (req, res) => {
	try {
		const users = await User.countDocuments();
		const doctors = await User.countDocuments({ role: 'doctor' });
		const appointments = await Appointment.countDocuments();
		const payments = await Payment.countDocuments();
		res.json({ users, doctors, appointments, payments });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const adminBookAppointment = async (req, res) => {
	try {
		// reuse appointment controller logic lightly
		const { patientId, doctorId, slotId, reason, date } = req.body;
		if (!patientId || !doctorId || !slotId || !date) return res.status(400).json({ error: 'Missing required fields' });
		const appointment = new Appointment({ patientId, doctorId, slotId, reason, date });
		await appointment.save();
		res.status(201).json({ appointment });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = { createDoctor, stats, adminBookAppointment };
