const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signUp = async (req, res) => {
	try {
		const { name, email, password, role, phone, gender, dob } = req.body;
		if (!name || !email || !password) {
			return res.status(400).json({ error: 'Name, email and password are required' });
		}

		const existing = await User.findOne({ email: email.toLowerCase() });
		if (existing) {
			return res.status(409).json({ error: 'Email already registered' });
		}

		const hashed = await bcrypt.hash(password, 10);
		const user = new User({
			name,
			email: email.toLowerCase(),
			password: hashed,
			role,
			phone,
			gender,
			dob,
		});

		await user.save();

		const token = jwt.sign(
			{ id: user._id, role: user.role },
			process.env.JWT_SECRET || 'secret',
			{ expiresIn: '7d' }
		);

		const userObj = user.toObject();
		delete userObj.password;

		return res.status(201).json({ user: userObj, token });
	} catch (err) {
		if (err && err.code === 11000) {
			return res.status(409).json({ error: 'Duplicate field value' });
		}
		return res.status(500).json({ error: err.message });
	}
};

const signIn = async (req, res) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({ error: 'Email and password required' });
		}

		const user = await User.findOne({ email: email.toLowerCase() });
		if (!user) return res.status(401).json({ error: 'Invalid credentials' });

		const match = await bcrypt.compare(password, user.password);
		if (!match) return res.status(401).json({ error: 'Invalid credentials' });

		const token = jwt.sign(
			{ id: user._id, role: user.role },
			process.env.JWT_SECRET,
			{ expiresIn: '7d' }
		);

		const userObj = user.toObject();
		delete userObj.password;

		return res.json({ user: userObj, token });
	} catch (err) {
		return res.status(500).json({ error: err.message });
	}
};

module.exports = { signUp, signIn };

