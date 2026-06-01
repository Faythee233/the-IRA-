(async () => {})();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const getAllUsers = async (req, res) => {
	try {
		const users = await User.find().select('-password');
		res.json({ users });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getUser = async (req, res) => {
	try {
		const user = await User.findById(req.params.id).select('-password');
		if (!user) return res.status(404).json({ error: 'User not found' });
		res.json({ user });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const updateUser = async (req, res) => {
	try {
		const updates = {};
		const allowed = ['name', 'email', 'phone', 'gender', 'dob', 'password'];
		for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];

		if (updates.password) {
			updates.password = await bcrypt.hash(updates.password, 10);
		}

		if (updates.email) updates.email = updates.email.toLowerCase();

		const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
		if (!user) return res.status(404).json({ error: 'User not found' });
		res.json({ user });
	} catch (err) {
		if (err && err.code === 11000) return res.status(409).json({ error: 'Duplicate field value' });
		res.status(500).json({ error: err.message });
	}
};

module.exports = { getAllUsers, getUser, updateUser };

