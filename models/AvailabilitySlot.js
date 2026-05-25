

const mongoose = require("mongoose");

const availabilitySlotSchema = new mongoose.Schema({
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  startTime: { 
    type: String, 
    required: true 
  },
  endTime: { 
    type: String, 
    required: true 
  },
  isBooked: { 
    type: Boolean, 
    default: false 
  },
  appointmentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Appointment", 
    default: null 
  }
}, { timestamps: true });

availabilitySlotSchema.index({ doctorId: 1, date: 1, startTime: 1 }, { unique: true });

module.exports = mongoose.model("AvailabilitySlot", availabilitySlotSchema);
