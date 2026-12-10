const categories = [
  { name:"Cricket", short:"CR", color:"#d7ff43", image:"/images/cricket.jpg" },
  { name:"Running", short:"RN", color:"#ff8a3d", image:"/images/running.jpg" },
  { name:"Football", short:"FB", color:"#75a7ff", image:"/images/football.jpg" },
  { name:"Badminton", short:"BD", color:"#bca7ff", image:"/images/badminton.jpg" },
  { name:"Basketball", short:"BK", color:"#ffb74d", image:"/images/basketball.jpg" },
  { name:"Gym", short:"GY", color:"#58d7bd", image:"/images/gym.jpg" },
  { name:"Tennis", short:"TN", color:"#e4ef80", image:"/images/tennis.jpg" },
  { name:"Cycling", short:"CY", color:"#8ed8ef", image:"/images/cycling.jpg" },
  { name:"Swimming", short:"SW", color:"#68cce8", image:"/images/swimming.jpg" },
  { name:"Volleyball", short:"VB", color:"#ffc58e", image:"/images/volleyball.jpg" },
  { name:"Hockey", short:"HK", color:"#9ed49f", image:"/images/hockey.jpg" },
  { name:"Boxing", short:"BX", color:"#ef9d9d", image:"/images/boxing.jpg" },
  { name:"Table Tennis", short:"TT", color:"#c2c8ff", image:"/images/table-tennis.jpg" },
  { name:"Yoga", short:"YG", color:"#d8bde8", image:"/images/yoga.jpg" },
  { name:"Outdoor", short:"OT", color:"#bdcf86", image:"/images/outdoor.jpg" },
  { name:"Sportswear", short:"SW", color:"#f0b6c5", image:"/images/sportswear.jpg" }
];

