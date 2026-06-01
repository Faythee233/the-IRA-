const Payment = require('../models/Payment');

const initialize = async (req, res) => {
	try {
		const { appointmentId, patientId, amount, currency } = req.body;
		if (!appointmentId || !patientId || !amount) return res.status(400).json({ error: 'Missing required fields' });

		const paystackRef = `ps_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
		const payment = new Payment({ appointmentId, patientId, amount, currency: (currency||'NGN').toUpperCase(), paystackRef });
		await payment.save();

		// In real integration we'd call Paystack here and return an authorization URL
		return res.status(201).json({ payment });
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
		const payload = req.body;
		// basic handler: update payment by paystackRef or transaction id
		const ref = payload.data && (payload.data.reference || payload.data.transaction_id || payload.data.id);
		if (!ref) return res.status(400).json({ received: true });

		const payment = await Payment.findOne({ paystackRef: ref }) || await Payment.findOne({ transactionId: ref });
		if (!payment) return res.status(200).json({ received: true });

		// Example mapping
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

