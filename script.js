/* STYLESYNC - JAVASCRIPT
   Note: prices are sample estimates for the university project.
*/

const fashionType = document.getElementById("fashionType");
const outfitType = document.getElementById("outfitType");
const dressColor = document.getElementById("dressColor");
const occasion = document.getElementById("occasion");
const budgetInput = document.getElementById("budget");
const styleForm = document.getElementById("styleForm");
const recommendationResults = document.getElementById("recommendationResults");
const resultsSection = document.getElementById("results-section");
const styleScore = document.getElementById("styleScore");
const scoreMessage = document.getElementById("scoreMessage");
const estimatedCost = document.getElementById("estimatedCost");
const totalBudget = document.getElementById("totalBudget");
const remainingBudget = document.getElementById("remainingBudget");
const budgetMessage = document.getElementById("budgetMessage");
const tryAnotherBtn = document.getElementById("tryAnotherBtn");
const browseGrid = document.getElementById("browseGrid");
const browseCount = document.getElementById("browseCount");
const wishlistGrid = document.getElementById("wishlistGrid");
const wishlistEmpty = document.getElementById("wishlistEmpty");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const wishlistMessage = document.getElementById("wishlistMessage");

const loadingMessage = document.getElementById("loadingMessage");
const colors = ["Black", "White", "Maroon", "Green", "Blue"];

const outfitOptions = {
  Pakistani: ["Shalwar Kameez", "Kurti", "Maxi", "Saree"],
  Western: ["Maxi"]
};

const dressDatabase = {
  Pakistani: {
    "Shalwar Kameez": {
      Black: "images/pakistani-black-shalwar-kameez.jpg",
      White: "images/pakistani-white-shalwar-kameez.jpg",
      Maroon: "images/pakistani-maroon-shalwar-kameez.jpg",
      Green: "images/pakistani-green-shalwar-kameez.jpg",
      Blue: "images/pakistani-blue-shalwar-kameez.jpg"
    },
    Kurti: {
      Black: "images/pakistani-black-kurti.jpg",
      White: "images/pakistani-white-kurti.jpg",
      Maroon: "images/pakistani-maroon-kurti.jpg",
      Green: "images/pakistani-green-kurti.jpg",
      Blue: "images/pakistani-blue-kurti.jpg"
    },
    Maxi: {
      Black: "images/pakistani-black-maxi.jpg",
      White: "images/pakistani-white-maxi.jpg",
      Maroon: "images/pakistani-maroon-maxi.jpg",
      Green: "images/pakistani-green-maxi.jpg",
      Blue: "images/pakistani-blue-maxi.jpg"
    },
    Saree: {
      Black: "images/pakistani-black-saree.jpg",
      White: "images/pakistani-white-saree.jpg",
      Maroon: "images/pakistani-maroon-saree.jpg",
      Green: "images/pakistani-green-saree.jpg",
      Blue: "images/pakistani-blue-saree.jpg"
    }
  },
  Western: {
    Maxi: {
      Black: "images/western-black-maxi.jpg",
      White: "images/western-white-maxi.jpg",
      Maroon: "images/western-maroon-maxi.jpg",
      Green: "images/western-green-maxi.jpg",
      Blue: "images/western-blue-maxi.jpg"
    }
  }
};

