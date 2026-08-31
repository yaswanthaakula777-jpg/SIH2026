const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    unit: {
      type: String,
      default: "kg"
    },

    price: {
      type: Number,
      required: true
    },

    status: {
      type: String,
      default: "Seller Confirmed"
    },

    buyerName: {
      type: String,
      required: true
    },

    farmerName: {
      type: String,
      required: true
    },

    buyerPhone: {
      type: String
    },

    farmerPhone: {
      type: String
    },

    date: {
      type: String,
      default: () => new Date().toISOString().split("T")[0]
    },

    spoilageRisk: {
      type: Number,
      default: 0
    },

    paymentDetails: {
      method: String,
      txId: String,
      amount: Number
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Order", orderSchema);