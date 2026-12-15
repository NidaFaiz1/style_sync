
const mongoose = require("mongoose");

const outfitSchema = new mongoose.Schema(
  {
    fashionType: {
      type: String,
      required: true,
      enum: ["Pakistani", "Western"]
    },
    outfitType: {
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
  min: 1,
  default: 5000
},
    description: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Outfit", outfitSchema);