const accessoryItems = [
  { category: "Shoes", name: "Black Shoes", image: "images/shoes-black.jpg", color: "Black", price: 2500 },
  { category: "Shoes", name: "Brown Shoes", image: "images/shoes-brown.jpg", color: "Brown", price: 2400 },
  { category: "Shoes", name: "Gold Shoes", image: "images/shoes-gold.jpg", color: "Gold", price: 2600 },
  { category: "Shoes", name: "Maroon Shoes", image: "images/shoes-maroon.jpg", color: "Maroon", price: 2500 },
  { category: "Shoes", name: "Nude Shoes", image: "images/shoes-nude.jpg", color: "Nude", price: 2400 },
  { category: "Shoes", name: "Silver Shoes", image: "images/shoes-silver.jpg", color: "Silver", price: 2600 },
  { category: "Shoes", name: "White Shoes", image: "images/shoes-white.jpg", color: "White", price: 2400 },

  { category: "Handbags", name: "Beige Handbag", image: "images/bag-beige.jpg", color: "Beige", price: 3000 },
  { category: "Handbags", name: "Black Handbag", image: "images/bag-black.jpg", color: "Black", price: 3000 },
  { category: "Handbags", name: "Brown Handbag", image: "images/bag-brown.jpg", color: "Brown", price: 3000 },
  { category: "Handbags", name: "Gold Handbag", image: "images/bag-gold.jpg", color: "Gold", price: 3200 },
  { category: "Handbags", name: "Maroon Handbag", image: "images/bag-maroon.jpg", color: "Maroon", price: 3000 },
  { category: "Handbags", name: "Navy Handbag", image: "images/bag-navy.jpg", color: "Navy", price: 3000 },
  { category: "Handbags", name: "White Handbag", image: "images/bag-white.jpg", color: "White", price: 3000 },

  { category: "Jewellery", name: "Diamond Jewellery", image: "images/jewellery-diamond.jpg", color: "Diamond", price: 2500 },
  { category: "Jewellery", name: "Emerald Jewellery", image: "images/jewellery-emerald.jpg", color: "Emerald", price: 2500 },
  { category: "Jewellery", name: "Gold Jewellery", image: "images/jewellery-gold.jpg", color: "Gold", price: 2000 },
  { category: "Jewellery", name: "Minimal Jewellery", image: "images/jewellery-minimal.jpg", color: "Minimal", price: 1500 },
  { category: "Jewellery", name: "Pearl Jewellery", image: "images/jewellery-pearl.jpg", color: "Pearl", price: 2200 },
  { category: "Jewellery", name: "Ruby Jewellery", image: "images/jewellery-ruby.jpg", color: "Ruby", price: 2300 },
  { category: "Jewellery", name: "Silver Jewellery", image: "images/jewellery-silver.jpg", color: "Silver", price: 2200 },
];

const dressPrice = 5000;
const USER_ID_KEY = "stylesyncBrowserId";

let browserUserId = localStorage.getItem(USER_ID_KEY);

if (!browserUserId) {
  browserUserId = crypto.randomUUID();
  localStorage.setItem(USER_ID_KEY, browserUserId);
}

let wishlist = [];

function money(amount) {
  return `PKR ${Number(amount).toLocaleString("en-PK")}`;
}

function updateOutfitOptions() {
  const selectedFashion = fashionType.value;
  outfitType.innerHTML = "";

  if (!selectedFashion || !outfitOptions[selectedFashion]) {
    outfitType.disabled = true;
    outfitType.innerHTML = '<option value="">First select fashion type</option>';
    return;
  }

  outfitType.add(new Option("Select Outfit", ""));
  outfitOptions[selectedFashion].forEach(outfit => {
    outfitType.add(new Option(outfit, outfit));
  });
  outfitType.disabled = false;
}

function getDress(fashion, outfit, color) {
  const image = dressDatabase[fashion]?.[outfit]?.[color];
  if (!image) return null;

  return {
    category: fashion,
    type: "Outfit",
    name: `${color} ${outfit}`,
    image,
    price: dressPrice,
    description: `${fashion} fashion • ${color}`
  };
}

function getAccessories(color, eventName) {
  let shoeColor = "Black";
  let bagColor = "Black";
  let jewelleryColor = "Gold";

  if (color === "White") {
    shoeColor = "Nude";
    bagColor = "Beige";
    jewelleryColor = "Pearl";
  } else if (color === "Maroon") {
    shoeColor = "Maroon";
    bagColor = "Maroon";
    jewelleryColor = "Ruby";
  } else if (color === "Green") {
    shoeColor = "Gold";
    bagColor = "Gold";
    jewelleryColor = "Emerald";
  } else if (color === "Blue") {
    shoeColor = "Silver";
    bagColor = "Navy";
    jewelleryColor = "Silver";
  }

  if (["Casual", "University", "Office"].includes(eventName)) {
    jewelleryColor = "Minimal";
  }

  const find = (category, itemColor) =>
    accessoryItems.find(item =>
      item.category === category && item.color === itemColor
    );

  return [
    find("Shoes", shoeColor),
    find("Handbags", bagColor),
    find("Jewellery", jewelleryColor)
  ].filter(Boolean);
}

