const mongoose = require("mongoose");

const PilotTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  pilotId: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PilotToken", PilotTokenSchema);