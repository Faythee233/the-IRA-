const User = require('../models/User');
const AvailabilitySlot = require('../models/AvailabilitySlot');

const listDoctors = async (req, res) => {
	try {
		const doctors = await User.find({ role: 'doctor' }).select('-password');
		res.json({ doctors });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getDoctor = async (req, res) => {
	try {
		const id = req.params.id;
		const doctor = await User.findById(id).select('-password');
		if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
		const slots = await AvailabilitySlot.find({ doctorId: id }).sort('date startTime');
		res.json({ doctor, slots });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = { listDoctors, getDoctor };