const catalogDefinitions = {
  Cricket:["AeroStrike Pro Cricket Bat","Classic Kashmir Willow Bat","Match Ready Leather Ball","Training Tennis Ball","Cricket Batting Gloves","Wicket Keeping Gloves","Player Thigh Guard","Batting Leg Pads","Wicket Keeping Pads","Cricket Helmet","Grip Master Bat Grip","Wooden Cricket Stumps","Cricket Practice Net","Junior Cricket Kit","Club Cricket Kit","All-Rounder Kit","Cricket Box","Abdominal Guard","Cricket Bag","Bowling Marker Cones","Cricket Cap","Team Jersey","Sunglasses","Bat Mallet"],
  Running:["Velocity 5 Running Shoes","Tempo Road Trainers","Cloud Cushion Runners","Lightweight Race Shoes","Trail Grip Shoes","Running Hydration Bottle","Moisture-Wick Race Tee","Running Shorts","Compression Tights","Running Socks","Reflective Vest","Sports Arm Sleeves","Running Belt","Soft Flask Bottle","Cap with Visor","GPS Running Watch","Knee Support","Ankle Support","Foam Roller","Recovery Massage Ball","Headband","Glove Set","Weather Jacket","LED Armband"],
  Football:["EliteMatch Football","Training Football","Street Football","Goalkeeper Gloves","Shin Guards","Football Socks","Team Jersey","Football Shorts","Agility Ladder","Training Cones","Goal Keeper Jersey","Captain Armband","Football Pump","Ball Carry Bag","Corner Flags","Training Bib Set","Grip Socks","Ankle Guards","Mini Goal Target","Referee Whistle","Football Boots","Turf Training Shoes","Waterproof Jacket","Match Ball Size 5"],
  Badminton:["CarbonX Badminton Racket","Lightweight Training Racket","Power Smash Racket","Feather Shuttle Tube","Nylon Shuttle Tube","Badminton Grip","Wrist Support","Court Shoes","Badminton Bag","Net with Stand","Stringing Kit","Racket Overgrip","Court Bib","Sweat Band","Badminton Socks","Towel Set","Knee Support","Ankle Support","Junior Racket","Pair of Rackets","Shoe Grip Pads","Water Bottle","Racket Cover","Tournament Kit"],
  Basketball:["CourtGrip Basketball","Indoor Match Basketball","Outdoor Street Basketball","Basketball Shoes","Knee Pads","Elbow Pads","Ankle Guards","Compression Sleeve","Team Jersey","Basketball Shorts","Reversible Training Vest","Pump with Needle","Ball Carry Net","Dribble Goggles","Agility Cones","Dribbling Ring","Shooting Target","Socks","Sweatband","Mini Hoop","Portable Hoop","Whistle","Scoreboard","Gym Bag"],
  Gym:["CoreFlex Training Kit","Adjustable Dumbbell","Resistance Bands Set","Workout Gloves","Gym Mat","Kettlebell","Yoga Ball","Jump Rope","Push-Up Bars","Weight Lifting Belt","Ab Roller","Foam Roller","Exercise Bench","Medicine Ball","Wrist Wraps","Ankle Weights","Grip Strengthener","Pull-Up Bars","Shaker Bottle","Gym Towel","Training Shoes","Compression Tee","Sports Shorts","Body Roller"],
  Tennis:["Precision Tennis Racquet","Junior Tennis Racquet","Training Tennis Ball","Match Tennis Ball","Court Shoes","Wrist Support","Headband","Sweatband","Tennis Grip","Overgrip Roll","Racket Bag","Ball Hopper","Court Net","Practice Rebounder","Visor Cap","Compression Shorts","Elbow Support","Knee Support","Tennis Socks","Racket String Set","Mini Tennis Ball","Water Bottle","Court Marker","Tournament Set"],
  Cycling:["RoadSprint Cycling Helmet","Airflow Cycling Jersey","Padded Cycling Shorts","Cycling Gloves","Bike Water Bottle","Bottle Cage","Cycling Sunglasses","Bike Pump","Puncture Repair Kit","Chain Lubber","Bike Lights","Phone Mount","Cycling Shoes","Clipless Pedals","Saddle Bag","Bike Lock","Reflective Vest","Arm Warmers","Leg Warmers","Bike Computer","Bell","Handlebar Grip","Cycling Backpack","Indoor Trainer"],
  Swimming:["HydroStream Swim Goggles","Pro Lap Goggles","Silicone Swim Cap","Training Fins","Kickboard","Pull Buoy","Hand Paddles","Snorkel","Swimsuit","Racing Swimsuit","Waterproof Bag","Swim Towel","Ear Plugs","Nose Clip","Chlorine Shampoo","Anti-Fog Spray","Swim Backpack","Pool Slides","Swim Socks","Aquatic Dumbbells","Float Belt","Swim Drill Cap","Timing Goggles","Beach Towel"],
  Volleyball:["CourtStrike Volleyball","Training Volleyball","Beach Volleyball","Volleyball Shoes","Knee Pads","Elbow Pads","Compression Sleeves","Ankle Braces","Team Jersey","Match Shorts","Net with Poles","Antennas","Ball Pump","Ball Carry Bag","Court Markers","Practice Rebounder","Referee Stand","Training Bib","Sweatband","Water Bottle","Sun Visor","Arm Guards","Socks","Coach Clipboard"],
  Hockey:["Pro Field Hockey Stick","Junior Hockey Stick","Match Hockey Ball","Goalkeeping Kit","Hockey Gloves","Shin Guards","Hockey Grip Tape","Hockey Shoes","Mouth Guard","Goalkeeper Helmet","Chest Guard","Thigh Guard","Stick Bag","Team Jersey","Hockey Socks","Training Cones","Rebound Board","Practice Goal","Captain Armband","Warm-Up Jacket","Sweatband","Water Bottle","Ball Carrier","Court Marker Set"],
  Boxing:["BoxPro Training Gloves","Sparring Gloves","Punching Bag","Bag Gloves","Hand Wraps","Skipping Rope","Focus Mitts","Kick Shield","Head Guard","Mouth Guard","Boxing Shoes","Groin Guard","Chest Guard","Heavy Bag Stand","Speed Ball","Agility Ladder","Wrist Wraps","Ankle Weights","Boxing Shorts","Rash Guard","Coach Mitt Set","Gym Timer","Gym Towel","Water Bottle"],
  "Table Tennis":["Carbon Spin Table Bat","Tournament Table Bat","Training Bat Pair","Table Tennis Balls","Competition Table","Foldable Table","Table Cover","Net Post Set","Table Clean Spray","Ball Collector","Racket Case","Bat Grip Roll","Court Shoes","Moisture-Wick Tee","Sports Shorts","Wristband","Table Marker","Training Robot","Ball Basket","Racket Stand","Towel","Water Bottle","Coach Clipboard","Match Kit"],
  Yoga:["Yoga Mat Pro","Eco Cork Mat","Yoga Block Set","Yoga Strap","Meditation Cushion","Yoga Wheel","Yoga Ball","Balance Pad","Resistance Bands","Foam Block","Yoga Towel","Wrist Support","Ankle Support","Yoga Shorts","Breathing Guide","Yoga Bag","Knee Pad","Sand Bag","Eye Pillow","Stretch Band","Yoga Block","Grip Socks","Water Bottle","Travel Mat"],
  Outdoor:["Trail Trekking Shoes","Camping Tent","Hiking Backpack","Sleeping Bag","Trekking Poles","Camping Lantern","Compact Stove","Waterproof Jacket","Rain Poncho","Hydration Pack","Camp Chair","Dry Bag","Headlamp","Portable Knife","First Aid Kit","Mosquito Repellent","Hiking Socks","Thermal Flask","Compass","Sun Hat","Gaiters","Multi-Tool","Binoculars","Weatherproof Gloves"],
  Sportswear:["Elite Training Tee","Pro Sports Jersey","Running Shorts","Track Pants","Compression Top","Compression Tights","Sports Bra","Zipper Hoodie","Training Jacket","Windbreaker","Gym Vest","Team Polo","Base Layer","Warm-Up Suit","Track Suit","Athletic Socks","Sports Cap","Headband","Sweatband","Training Gloves","Sports Duffel","Water Bottle","Gym Towel","Recovery Slides"]
};

