
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  slotId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "AvailabilitySlot", 
    required: true 
  },
  status: { 
    type: String, 
    enum: ["pending", "confirmed", "cancelled", "completed"], 
    default: "pending" 
  },
  reason: { 
    type: String, 
    trim: true 
  },
  notes: { 
    type: String, 
    trim: true 
  },
  paymentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Payment", 
    default: null 
  },
  date: { 
    type: Date, 
    required: true 
  }
}, { timestamps: true });

appointmentSchema.index({ doctorId: 1, date: 1 });
appointmentSchema.index({ patientId: 1, date: 1 }); // explain this index 

module.exports = mongoose.model("Appointment", appointmentSchema);
