
const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true
    },
    productId: {
      type: String,
      required: true
    },
    productType: {
      type: String,
      enum: ["Outfit", "Accessory"],
      required: true
    },
    itemName: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: ""
    },
    color: {
      type: String,
      default: ""
    },
    price: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Wishlist", wishlistSchema);