const brandMap = {
  Cricket:["SG","SS","MRF","Gray-Nicolls","Puma","Decathlon"],
  Running:["Puma","Nike","Adidas","ASICS","Decathlon","Reebok"],
  Football:["Nivia","Adidas","Puma","Cosco","Nike","Decathlon"],
  Badminton:["Yonex","Li-Ning","Apacs","Victor","Cosco","Decathlon"],
  Basketball:["Wilson","Spalding","Molten","Nivia","Nike","Adidas"],
  Gym:["Decathlon","Boldfit","Strauss","Adidas","Nike","Puma"],
  Tennis:["Babolat","Wilson","Head","Yonex","Decathlon","Nike"],
  Cycling:["Veloce","Polygon","Decathlon","Giant","Scott","Trek"],
  Swimming:["Speedo","Arena","TYR","Cosco","Decathlon","Nabaiji"],
  Volleyball:["Nivia","Cosco","Molten","Mikasa","Wilson","Decathlon"],
  Hockey:["Adidas","Grays","Kookaburra","Decathlon","Stag","Puma"],
  Boxing:["Everlast","Adidas","Puma","Decathlon","Kobo","Reebok"],
  "Table Tennis":["Stag","GKI","Butterfly","Stiga","Yonex","Decathlon"],
  Yoga:["Decathlon","Boldfit","Adidas","Nike","Strauss","Puma"],
  Outdoor:["Decathlon","Quechua","Wildcraft","Adidas","Puma","Coleman"],
  Sportswear:["Puma","Nike","Adidas","Decathlon","Reebok","ASICS"]
};

function productSlug(category, itemIndex, name) {
  return `${category.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${itemIndex + 1}-${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g,"-")
    .replace(/(^-|-$)/g,"")}.jpg`;
}

const products = Object.entries(catalogDefinitions).flatMap(([category,names], categoryIndex) =>
  names.map((name, itemIndex) => {
    const categoryInfo = categories.find(item => item.name === category);
    const basePrice = 799 + ((itemIndex * 367 + categoryIndex * 241) % 5400);
    const price = Math.max(799, Math.round(basePrice / 100) * 100);
    const oldPrice = price + 300 + ((itemIndex * 137) % 1300);
    const brands = brandMap[category];
    const rating = Number((4.3 + ((itemIndex * 7 + categoryIndex) % 7) / 10).toFixed(1));
    return {
      id: categoryIndex * 24 + itemIndex + 1,
      name,
      brand: brands[itemIndex % brands.length],
      category,
      price,
      oldPrice,
      rating,
      reviews: 35 + ((itemIndex * 29 + categoryIndex * 17) % 180),
      badge: itemIndex === 0 ? "Bestseller" : itemIndex % 6 === 1 ? "New" : itemIndex % 5 === 0 ? "Top rated" : itemIndex % 4 === 0 ? "Popular" : "",
      newest: 24 - itemIndex,
      image: `/assets/products/${productSlug(category, itemIndex, name)}`,
      sizes: category === "Cricket" || category === "Hockey" ? ["Junior","Standard","Professional"] : category === "Running" || category === "Football" || category === "Gym" || category === "Sportswear" ? ["S","M","L","XL"] : ["Standard","Pro","Junior"],
      description: `Premium ${name.toLowerCase()} selected for comfort, durability and consistent ${category.toLowerCase()} performance.`
    };
  })
);