function cardHTML(item, buttonText = "♡ Add to Wishlist", buttonClass = "wishlist-btn") {
  // MongoDB product ID cart aur order ke liye zaroori hai.
  const productId = item.productId || item._id || item.id || "";

  // Fashion category Pakistani/Western ho to Outfit, warna Accessory.
  const productType = item.productType ||
    (["Pakistani", "Western"].includes(item.category) ? "Outfit" : "Accessory");

  const cartProduct = {
    id: String(productId),
    productId: String(productId),
    productType: productType,
    name: item.name || "",
    category: item.category || "",
    color: item.color || "",
    image: item.image || "",
    price: Number(item.price || 0)
  };

  return `
    <article class="recommendation-card">
      <div class="card-image-wrap">
        <img src="${item.image || ""}" alt="${item.name || "StyleSync item"}" loading="lazy">
      </div>

      <div class="card-content">
        <span class="card-type">${item.type || item.category || ""}</span>
        <h3>${item.name || "Unnamed item"}</h3>
        <p>${item.description || `${item.color || ""} ${item.category || ""}`}</p>

        ${item.price ? `<div class="price">${money(item.price)}</div>` : ""}

        <button type="button"
          class="${buttonClass}"
          data-action="${buttonClass === "remove-btn" ? "remove" : "save"}"
data-id="${item._id || ""}"
data-product-id="${item.productId || item._id || item.id || ""}"
data-product-type="${item.productType || (["Pakistani", "Western"].includes(item.category) ? "Outfit" : "Accessory")}"
data-name="${item.name || ""}"
data-image="${item.image || ""}"
data-price="${item.price || 0}"
data-category="${item.category || ""}"
data-color="${item.color || ""}">
          ${buttonText}
        </button>

        ${buttonClass === "wishlist-btn" ? `
          <button type="button"
            class="add-to-cart-btn"
            data-add-cart
            data-cart-item="${encodeURIComponent(JSON.stringify(cartProduct))}">
            Add to Cart
          </button>
        ` : ""}
      </div>
    </article>`;
}

const API_URL = "http://localhost:5000/api";

async function renderBrowse(filter = "All") {
  try {
    // MongoDB se outfits aur accessories fetch karein
    const [outfitResponse, accessoryResponse] = await Promise.all([
      fetch(`${API_URL}/outfits`),
      fetch(`${API_URL}/accessories`)
    ]);

    if (!outfitResponse.ok || !accessoryResponse.ok) {
      throw new Error("Failed to load collection data");
    }

    const outfitResult = await outfitResponse.json();
    const accessoryResult = await accessoryResponse.json();
        // Database records ko website cards ke format mein convert karein
    const dresses = (outfitResult.data || []).map(item => ({
      _id: item._id,
      category: item.fashionType,
      type: item.outfitType,
      name: `${item.color} ${item.outfitType}`,
      color: item.color,
      image: item.image,
      price: item.price,
      description: item.description || `${item.fashionType} fashion`
    }));

    const accessories = (accessoryResult.data || []).map(item => ({
      _id: item._id,
      category: item.category,
      type: item.category,
      name: item.name,
      color: item.color,
      image: item.image,
      price: item.price,
      description: item.description || `${item.color} ${item.category}`
    }));

    const allItems = [...dresses, ...accessories];

    const shown = filter === "All"
      ? allItems
      : allItems.filter(item =>
          item.category === filter || item.type === filter
        );

    browseGrid.innerHTML = shown.length
      ? shown.map(item => cardHTML(item)).join("")
      : "<p>No items found.</p>";

    browseCount.textContent = `Showing ${shown.length} items`;

  } catch (error) {
    console.error("Browse Collection Error:", error);
    browseGrid.innerHTML = "<p>Unable to load collection. Please try again.</p>";
    browseCount.textContent = "Collection loading failed";
  }
}


async function renderWishlist() {
  try {
    const response = await fetch(
      `${API_URL}/wishlist/${encodeURIComponent(browserUserId)}`
    );

    if (!response.ok) {
      throw new Error("Wishlist could not load");
    }

    const result = await response.json();

    wishlist = (result.data || []).map(item => ({
      _id: item._id,                   // Wishlist document ID
      productId: item.productId || "", // Original product ID
      productType: item.productType || "",
      name: item.itemName,
      image: item.image,
      category: item.category,
      color: item.color || "",
      type: item.category,
      price: item.price,
      description: "Saved from StyleSync collection"
    }));

    wishlistGrid.innerHTML = wishlist.map(item =>
      cardHTML(item, "Remove from Wishlist", "remove-btn")
    ).join("");

    wishlistEmpty.hidden = wishlist.length > 0;

  } catch (error) {
    console.error("Wishlist Error:", error);
    wishlistGrid.innerHTML =
      "<p>Unable to load wishlist. Please try again.</p>";
  }
}



