const Appointment = require('../models/Appointment');
const AvailabilitySlot = require('../models/AvailabilitySlot');

const bookAppointment = async (req, res) => {
	try {
		const { patientId, doctorId, slotId, reason, date } = req.body;
		if (!patientId || !doctorId || !slotId || !date) return res.status(400).json({ error: 'Missing required fields' });

		const slot = await AvailabilitySlot.findById(slotId);
		if (!slot) return res.status(404).json({ error: 'Slot not found' });
		if (slot.isBooked) return res.status(400).json({ error: 'Slot already booked' });

		const appointment = new Appointment({ patientId, doctorId, slotId, reason, date });
		await appointment.save();

		slot.isBooked = true;
		slot.appointmentId = appointment._id;
		await slot.save();

		res.status(201).json({ appointment });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getAppointmentsForPatient = async (req, res) => {
	try {
		const patientId = req.query.patientId;
		if (!patientId) return res.status(400).json({ error: 'patientId query required' });
		const appts = await Appointment.find({ patientId }).populate('doctorId', 'name email').populate('slotId');
		res.json({ appointments: appts });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getAppointmentsForDoctor = async (req, res) => {
	try {
		const doctorId = req.params.id;
		const appts = await Appointment.find({ doctorId }).populate('patientId', 'name email').populate('slotId');
		res.json({ appointments: appts });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const cancelAppointment = async (req, res) => {
	try {
		const id = req.params.id;
		const appt = await Appointment.findById(id);
		if (!appt) return res.status(404).json({ error: 'Appointment not found' });
		appt.status = 'cancelled';
		await appt.save();

		// free slot if present
		if (appt.slotId) {
			const slot = await AvailabilitySlot.findById(appt.slotId);
			if (slot) {
				slot.isBooked = false;
				slot.appointmentId = null;
				await slot.save();
			}
		}

		res.json({ appointment: appt });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = { bookAppointment, getAppointmentsForPatient, getAppointmentsForDoctor, cancelAppointment };

