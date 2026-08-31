// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  phone: {
    type: String,
    unique: true
  },
  role: {
    type: String,
    enum: ["farmer", "buyer", "fpo", "transporter", "admin"]
  }
});

module.exports = mongoose.model("User", userSchema);