async function addToWishlist(item) {
  try {
    wishlistMessage.textContent = "Saving item...";

    const productId = item.productId || item._id || item.id || "";

    const productType = item.productType ||
      (["Pakistani", "Western"].includes(item.category)
        ? "Outfit"
        : "Accessory");

    if (!productId || !["Outfit", "Accessory"].includes(productType)) {
      throw new Error("Original product ID or product type is missing.");
    }

    const response = await fetch(`${API_URL}/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: browserUserId,
        productId: String(productId),
        productType,
        itemName: item.name,
        image: item.image,
        category: item.category,
        color: item.color || "",
        price: item.price || 0
      })
    });

    const result = await response.json();

    if (response.status === 409) {
      wishlistMessage.textContent =
        "This item is already in your wishlist.";
      alert("This item is already in your wishlist.");
      return;
    }

    if (!response.ok) {
      throw new Error(result.message || "Unable to save item");
    }

    await renderWishlist();

    wishlistMessage.textContent = "Item added successfully!";
    alert("Item added to your wishlist!");

  } catch (error) {
    console.error("Add Wishlist Error:", error);

    wishlistMessage.textContent =
      "Unable to add item. Please try again.";

    alert(error.message || "Unable to add item. Please try again.");
  }
}


function calculateScore(fashion, outfit, color, eventName) {
  let score = 70;

  if (
    fashion === "Pakistani" &&
    ["Shalwar Kameez", "Kurti", "Saree", "Maxi"].includes(outfit)
  ) {
    score += 10;
  }

  if (["Wedding", "Eid", "Mehndi", "Party"].includes(eventName)) {
    score += 10;
  }

  if (colors.includes(color)) {
    score += 10;
  }

  return Math.min(score, 100);
}

function getScoreMessage(score) {
  if (score >= 95) {
    return "Your selected outfit and accessories form a coordinated look.";
  }

  if (score >= 85) {
    return "A balanced combination based on your selected color and occasion.";
  }

  return "Your look is ready. Try another color or occasion to compare combinations.";
}
styleForm.addEventListener("submit", async event => {
  event.preventDefault();

  const fashion = fashionType.value;
  const outfit = outfitType.value;
  const color = dressColor.value;
  const eventName = occasion.value;
  const userBudget = Number(budgetInput.value);

  if (
    !fashion ||
    !outfit ||
    !color ||
    !eventName ||
    !Number.isFinite(userBudget) ||
    userBudget < 1000
  ) {
    alert("Please complete all fields and enter a budget of at least PKR 1,000.");
    return;
  }

  try {
    loadingMessage.hidden = false;

    // 1. Get exact outfit from MongoDB
    const outfits = await getOutfitRecommendations(
      fashion,
      outfit,
      color
    );

    if (outfits.length === 0) {
      loadingMessage.hidden = true;
      alert("No matching outfit found in MongoDB. Please check your database.");
      return;
    }

    // 2. Select matching outfit
    const selectedOutfit = outfits[0];

    const dress = {
      ...selectedOutfit,
      name: `${selectedOutfit.color} ${selectedOutfit.outfitType}`,
      type: selectedOutfit.outfitType,
      category: selectedOutfit.fashionType
    };

    // 3. Select accessory colors
    let shoeColor = "Black";
    let bagColor = "Black";
    let jewelleryColor = "Gold";

    if (color === "White") {
      shoeColor = "Nude";
      bagColor = "Beige";
      jewelleryColor = "Pearl";

    } else if (color === "Maroon") {
      shoeColor = "Maroon";
      bagColor = "Maroon";
      jewelleryColor = "Ruby";

    } else if (color === "Green") {
      shoeColor = "Gold";
      bagColor = "Gold";
      jewelleryColor = "Emerald";

    } else if (color === "Blue") {
      shoeColor = "Silver";
      bagColor = "Navy";
      jewelleryColor = "Silver";
    }

    if (["Casual", "University", "Office"].includes(eventName)) {
      jewelleryColor = "Minimal";
    }

    // 4. Get accessories from MongoDB
    const [shoes, handbags, jewellery] = await Promise.all([
      getAccessoriesFromAPI("Shoes", shoeColor),
      getAccessoriesFromAPI("Handbags", bagColor),
      getAccessoriesFromAPI("Jewellery", jewelleryColor)
    ]);

    const accessories = [
      ...shoes,
      ...handbags,
      ...jewellery
    ];

    if (
      shoes.length === 0 ||
      handbags.length === 0 ||
      jewellery.length === 0
    ) {
      loadingMessage.hidden = true;
      alert("Some matching accessories are missing in MongoDB. Please check your database.");
      return;
    }

    // 5. Display complete recommendations
    const lookItems = [dress, ...accessories];

    recommendationResults.innerHTML = lookItems
      .map(item => cardHTML(item))
      .join("");

    // 6. Calculate budget
    const total = lookItems.reduce(
      (sum, item) => sum + Number(item.price || 0),
      0
    );

    estimatedCost.textContent = money(total);
    totalBudget.textContent = money(userBudget);

    const remaining = userBudget - total;

    remainingBudget.textContent =
      remaining >= 0
        ? money(remaining)
        : `- ${money(Math.abs(remaining))}`;

    if (remaining >= 0) {
      budgetMessage.textContent =
        "Your complete sample look is within your budget.";

      budgetMessage.style.color = "#26734d";

    } else {
      budgetMessage.textContent =
        `This complete sample look is ${money(Math.abs(remaining))} over your budget.`;

      budgetMessage.style.color = "#b33a3a";
    }

    // 7. Calculate style score
    const score = calculateScore(
      fashion,
      outfit,
      color,
      eventName
    );

    styleScore.textContent = score;
    scoreMessage.textContent = getScoreMessage(score);

    // 8. Show results
    loadingMessage.hidden = true;
    resultsSection.classList.add("show");

    resultsSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    console.log("MongoDB recommendations loaded successfully!");
    console.log("Outfit:", dress);
    console.log("Accessories:", accessories);

  } catch (error) {
    loadingMessage.hidden = true;

    console.error("Recommendation Error:", error);

    alert("Unable to load recommendations. Please check your backend server and MongoDB connection.");
  }
});

fashionType.addEventListener("change", updateOutfitOptions);

tryAnotherBtn.addEventListener("click", () => {
  styleForm.reset();
  updateOutfitOptions();
  resultsSection.classList.remove("show");

  document.getElementById("finder").scrollIntoView({
    behavior: "smooth"
  });
});
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    renderBrowse(button.dataset.filter);
  });
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const filter = card.dataset.fashion;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });

    renderBrowse(filter);

    document.getElementById("browse").scrollIntoView({
      behavior: "smooth"
    });
  });
});


document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const item = {
    _id: button.dataset.id,
    productId: button.dataset.productId,
    productType: button.dataset.productType,
    name: button.dataset.name,
    image: button.dataset.image,
    price: Number(button.dataset.price),
    category: button.dataset.category,
    color: button.dataset.color,
    type: button.dataset.category,
    description: "Saved from the StyleSync collection"
  };

  if (button.dataset.action === "save") {
    addToWishlist(item);

  } else if (button.dataset.action === "remove") {
    const itemId = button.dataset.id;

    if (!itemId) {
      alert("Wishlist item ID not found!");
      return;
    }

    fetch(
      `${API_URL}/wishlist/${itemId}?userId=${encodeURIComponent(browserUserId)}`,
      {
        method: "DELETE"
      }
    )
      .then(async response => {
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to remove item");
        }

        await renderWishlist();
        alert("Item removed from wishlist!");
      })
      .catch(error => {
        console.error("Remove Wishlist Error:", error);
        alert("Unable to remove item. Please try again.");
      });
  }
});


// Add to Cart ka event listener cart.js handle karta hai.
// Yahan duplicate listener nahi hona chahiye.

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

updateOutfitOptions();
renderBrowse("All");
renderWishlist();


// ==========================================
// STYLESYNC - BACKEND API CONNECTION
// ==========================================


// Get matching outfits from MongoDB
async function getOutfitRecommendations(fashion, outfit, color) {
  try {
    const params = new URLSearchParams({
      fashionType: fashion,
      outfitType: outfit,
      color: color
    });

    const response = await fetch(
      `${API_URL}/outfits?${params}`
    );

    if (!response.ok) {
      throw new Error("Outfit API Error");
    }

    const result = await response.json();

    return result.data || [];

  } catch (error) {
    console.error("Outfit Error:", error);
    throw error;
  }
}


// Get accessories from MongoDB
async function getAccessoriesFromAPI(category, color) {
  try {
    const params = new URLSearchParams({
      category: category,
      color: color
    });

    const response = await fetch(
      `${API_URL}/accessories?${params}`
    );

    if (!response.ok) {
      throw new Error("Accessory API Error");
    }

    const result = await response.json();

    return result.data || [];

  } catch (error) {
    console.error("Accessory Error:", error);
    throw error;
  }
  
}