function loadCart() {
  const savedItems = readStorage("sportzone-cart", []);
  if (!Array.isArray(savedItems)) return [];

  return savedItems.flatMap(item => {
    const product = products.find(candidate => candidate.name === item.name)
      || products.find(candidate => candidate.id === Number(item.id));
    const quantity = Number(item.quantity);
    return product && Number.isInteger(quantity) && quantity > 0
      ? [{ ...product, quantity }]
      : [];
  });
}

const state = {
  category: "All",
  search: "",
  sort: "popular",
  cart: loadCart(),
  wishlist: readStorage("sportzone-wishlist", []),
  
  modalProduct: null,
  modalSize: null
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage() {
  localStorage.setItem("sportzone-cart", JSON.stringify(state.cart));
  localStorage.setItem("sportzone-wishlist", JSON.stringify(state.wishlist));
}

const formatINR = value => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(value);

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function renderCategories() {
  $("#category-grid").innerHTML = categories.map(category => `
    <a class="category-card" href="#shop" data-category-link="${category.name}" style="--category-color:${category.color};--category-image:url('${category.image}')">
      <span class="category-icon">${category.short}</span>
      <strong>${category.name}</strong><i>›</i>
    </a>
  `).join("");
}

function renderFilters() {
  $("#filter-chips").innerHTML = ["All", ...categories.map(item => item.name)].map(category => `
    <button type="button" class="${state.category === category ? "active" : ""}" data-filter="${category}">${category}</button>
  `).join("");
}

function getFilteredProducts() {
  let result = products.filter(product => {
    const categoryMatch = state.category === "All" || product.category === state.category;
    const searchMatch = !state.search || `${product.name} ${product.brand} ${product.category}`
      .toLowerCase().includes(state.search.toLowerCase());
    return categoryMatch && searchMatch;
  });

  if (state.sort === "low") result.sort((a,b) => a.price - b.price);
  if (state.sort === "high") result.sort((a,b) => b.price - a.price);
  if (state.sort === "rating") result.sort((a,b) => b.rating - a.rating);
  if (state.sort === "newest") result.sort((a,b) => b.newest - a.newest);
  if (state.sort === "popular") result.sort((a,b) => b.reviews - a.reviews);
  return result;
}

function renderProducts() {
  renderFilters();
  const filtered = getFilteredProducts();
  $("#result-count").textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
  $("#collection-title").textContent = state.search
    ? `RESULTS FOR “${state.search.toUpperCase()}”`
    : state.category === "All"
      ? "TRENDING NOW"
      : state.category.toUpperCase();

  const activeSearch = $("#active-search");
  if (state.search) {
    activeSearch.className = "active-search visible";
    activeSearch.innerHTML = `Showing matches for “${escapeHTML(state.search)}” <button type="button" id="clear-search">Clear search</button>`;
  } else {
    activeSearch.className = "active-search";
    activeSearch.innerHTML = "";
  }

  $("#empty-state").hidden = filtered.length !== 0;
  $("#product-grid").innerHTML = filtered.map(product => {
    const saved = state.wishlist.includes(product.id);
    return `
      <article class="product-card">
        <div class="product-media">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button class="wishlist-button ${saved ? "saved" : ""}" type="button" data-wishlist="${product.id}" aria-label="${saved ? "Remove" : "Save"} ${product.name}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"></path></svg>
          </button>
          <button class="product-media-button" type="button" data-view="${product.id}" aria-label="View ${product.name}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </button>
        </div>
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.name}</h3>
          <div class="rating"><strong>★ ${product.rating}</strong><span>(${product.reviews} verified ratings)</span></div>
          <div class="product-bottom">
            <div class="price"><strong>${formatINR(product.price)}</strong>${product.oldPrice ? `<del>${formatINR(product.oldPrice)}</del>` : ""}</div>
            <span class="discount-label">${Math.round((1 - product.price / product.oldPrice) * 100)}% off</span>
          </div>
          <div class="offer-line"><span>Bank offer</span> Extra 10% instant discount</div>
          <div class="card-actions">
            <button class="buy-button" type="button" data-buy="${product.id}" aria-label="Buy ${product.name} now">Buy now</button>
            <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">Add to cart</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  updateCounts();
}

function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function addToCart(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;
  const existing = state.cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else state.cart.push({ ...product, quantity: 1 });
  saveStorage();
  renderCart();
  updateCounts();
  toast(`${product.name} added to bag`);
}

function toggleWishlist(productId) {
  const id = Number(productId);
  const product = products.find(item => item.id === id);
  if (!product) return;
  const index = state.wishlist.indexOf(id);
  if (index >= 0) {
    state.wishlist.splice(index, 1);
    toast(`${product.name} removed from wishlist`);
  } else {
    state.wishlist.push(id);
    toast(`${product.name} saved`);
  }
  saveStorage();
  renderProducts();
  renderWishlist();
  if (state.modalProduct?.id === id) updateModalWishlist();
}

function updateCounts() {
  const cartCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = state.wishlist.length;
  const cartBadge = $("#cart-count");
  const wishlistBadge = $("#wishlist-count");
  cartBadge.textContent = cartCount;
  wishlistBadge.textContent = wishlistCount;
  cartBadge.classList.toggle("visible", cartCount > 0);
  wishlistBadge.classList.toggle("visible", wishlistCount > 0);
}

function renderCart() {
  const container = $("#cart-items");
  if (!state.cart.length) {
    container.innerHTML = `<div class="drawer-empty"><strong>Your bag is ready</strong><p>Add gear to start your next performance.</p><button type="button" data-close-drawer="cart-drawer">Continue shopping</button></div>`;
    $("#cart-summary").innerHTML = "";
    return;
  }
  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="" />
      <div><p>${item.brand}</p><h3>${item.name}</h3><strong>${formatINR(item.price)}</strong>
        <div class="quantity-control">
          <button type="button" data-quantity="${item.id}" data-change="-1" aria-label="Decrease ${item.name} quantity">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity="${item.id}" data-change="1" aria-label="Increase ${item.name} quantity">+</button>
        </div>
      </div>
      <button class="cart-remove" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
  const total = state.cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  $("#cart-summary").innerHTML = `<div><span>Subtotal</span><strong>${formatINR(total)}</strong></div><p>Taxes and delivery are calculated at checkout.</p><button type="button" id="checkout-button">Checkout</button>`;
}

function renderWishlist() {
  const container = $("#wishlist-items");
  const savedProducts = products.filter(product => state.wishlist.includes(product.id));
  if (!savedProducts.length) {
    container.innerHTML = `<div class="drawer-empty"><strong>No saved gear</strong><p>Save products to find them quickly later.</p><button type="button" data-close-drawer="wishlist-drawer">Explore gear</button></div>`;
    return;
  }
  container.innerHTML = savedProducts.map(product => `
    <div class="wishlist-item">
      <img src="${product.image}" alt="" />
      <div><p>${product.brand}</p><h3>${product.name}</h3><strong>${formatINR(product.price)}</strong>
        <div><button type="button" data-add="${product.id}">Add to bag</button></div>
      </div>
    </div>
  `).join("");
}

function openDrawer(id) {
  closeAllOverlays();
  $(`#${id}`).classList.add("open");
  $(`#${id}`).setAttribute("aria-hidden","false");
  $("#drawer-backdrop").classList.add("visible");
  document.body.classList.add("no-scroll");
}

function closeAllOverlays() {
  $$(".drawer.open").forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden","true");
  });
  $("#drawer-backdrop").classList.remove("visible");
  $("#product-modal").classList.remove("open");
  $("#assistant-panel").classList.remove("open");
  $("#checkout-modal").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function openProduct(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;
  state.modalProduct = product;
  state.modalSize = product.sizes[0];
  $("#modal-image").src = product.image;
  $("#modal-image").alt = product.name;
  $("#modal-brand").textContent = `${product.brand} / ${product.category}`;
  $("#modal-name").textContent = product.name;
  $("#modal-rating").innerHTML = `<strong>★ ${product.rating}</strong><span>${product.reviews} verified ratings</span>`;
  $("#modal-price").innerHTML = `<strong>${formatINR(product.price)}</strong>${product.oldPrice ? `<del>${formatINR(product.oldPrice)}</del>` : ""}`;
  $("#modal-description").textContent = product.description;
  $("#modal-offers").innerHTML = `
    <strong>Available offers</strong>
    <span>10% instant discount with eligible bank cards</span>
    <span>Free easy return within 7 days</span>
  `;
  $("#modal-size").innerHTML = product.sizes.map((size,index) => `<button type="button" data-size="${size}" class="${index === 0 ? "active" : ""}">${size}</button>`).join("");
  updateModalWishlist();
  $("#product-modal").classList.add("open");
  $("#product-modal").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
}

function updateModalWishlist() {
  const button = $("#modal-wishlist");
  const saved = state.modalProduct && state.wishlist.includes(state.modalProduct.id);
  button.classList.toggle("saved", Boolean(saved));
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-label", saved ? "Remove from wishlist" : "Save to wishlist");
}

function openCheckout() {
  if (!state.cart.length) {
    toast("Add a product before checkout");
    return;
  }
  closeAllOverlays();
  const total = state.cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  $("#checkout-items").innerHTML = state.cart.map(item => `
    <div class="checkout-item"><img src="${item.image}" alt="" /><div><p>${item.name}</p><span>Qty ${item.quantity}</span></div><strong>${formatINR(item.price * item.quantity)}</strong></div>
  `).join("");
  $("#checkout-total").textContent = formatINR(total);
  $(".checkout-submit").textContent = `Place demo order · ${formatINR(total)}`;
  $("#checkout-modal").classList.add("open");
  $("#checkout-modal").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
}

function toast(message) {
  const element = document.createElement("div");
  element.className = "toast";
  element.innerHTML = `<strong>✓</strong><span>${escapeHTML(message)}</span>`;
  $("#toast-region").appendChild(element);
  window.setTimeout(() => element.classList.add("hide"), 2600);
  window.setTimeout(() => element.remove(), 2900);
}

function assistantReply(text) {
  const lower = text.toLowerCase();
  let reply = "I can shortlist gear by sport, budget and level. Try something specific like “running shoes under ₹3000”.";
  if (lower.includes("cricket")) {
    reply = "For cricket, I’d start with the SG AeroStrike bat. It is ₹4,499 and has a 4.8 rating; add your format and skill level for a tighter comparison.";
  } else if (lower.includes("running")) {
    reply = "The Puma Velocity 5 running shoes are ₹3,299 with cushioning for regular road use. Share your usual distance for a better fit.";
  } else if (lower.includes("football")) {
    reply = "The Nivia EliteMatch football is a practical ₹1,299 training option. Confirm whether you need it for turf, grass or street play.";
  } else if (lower.includes("gym")) {
    reply = "The Decathlon CoreFlex kit is a versatile ₹1,899 starter option for strength and mobility sessions.";
  }
  return reply;
}

function debounce(callback, delay) {
  let timer;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => callback(...args), delay);
  };
}

