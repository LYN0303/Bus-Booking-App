const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  number: { type: String, required: true, trim: true },

  capacity: { type: Number, required: true },

  from: { type: String, required: true, trim: true },
  to: { type: String, required: true, trim: true },

  journeyDate: { type: Date, required: true },
  departure: { type: String, required: true, trim: true },
  arrival: { type: String, required: true, trim: true },

  type: { type: String, required: true, trim: true },
  price: { type: Number, required: true },

  seatsBooked: { type: [String], default: [] },

  status: { type: String, default: "Yet To Start" },
});

module.exports = mongoose.model("buses", busSchema);