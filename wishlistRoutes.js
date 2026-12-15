
const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");

// Get a user's wishlist
router.get("/:userId", async (req, res) => {
  try {
    const items = await Wishlist.find({
      userId: req.params.userId
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch wishlist",
      error: error.message
    });
  }
});

// Add an item to wishlist
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      productId,
      productType,
      itemName,
      image,
      category,
      color,
      price
    } = req.body;

    if (
      !userId ||
      !productId ||
      !["Outfit", "Accessory"].includes(productType) ||
      !itemName ||
      !image
    ) {
      return res.status(400).json({
        success: false,
        message: "userId, productId, productType, itemName and image are required"
      });
    }

    // Check whether this original product is already saved
    const existingItem = await Wishlist.findOne({
      userId,
      productId,
      productType
    });

    if (existingItem) {
      return res.status(409).json({
        success: false,
        message: "Item is already in wishlist"
      });
    }

    const item = await Wishlist.create({
      userId,
      productId,
      productType,
      itemName,
      image,
      category: category || "",
      color: color || "",
      price: Number(price) || 0
    });

    res.status(201).json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not add wishlist item",
      error: error.message
    });
  }
});

// Remove an item from wishlist
router.delete("/:id", async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "Browser ID is required"
      });
    }

    const item = await Wishlist.findOneAndDelete({
      _id: req.params.id,
      userId: userId
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Wishlist item not found"
      });
    }

    res.json({
      success: true,
      message: "Item removed from wishlist"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Could not remove wishlist item",
      error: error.message
    });
  }
});

module.exports = router;
