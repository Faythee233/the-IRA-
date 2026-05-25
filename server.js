const express = require ('express');
const dotenv = require ('dotenv')
const mongoose = require('mongoose');
const authRoutes = require("./routes/auth routes");
const userRoutes = require("./routes/user routes");
const appointmentRoutes = require("./routes/appointment routes");
const doctorRoutes = require("./routes/doctor routes");
const paymentRoutes = require("./routes/payment routes");
const adminRoutes = require("./routes/admin routes");


// Load env vars
dotenv.config();

// Connect to database
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
};
connectDB();



const app = express();
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  },
})); // Body parser


// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);






const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 
module.exports = app;