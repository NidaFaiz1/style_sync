
require("dotenv").config();
const mongoose = require("mongoose");
const Accessory = require("./models/Accessory");

const data = [];

const accessories = {
  Shoes: ["black", "gold", "silver", "nude", "white", "brown", "maroon"],
  Handbags: ["black", "beige", "brown", "gold", "white", "maroon", "navy"],
  Jewellery: ["gold", "silver", "pearl", "diamond", "emerald", "ruby", "minimal"]
};

for (const [category, colors] of Object.entries(accessories)) {
  for (const color of colors) {
    data.push({
      category,
      name: `${color} ${category}`,
      color: color.charAt(0).toUpperCase() + color.slice(1),
      image: `images/${category === "Shoes" ? "shoes" : category === "Handbags" ? "bag" : "jewellery"}-${color}.jpg`
    });
  }
}

async function seedAccessories() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Accessory.deleteMany({});
    await Accessory.insertMany(data);

    console.log("Accessories successfully added!");
    console.log("Total accessories:", data.length);
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedAccessories();