renderCategories();
renderCart();
renderWishlist();
renderProducts();

$("#header-search").addEventListener("submit", event => {
  event.preventDefault();
  state.search = $("#search-input").value.trim();
  renderProducts();
  $("#shop").scrollIntoView({ behavior:"smooth" });
});

const debouncedSearch = debounce(value => {
  state.search = value.trim();
  renderProducts();
}, 180);
$("#search-input").addEventListener("input", event => debouncedSearch(event.target.value));

$("#sort-select").addEventListener("change", event => {
  state.sort = event.target.value;
  renderProducts();
});

$("#cart-button").addEventListener("click", () => openDrawer("cart-drawer"));
$("#wishlist-button").addEventListener("click", () => openDrawer("wishlist-drawer"));
$("#drawer-backdrop").addEventListener("click", closeAllOverlays);

document.addEventListener("click", event => {
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    state.category = filter.dataset.filter;
    renderProducts();
  }

  const categoryLink = event.target.closest("[data-category-link]");
  if (categoryLink) {
    state.category = categoryLink.dataset.categoryLink;
    state.search = "";
    $("#search-input").value = "";
    renderProducts();
  }

  const add = event.target.closest("[data-add]");
  if (add) addToCart(add.dataset.add);

  const buy = event.target.closest("[data-buy]");
  if (buy) {
    addToCart(buy.dataset.buy);
    openCheckout();
  }

  const wishlist = event.target.closest("[data-wishlist]");
  if (wishlist) toggleWishlist(wishlist.dataset.wishlist);

  const view = event.target.closest("[data-view]");
  if (view) openProduct(view.dataset.view);

  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    const item = state.cart.find(cartItem => cartItem.id === Number(quantity.dataset.quantity));
    if (!item) return;
    item.quantity += Number(quantity.dataset.change);
    if (item.quantity <= 0) state.cart = state.cart.filter(cartItem => cartItem.id !== item.id);
    saveStorage();
    renderCart();
    updateCounts();
  }

  const remove = event.target.closest("[data-remove]");
  if (remove) {
    state.cart = state.cart.filter(item => item.id !== Number(remove.dataset.remove));
    saveStorage();
    renderCart();
    updateCounts();
  }

  const closeDrawer = event.target.closest("[data-close-drawer]");
  if (closeDrawer) closeAllOverlays();

  if (event.target.closest("[data-close-modal]") || event.target.id === "product-modal") closeAllOverlays();
  if (event.target.closest("[data-close-checkout]") || event.target.id === "checkout-modal") closeAllOverlays();
  if (event.target.id === "checkout-button") openCheckout();

  const size = event.target.closest("[data-size]");
  if (size) {
    state.modalSize = size.dataset.size;
    $$("#modal-size button").forEach(button => button.classList.toggle("active", button === size));
  }

  if (event.target.closest("[data-scroll-to]")) {
    const id = event.target.closest("[data-scroll-to]").dataset.scrollTo;
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  }

  if (event.target.id === "clear-search") {
    state.search = "";
    $("#search-input").value = "";
    renderProducts();
  }

  if (event.target.id === "reset-filters") {
    state.category = "All";
    state.search = "";
    state.sort = "popular";
    $("#search-input").value = "";
    $("#sort-select").value = "popular";
    renderProducts();
  }

  if (event.target.closest("#modal-add")) {
    if (state.modalProduct) {
      addToCart(state.modalProduct.id);
      closeAllOverlays();
      openDrawer("cart-drawer");
    }
  }

  if (event.target.closest("#modal-wishlist") && state.modalProduct) {
    toggleWishlist(state.modalProduct.id);
  }
});

