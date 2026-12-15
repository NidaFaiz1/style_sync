
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/Order");
const Outfit = require("../models/Outfit");
const Accessory = require("../models/Accessory");

// POST: Place Order
router.post("/", async (req, res) => {
  try {
    const { customer, items, paymentMethod } = req.body;

    // Validate customer
    if (
      !customer ||
      !customer.name?.trim() ||
      !customer.phone?.trim() ||
      !customer.city?.trim() ||
      !customer.address?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required customer details."
      });
    }

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty."
      });
    }

    // Validate payment
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Only Cash on Delivery is available."
      });
    }

    const verifiedItems = [];

    // Verify every product from MongoDB
    for (const item of items) {

      if (
        !mongoose.Types.ObjectId.isValid(item.productId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID."
        });
      }

      let product;
      let name;
      let category;
      let color;

      if (item.productType === "Outfit") {

        product = await Outfit.findById(item.productId);

        if (product) {
          name = product.outfitType;
          category = "Outfit";
          color = product.color;
        }

      } else if (item.productType === "Accessory") {

        product = await Accessory.findById(item.productId);

        if (product) {
          name = product.name;
          category = product.category;
          color = product.color;
        }

      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid product type."
        });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found in database."
        });
      }

      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product quantity."
        });
      }

      // Use original database price
      verifiedItems.push({
        productId: product._id.toString(),
        productType: item.productType,
        name,
        category,
        color,
        image: product.image,
        price: product.price,
        quantity
      });
    }

    // Calculate total using verified prices
    const subtotal = verifiedItems.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    const deliveryFee = 200;
    const total = subtotal + deliveryFee;

    // Create order in MongoDB
    const newOrder = await Order.create({
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        email: customer.email || "",
        city: customer.city.trim(),
        address: customer.address.trim()
      },

      items: verifiedItems,
      subtotal,
      deliveryFee,
      total,
      paymentMethod: "COD",
      orderStatus: "Pending"
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId: newOrder._id,
      total: newOrder.total
    });

  } catch (error) {

    console.error("Order Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to place order."
    });
  }
});

module.exports = router;
