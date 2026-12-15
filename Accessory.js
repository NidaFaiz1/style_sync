
const mongoose = require("mongoose");

const accessorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: ["Shoes", "Handbags", "Jewellery", "Hijabs"]
    },
    name: {
      type: String,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    price: {
  type: Number,
  required: true,
  min: 1
},
    description: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Accessory", accessorySchema);
