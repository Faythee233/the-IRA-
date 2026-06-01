const express = require ('express');
const dotenv = require ('dotenv')
const mongoose = require('mongoose');
const authRoutes = require("./routes/authroutes");
const userRoutes = require("./routes/userroutes");
const appointmentRoutes = require("./routes/appointmentroutes");
const doctorRoutes = require("./routes/doctorroutes");
const paymentRoutes = require("./routes/paymentroutes");
const adminRoutes = require("./routes/adminroutes");


// Load env vars
dotenv.config();

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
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