$(".mobile-menu").addEventListener("click", event => {
  const nav = $(".primary-nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
    event.preventDefault();
    $("#search-input").focus();
  }
  if (event.key === "Escape") closeAllOverlays();
});

$(".assistant-trigger").addEventListener("click", () => {
  $("#assistant-panel").classList.add("open");
  $("#assistant-panel").setAttribute("aria-hidden","false");
});
$("#assistant-close").addEventListener("click", closeAllOverlays);

$("#assistant-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#assistant-input");
  const text = input.value.trim();
  if (!text) return;
  $("#assistant-messages").insertAdjacentHTML("beforeend", `<div class="chat-message user">${escapeHTML(text)}</div>`);
  input.value = "";
  window.setTimeout(() => {
    $("#assistant-messages").insertAdjacentHTML("beforeend", `<div class="chat-message assistant">${escapeHTML(assistantReply(text))}</div>`);
    $("#assistant-messages").scrollTop = $("#assistant-messages").scrollHeight;
  }, 240);
});

$$(".prompt-chips button").forEach(button => {
  button.addEventListener("click", () => {
    $("#assistant-input").value = button.dataset.prompt;
    $("#assistant-form").requestSubmit();
  });
});

$("#newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
  toast("You’re on the SPORTZONE list");
});

$("#checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  if (!data.get("name") || !data.get("phone") || !data.get("pin") || !data.get("address")) return;
  const orderNumber = `SZ${Date.now().toString().slice(-8)}`;
  state.cart = [];
  saveStorage();
  renderCart();
  renderProducts();
  closeAllOverlays();
  toast(`Demo order ${orderNumber} created`);
  event.currentTarget.reset();
});
