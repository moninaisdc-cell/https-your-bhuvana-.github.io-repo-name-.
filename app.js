const PRODUCTS = [
  {
    id: "aurelia-1",
    name: "Lumiere Pearl Drop Earrings",
    category: "Earrings",
    price: 128,
    metal: "18k Gold Vermeil",
    symbol: "&#9671;",
    badge: "Bestseller",
    isNew: false,
    bg: "linear-gradient(145deg, #f3ece1, #e2d4be)",
    description:
      "Luminous freshwater baroque pearls suspended from sculpted 18k gold vermeil hoops. Featherlight for all-day elegance."
  },
  {
    id: "aurelia-2",
    name: "Solstice Locket Necklace",
    category: "Necklaces",
    price: 185,
    metal: "18k Recycled Gold",
    symbol: "&#10023;",
    badge: "New",
    isNew: true,
    bg: "linear-gradient(145deg, #efe5d6, #d9c3a2)",
    description:
      "An heirloom-inspired starburst medallion on a delicate 18-inch cable chain with an adjustable extender clasp."
  },
  {
    id: "aurelia-3",
    name: "Celestine Stacking Ring",
    category: "Rings",
    price: 96,
    metal: "18k Gold & White Topaz",
    symbol: "&#9675;",
    badge: "Bestseller",
    isNew: false,
    bg: "linear-gradient(145deg, #f2ebe2, #ded1bf)",
    description:
      "A slim, mirror-polished band accented with bezel-set white topaz stones designed to shine solo or stacked."
  },
  {
    id: "aurelia-4",
    name: "Serein Link Bracelet",
    category: "Bracelets",
    price: 142,
    metal: "18k Gold Vermeil",
    symbol: "&#10040;",
    badge: "",
    isNew: true,
    bg: "linear-gradient(145deg, #efe8dd, #d8cab6)",
    description:
      "Interlocking oval links crafted to drape softly along the wrist, finished with a signature toggle clasp."
  },
  {
    id: "aurelia-5",
    name: "Elara Bridal Choker",
    category: "Bridal",
    price: 295,
    metal: "18k Gold & Freshwater Pearl",
    symbol: "&#10022;",
    badge: "Limited",
    isNew: true,
    bg: "linear-gradient(145deg, #ebe2d6, #cbb79a)",
    description:
      "Hand-strung miniature pearls interleaved with dainty diamond-cut beads for timeless bridal grace."
  },
  {
    id: "aurelia-6",
    name: "Vesper Crescent Studs",
    category: "Earrings",
    price: 78,
    metal: "Sterling Silver & Gold",
    symbol: "&#9790;",
    badge: "",
    isNew: false,
    bg: "linear-gradient(145deg, #f4eee5, #e4d8c8)",
    description:
      "Minimalist crescent silhouettes that hug the lobe with a soft satin sheen. Ideal for second piercings."
  },
  {
    id: "aurelia-7",
    name: "Amara Solitaire Ring",
    category: "Bridal",
    price: 340,
    metal: "14k Solid Gold & Lab Diamond",
    symbol: "&#9674;",
    badge: "Heirloom",
    isNew: false,
    bg: "linear-gradient(145deg, #ede5da, #d4c3aa)",
    description:
      "An oval-cut lab-grown diamond held in a refined four-prong gallery setting for maximum light return."
  },
  {
    id: "aurelia-8",
    name: "Noor Herringbone Chain",
    category: "Necklaces",
    price: 165,
    metal: "18k Gold Vermeil",
    symbol: "&#8734;",
    badge: "Bestseller",
    isNew: false,
    bg: "linear-gradient(145deg, #f1e6d4, #dbc5a0)",
    description:
      "A fluid, ribbon-like herringbone chain that catches the light with every movement. Pairs effortlessly with pendants."
  }
];

const FREE_SHIPPING_THRESHOLD = 150;

