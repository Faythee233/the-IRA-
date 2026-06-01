const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  appointmentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Appointment", 
    required: true 
  },
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  amount: { 
    type: Number, 
    required: true,
    min: 0
  },
  currency: { 
    type: String, 
    default: "NGN",
    uppercase: true,
    match: [/^[A-Z]{3}$/, 'Invalid currency code']
  },
  status: { 
    type: String, 
    enum: ["pending", "success", "failed", "refunded"], 
    default: "pending" 
  },
  paystackRef: { 
    type: String, 
    required: true,
    unique: true,
    match: [/^[A-Za-z0-9_\-]+$/, 'Invalid paystack reference']
  },
  transactionId: { 
    type: String, 
    default: null 
  },
  paidAt: { 
    type: Date, 
    default: null 
  }
}, { timestamps: true });

paymentSchema.index({ appointmentId: 1 });

module.exports =  mongoose.model("Payment", paymentSchema);