
/* =====================================
   STYLESYNC - ORDER MODEL
   ===================================== */

const mongoose = require("mongoose");

// Customer Information Schema
const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      default: ""
    },

    city: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      required: true,
      trim: true
    }
  },
  { _id: false }
);

// Product Information Schema
const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true
    },
    productType: {
  type: String,
  enum: ["Outfit", "Accessory"],
  required: true
},

    name: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    color: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  },
  { _id: false }
);

// Main Order Schema
const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: customerSchema,
      required: true
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: function(items) {
          return items.length > 0;
        },
        message: "Order must contain at least one product."
      }
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    },

    deliveryFee: {
      type: Number,
      default: 200,
      min: 0
    },

    total: {
      type: Number,
      required: true,
      min: 0
    },

    paymentMethod: {
      type: String,
      enum: ["COD"],
      default: "COD"
    },

    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Shipped",
        "Delivered",
        "Cancelled"
      ],
      default: "Pending"
    }
  },

  {
    timestamps: true
  }
);

// Export Model
module.exports = mongoose.model("Order", orderSchema);