let activeCategory = "All";
let activeSort = "featured";
let cart = JSON.parse(localStorage.getItem("aurelia_cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("aurelia_wishlist") || "[]");

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const cartOverlay = document.getElementById("cartOverlay");
const wishlistOverlay = document.getElementById("wishlistOverlay");
const quickViewOverlay = document.getElementById("quickViewOverlay");
const quickViewContent = document.getElementById("quickViewContent");
const toastEl = document.getElementById("toast");

let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function saveState() {
  localStorage.setItem("aurelia_cart", JSON.stringify(cart));
  localStorage.setItem("aurelia_wishlist", JSON.stringify(wishlist));
}

function formatPrice(val) {
  return `$${val.toFixed(2)}`;
}

function getFilteredProducts() {
  let list =
    activeCategory === "All"
      ? [...PRODUCTS]
      : PRODUCTS.filter((p) => p.category === activeCategory);

  if (activeSort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (activeSort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (activeSort === "newest") {
    list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  productGrid.innerHTML = list
    .map((p) => {
      const wished = wishlist.includes(p.id);
      return `
        <article class="product-card">
          <div class="product-media" style="background: ${p.bg}" data-quick="${p.id}">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
            <button
              class="wish-btn ${wished ? "active" : ""}"
              data-wish="${p.id}"
              aria-label="Toggle wishlist for ${p.name}"
            >${wished ? "&#9829;" : "&#9825;"}</button>
            <span class="product-symbol" aria-hidden="true">${p.symbol}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.category}</span>
            <h3 class="product-title" data-quick="${p.id}">${p.name}</h3>
            <p class="product-meta">${p.metal}</p>
            <div class="product-footer">
              <span class="product-price">${formatPrice(p.price)}</span>
              <button class="add-btn" data-add="${p.id}">Add to Bag</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateCounts() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalQty;
  wishlistCount.textContent = wishlist.length;
}

function addToCart(productId, metalOverride) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const metal = metalOverride || product.metal;
  const existing = cart.find((item) => item.id === productId && item.metal === metal);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, metal, qty: 1 });
  }
  saveState();
  updateCounts();
  renderCart();
  showToast(`Added "${product.name}" to your bag`);
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast(`Removed from wishlist`);
  } else {
    wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist`);
  }
  saveState();
  updateCounts();
  renderProducts();
  renderWishlist();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingText = document.getElementById("shippingText");
  const meterFill = document.getElementById("meterFill");

  if (!cart.length) {
    container.innerHTML = `<div class="drawer-empty">Your shopping bag is empty.<br/>Discover something radiant.</div>`;
    subtotalEl.textContent = "$0.00";
    shippingText.textContent = `Add ${formatPrice(FREE_SHIPPING_THRESHOLD)} more for complimentary shipping`;
    meterFill.style.width = "0%";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart
    .map((item, idx) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return "";
      subtotal += p.price * item.qty;
      return `
        <div class="drawer-item">
          <div class="drawer-thumb" style="background: ${p.bg}">${p.symbol}</div>
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <p>${item.metal} &bull; ${formatPrice(p.price)}</p>
            <div class="qty-row">
              <div class="qty-ctrl">
                <button data-qty-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-link" data-remove="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = formatPrice(subtotal);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  meterFill.style.width = `${pct}%`;
  shippingText.textContent =
    remaining === 0
      ? "You unlocked complimentary insured shipping!"
      : `Add ${formatPrice(remaining)} more for complimentary shipping`;
}

function renderWishlist() {
  const container = document.getElementById("wishlistItems");
  if (!wishlist.length) {
    container.innerHTML = `<div class="drawer-empty">No saved pieces yet.<br/>Tap the heart on any design you love.</div>`;
    return;
  }
  container.innerHTML = wishlist
    .map((id) => {
      const p = PRODUCTS.find((prod) => prod.id === id);
      if (!p) return "";
      return `
        <div class="drawer-item">
          <div class="drawer-thumb" style="background: ${p.bg}">${p.symbol}</div>
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <p>${p.metal} &bull; ${formatPrice(p.price)}</p>
            <div class="qty-row">
              <button class="add-btn" data-add="${p.id}">Add to Bag</button>
              <button class="remove-link" data-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function openQuickView(productId) {
  const p = PRODUCTS.find((prod) => prod.id === productId);
  if (!p) return;
  let selectedFinish = p.metal;
  const finishes = [p.metal, "18k Rose Gold", "925 Sterling Silver"];

  quickViewContent.innerHTML = `
    <div class="modal-media" style="background: ${p.bg}">${p.symbol}</div>
    <div class="modal-body">
      <span class="eyebrow">${p.category}</span>
      <h3>${p.name}</h3>
      <div class="modal-price">${formatPrice(p.price)}</div>
      <p class="modal-desc">${p.description}</p>
      <div class="variant-row" id="variantRow">
        ${finishes
          .map(
            (f, i) =>
              `<button class="variant-pill ${i === 0 ? "active" : ""}" data-finish="${f}">${f}</button>`
          )
          .join("")}
      </div>
      <button class="btn btn-primary btn-block" id="modalAddBtn">Add to Bag</button>
    </div>
  `;

  quickViewOverlay.hidden = false;

  document.querySelectorAll("#variantRow .variant-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#variantRow .variant-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedFinish = btn.dataset.finish;
    });
  });

  document.getElementById("modalAddBtn").addEventListener("click", () => {
    addToCart(p.id, selectedFinish);
    quickViewOverlay.hidden = true;
    cartOverlay.hidden = false;
  });
}

function setFilter(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.filter === category);
  });
  renderProducts();
}

// Event Delegation
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }
  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    toggleWishlist(wishBtn.dataset.wish);
    return;
  }
  const quickTrigger = e.target.closest("[data-quick]");
  if (quickTrigger) {
    openQuickView(quickTrigger.dataset.quick);
    return;
  }
  const decBtn = e.target.closest("[data-qty-dec]");
  if (decBtn) {
    const idx = Number(decBtn.dataset.qtyDec);
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveState();
    updateCounts();
    renderCart();
    return;
  }
  const incBtn = e.target.closest("[data-qty-inc]");
  if (incBtn) {
    const idx = Number(incBtn.dataset.qtyInc);
    cart[idx].qty += 1;
    saveState();
    updateCounts();
    renderCart();
    return;
  }
  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) {
    cart.splice(Number(removeBtn.dataset.remove), 1);
    saveState();
    updateCounts();
    renderCart();
  }
});

