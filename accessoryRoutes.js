
const express = require("express");
const router = express.Router();
const Accessory = require("../models/Accessory");

// Get all accessories or filter by category
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.color) {
      filter.color = req.query.color;
    }

    const accessories = await Accessory.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: accessories.length,
      data: accessories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch accessories",
      error: error.message
    });
  }
});

// Add a new accessory
router.post("/", async (req, res) => {
  try {
    const accessory = await Accessory.create(req.body);

    res.status(201).json({
      success: true,
      data: accessory
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not add accessory",
      error: error.message
    });
  }
});

// Delete an accessory
router.delete("/:id", async (req, res) => {
  try {
    const accessory = await Accessory.findByIdAndDelete(req.params.id);

    if (!accessory) {
      return res.status(404).json({
        success: false,
        message: "Accessory not found"
      });
    }

    res.json({
      success: true,
      message: "Accessory deleted"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid accessory ID"
    });
  }
});

module.exports = router;
