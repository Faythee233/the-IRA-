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
    default: "NGN" 
  },
  status: { 
    type: String, 
    enum: ["pending", "success", "failed", "refunded"], 
    default: "pending" 
  },
  paystackRef: { 
    type: String, 
    required: true,
    unique: true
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
paymentSchema.index({ paystackRef: 1 }, { unique: true });

module.exports = mongoose.model("Payment", paymentSchema);