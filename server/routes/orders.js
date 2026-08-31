const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// GET all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Get Orders Error:", error);

    res.status(500).json({
      message: "Failed to get orders."
    });
  }
});


// GET order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json(order);
  } catch (error) {
    console.error("Get Order Details Error:", error);

    res.status(500).json({
      message: "Failed to get order details."
    });
  }
});


// CREATE order
router.post("/", async (req, res) => {
  try {
    const {
      crop,
      quantity,
      unit,
      price,
      buyerName,
      farmerName,
      buyerPhone,
      farmerPhone,
      spoilageRisk,
      status
    } = req.body;

    if (
      !crop ||
      quantity === undefined ||
      price === undefined ||
      !buyerName ||
      !farmerName
    ) {
      return res.status(400).json({
        message: "Required order information is missing."
      });
    }

    const order = await Order.create({
      crop,
      quantity,
      unit,
      price,
      buyerName,
      farmerName,
      buyerPhone,
      farmerPhone,
      spoilageRisk,
      status
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("Create Order Error:", error);

    res.status(500).json({
      message: "Failed to create order."
    });
  }
});


// UPDATE order status
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Status is required."
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found."
      });
    }

    res.json(order);
  } catch (error) {
    console.error("Update Order Status Error:", error);

    res.status(500).json({
      message: "Failed to update order status."
    });
  }
});


module.exports = router;