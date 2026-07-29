const mongoose = require("mongoose");

const ALLOWED_STATUSES = ["Pending", "Upcoming", "Confirmed", "In Progress", "Completed", "Cancelled"];
const ALLOWED_PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"];

const bookingSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  userId: { type: String, default: null, index: true }, // linked user ID
  customer: { type: String, required: true, trim: true },
  customerEmail: { type: String, required: true, trim: true, lowercase: true },
  service: { type: String, required: true, trim: true },
  vehicle: { type: String, required: true, trim: true },
  date: { type: String, required: true, index: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ALLOWED_STATUSES, default: "Upcoming", index: true },
  technician: { type: String, default: "-" },
  eta: { type: String, default: "" },
  paymentStatus: { type: String, enum: ALLOWED_PAYMENT_STATUSES, default: "Pending" },
  paymentMethod: { type: String, default: "Cash on Delivery" },
  esewaTransactionUuid: { type: String, unique: true, sparse: true },
  khaltiPidx: { type: String, unique: true, sparse: true },
  promoCode: { type: String, default: "" }
}, { timestamps: true });

// Valid state machine transitions helper
bookingSchema.methods.canTransitionTo = function(newStatus) {
  if (this.status === newStatus) return true;
  const validTransitions = {
    "Pending": ["Upcoming", "Confirmed", "Cancelled"],
    "Upcoming": ["Confirmed", "In Progress", "Cancelled"],
    "Confirmed": ["In Progress", "Completed", "Cancelled"],
    "In Progress": ["Completed", "Cancelled"],
    "Completed": [],
    "Cancelled": []
  };
  return (validTransitions[this.status] || []).includes(newStatus);
};

bookingSchema.statics.ALLOWED_STATUSES = ALLOWED_STATUSES;
bookingSchema.statics.ALLOWED_PAYMENT_STATUSES = ALLOWED_PAYMENT_STATUSES;

module.exports = mongoose.model("Booking", bookingSchema);
