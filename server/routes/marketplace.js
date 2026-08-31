const express = require("express");
const router = express.Router();
const Produce = require("../models/Produce");

// GET all produce
router.get("/produce", async (req, res) => {
  try {
    const { crop, location } = req.query;

    const filter = {};

    if (crop) {
      filter.crop = { $regex: crop, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    const produce = await Produce.find(filter).sort({ createdAt: -1 });

    res.json(produce);
  } catch (error) {
    console.error("Get Produce Error:", error);

    res.status(500).json({
      message: "Failed to get produce."
    });
  }
});


// GET produce by ID
router.get("/produce/:id", async (req, res) => {
  try {
    const produce = await Produce.findById(req.params.id);

    if (!produce) {
      return res.status(404).json({
        message: "Produce listing not found."
      });
    }

    res.json(produce);
  } catch (error) {
    console.error("Get Produce Details Error:", error);

    res.status(500).json({
      message: "Failed to get produce details."
    });
  }
});


// ADD new produce
router.post("/produce", async (req, res) => {
  try {
    const {
      farmerName,
      farmerPhone,
      crop,
      quantity,
      unit,
      price,
      location,
      harvestDate,
      freshness,
      spoilageRisk,
      status
    } = req.body;

    if (
      !farmerName ||
      !farmerPhone ||
      !crop ||
      quantity === undefined ||
      price === undefined ||
      !location
    ) {
      return res.status(400).json({
        message: "Required produce information is missing."
      });
    }

    const produce = await Produce.create({
      farmerName,
      farmerPhone,
      crop,
      quantity,
      unit,
      price,
      location,
      harvestDate,
      freshness,
      spoilageRisk,
      status
    });

    res.status(201).json({
      success: true,
      listing: produce
    });
  } catch (error) {
    console.error("Add Produce Error:", error);

    res.status(500).json({
      message: "Failed to add produce."
    });
  }
});


module.exports = router;