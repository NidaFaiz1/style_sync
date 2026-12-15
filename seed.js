
require("dotenv").config();
console.log("MongoDB URI loaded:", Boolean(process.env.MONGO_URI));
console.log("MongoDB key:", Object.keys(process.env).filter(k => k.includes("MONGO")));
const mongoose = require("mongoose");
const Outfit = require("./models/Outfit");

const colors = ["Black", "White", "Maroon", "Green", "Blue"];

const pakistaniOutfits = [
  "Shalwar Kameez",
  "Kurti",
  "Maxi",
  "Saree"
];

const westernOutfits = ["Maxi"];

async function seedOutfits() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const outfits = [];

    for (const type of pakistaniOutfits) {
      for (const color of colors) {
        outfits.push({
          fashionType: "Pakistani",
          outfitType: type,
          color,
          image: `images/pakistani-${color.toLowerCase()}-${type.toLowerCase().replaceAll(" ", "-")}.jpg`,
          price: 5000,
          description: `${color} Pakistani ${type}`
        });
      }
    }

    for (const type of westernOutfits) {
      for (const color of colors) {
        outfits.push({
          fashionType: "Western",
          outfitType: type,
          color,
          image: `images/western-${color.toLowerCase()}-${type.toLowerCase()}.jpg`,
          price: 5000,
          description: `${color} Western ${type}`
        });
      }
    }

    await Outfit.deleteMany({});
    await Outfit.insertMany(outfits);

    console.log("Outfits successfully added to MongoDB!");
    console.log("Total outfits:", outfits.length);

  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedOutfits();