// Category cards & Filter tabs
document.querySelectorAll(".category-card, .filter-tab").forEach((el) => {
  el.addEventListener("click", () => {
    setFilter(el.dataset.filter);
    if (el.classList.contains("category-card")) {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    }
  });
});

document.querySelector("[data-quick-filter]")?.addEventListener("click", (e) => {
  setFilter(e.currentTarget.dataset.quickFilter);
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  activeSort = e.target.value;
  renderProducts();
});

// Drawers & Modals
document.getElementById("cartToggleBtn").addEventListener("click", () => {
  renderCart();
  cartOverlay.hidden = false;
});
document.getElementById("cartCloseBtn").addEventListener("click", () => (cartOverlay.hidden = true));
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) cartOverlay.hidden = true;
});

document.getElementById("wishlistToggleBtn").addEventListener("click", () => {
  renderWishlist();
  wishlistOverlay.hidden = false;
});
document.getElementById("wishlistCloseBtn").addEventListener("click", () => (wishlistOverlay.hidden = true));
wishlistOverlay.addEventListener("click", (e) => {
  if (e.target === wishlistOverlay) wishlistOverlay.hidden = true;
});

document.getElementById("quickViewClose").addEventListener("click", () => (quickViewOverlay.hidden = true));
quickViewOverlay.addEventListener("click", (e) => {
  if (e.target === quickViewOverlay) quickViewOverlay.hidden = true;
});

// Checkout mock
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your bag is empty.");
    return;
  }
  cart = [];
  saveState();
  updateCounts();
  renderCart();
  cartOverlay.hidden = true;
  showToast("Thank you! Your demo order has been placed.");
});

// Search
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

document.getElementById("searchToggleBtn").addEventListener("click", () => {
  searchPanel.hidden = !searchPanel.hidden;
  if (!searchPanel.hidden) searchInput.focus();
});

document.getElementById("searchCloseBtn").addEventListener("click", () => {
  searchPanel.hidden = true;
  searchInput.value = "";
  searchResults.innerHTML = "";
});

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = "";
    return;
  }
  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.metal.toLowerCase().includes(q)
  );
  if (!matches.length) {
    searchResults.innerHTML = `<p style="color: var(--muted); font-size: 0.9rem;">No pieces found matching "${q}".</p>`;
    return;
  }
  searchResults.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-item" data-quick="${p.id}">
        <div class="search-result-thumb" style="background: ${p.bg}">${p.symbol}</div>
        <div>
          <div style="font-weight: 500; font-size: 0.9rem;">${p.name}</div>
          <div style="font-size: 0.78rem; color: var(--muted);">${p.category} &bull; ${formatPrice(p.price)}</div>
        </div>
      </div>
    `
    )
    .join("");
});

// Mobile menu
const mobileNavOverlay = document.getElementById("mobileNavOverlay");
document.getElementById("mobileMenuBtn").addEventListener("click", () => (mobileNavOverlay.hidden = false));
document.getElementById("mobileNavClose").addEventListener("click", () => (mobileNavOverlay.hidden = true));
mobileNavOverlay.addEventListener("click", (e) => {
  if (e.target === mobileNavOverlay || e.target.tagName === "A") {
    mobileNavOverlay.hidden = true;
  }
});

// Newsletter
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if (!email) return;
  e.target.reset();
  showToast(`Welcome to Aurelia! Use code GOLD10 for 10% off.`);
});

// Initial render
updateCounts();
renderProducts();
