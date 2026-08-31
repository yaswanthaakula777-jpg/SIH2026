const mongoose = require("mongoose");

const produceSchema = new mongoose.Schema(
  {
    farmerName: {
      type: String,
      required: true
    },

    farmerPhone: {
      type: String,
      required: true
    },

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

    location: {
      type: String,
      required: true
    },

    harvestDate: {
      type: String
    },

    freshness: {
      type: Number,
      default: 95
    },

    spoilageRisk: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      default: "available"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Produce", produceSchema);