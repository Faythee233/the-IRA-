const crypto = require('crypto');
const Payment = require('../models/Payment');

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_BASE_URL = process.env.PAYSTACK_BASE_URL || 'https://api.paystack.co';

const initialize = async (req, res) => {
	try {
		const { appointmentId, patientId, email, amount, currency, callback_url } = req.body;
		if (!appointmentId || !patientId || !amount || !email) {
			return res.status(400).json({ error: 'Missing required fields: appointmentId, patientId, email, amount' });
		}
		if (!PAYSTACK_SECRET_KEY) {
			return res.status(500).json({ error: 'Paystack secret key is not configured' });
		}

		const paystackRef = `ps_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
		const requestBody = {
			email,
			amount: Math.round(amount * 100),
			currency: (currency || 'NGN').toUpperCase(),
			reference: paystackRef,
			metadata: { appointmentId, patientId },
		};

		if (callback_url || process.env.PAYSTACK_CALLBACK_URL) {
			requestBody.callback_url = callback_url || process.env.PAYSTACK_CALLBACK_URL;
		}

		const response = await fetch(`${PAYSTACK_BASE_URL}/transaction/initialize`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(requestBody),
		});

		const data = await response.json();
		if (!response.ok || !data.status) {
			return res.status(502).json({ error: 'Paystack initialization failed', details: data });
		}

		const payment = new Payment({
			appointmentId,
			patientId,
			email,
			amount,
			currency: requestBody.currency,
			paystackRef,
			status: 'pending',
			authorizationUrl: data.data.authorization_url,
			transactionId: null,
		});
		await payment.save();

		return res.status(201).json({
			payment,
			authorizationUrl: data.data.authorization_url,
		});
	} catch (err) {
		if (err && err.code === 11000) return res.status(409).json({ error: 'Duplicate reference' });
		res.status(500).json({ error: err.message });
	}
};

const history = async (req, res) => {
	try {
		const patientId = req.query.patientId;
		const q = patientId ? { patientId } : {};
		const payments = await Payment.find(q).sort('-createdAt');
		res.json({ payments });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const webhook = async (req, res) => {
	try {
		if (!PAYSTACK_SECRET_KEY) {
			return res.status(500).json({ error: 'Paystack secret key is not configured' });
		}

		const signature = req.headers['x-paystack-signature'];
		if (signature) {
			const hash = crypto.createHmac('sha512', PAYSTACK_SECRET_KEY).update(req.rawBody).digest('hex');
			if (hash !== signature) {
				return res.status(400).json({ error: 'Invalid Paystack webhook signature' });
			}
		}

		const payload = req.body;
		const ref = payload.data && (payload.data.reference || payload.data.transaction_id || payload.data.id);
		if (!ref) return res.status(400).json({ received: true });

		const payment = await Payment.findOne({ paystackRef: ref }) || await Payment.findOne({ transactionId: ref });
		if (!payment) return res.status(200).json({ received: true });

		if (payload.event === 'charge.success' || payload.data.status === 'success') {
			payment.status = 'success';
			payment.transactionId = payload.data.transaction || payload.data.id || payment.transactionId;
			payment.paidAt = new Date();
		} else if (payload.event === 'charge.failed' || payload.data.status === 'failed') {
			payment.status = 'failed';
		}
		await payment.save();

		res.status(200).json({ received: true });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = { initialize, history, webhook };

