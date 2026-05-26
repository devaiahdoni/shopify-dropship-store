/* ==========================================================================
   AuraWell - Front-End Shopping Logic
   ========================================================================== */

// 1. Dropshipping Products Database (2026 Curated Catalog)
const PRODUCTS = [
  {
    id: "red-light-mask",
    name: "AuraShield Red Light Therapy Face Mask",
    category: "Wellness",
    price: 129.99,
    comparePrice: 199.99,
    image: "assets/red_light_mask.png",
    rating: 4.9,
    reviews: 142,
    badge: "Best Seller",
    badgeType: "hot",
    description: "Bring the professional spa experience home. Clinical-grade red (630nm) and near-infrared (850nm) wavelengths penetrate deep into the skin to stimulate collagen production, reduce fine lines, and combat redness. Safe, cordless, and lightweight with an eye-shield design.",
    variants: {
      type: "color",
      options: [
        { label: "Matte White", value: "#FAF8F5" },
        { label: "Obsidian Black", value: "#1C1B19" },
        { label: "Blush Pink", value: "#F1C5C5" }
      ]
    }
  },
  {
    id: "flame-diffuser",
    name: "PyroMist Flame Ultrasonic Diffuser",
    category: "Home",
    price: 49.99,
    comparePrice: 79.99,
    image: "assets/flame_diffuser.png",
    rating: 4.8,
    reviews: 98,
    badge: "Trending",
    badgeType: "sale",
    description: "Enhance your room's atmosphere. This ultrasonic aromatherapy mist diffuser uses smart LED lights combined with cool humidifier steam to create a realistic fire-flame flame effect. Extremely silent (<30dB) with an auto-off sensor when water levels run low.",
    variants: {
      type: "color",
      options: [
        { label: "Charcoal Grey", value: "#4A4E54" },
        { label: "Alpine White", value: "#F5F5F5" }
      ]
    }
  },
  {
    id: "magsafe-charger",
    name: "MagCharge 3-in-1 Foldable Travel Dock",
    category: "Tech",
    price: 44.99,
    comparePrice: 69.99,
    image: "assets/magsafe_charger.png",
    rating: 4.7,
    reviews: 64,
    badge: "Must-Have",
    badgeType: "hot",
    description: "The ultimate travel power companion. Foldable, compact design snaps magnetically to your iPhone, Apple Watch, and AirPods case to charge them all simultaneously. Equipped with intelligent power distribution and advanced surge protection. USB-C fast charge compatible.",
    variants: {
      type: "color",
      options: [
        { label: "Sleek Black", value: "#232323" },
        { label: "Arctic White", value: "#EDEDED" }
      ]
    }
  },
  {
    id: "cat-toy",
    name: "AeroBounce Interactive Motion Cat Toy",
    category: "Pet",
    price: 19.99,
    comparePrice: 34.99,
    image: "assets/cat_toy.png",
    rating: 4.6,
    reviews: 53,
    badge: "Viral",
    badgeType: "sale",
    description: "Keep your pet active and happy while you are busy. Equipped with a 360-degree self-rotating motion sensor, this robotic ball avoids obstacles automatically. Emits soft LED lighting to capture interest. Chargeable via USB with long-lasting standby battery.",
    variants: {
      type: "color",
      options: [
        { label: "Mint Green", value: "#A8DADC" },
        { label: "Sakura Pink", value: "#FFCAD4" },
        { label: "Soft White", value: "#F8F9FA" }
      ]
    }
  },
  {
    id: "sleep-earbuds",
    name: "Somnus Sleep-Optimizing Low Profile Earbuds",
    category: "Wellness",
    price: 79.99,
    comparePrice: 129.99,
    image: "assets/hero_banner.png", // Re-use high-quality banner asset
    rating: 4.8,
    reviews: 110,
    badge: "Popular",
    badgeType: "hot",
    description: "Designed specifically for side sleepers. These ultra-thin, low-profile Bluetooth earbuds block out ambient noise up to 24dB. Made from soft liquid silicone with a secure-fit ear-wing. Stream relaxing soundscapes or white noise directly from your phone.",
    variants: {
      type: "size",
      options: ["Standard", "Small"]
    }
  },
  {
    id: "headache-cap",
    name: "MigraSoothe 360° Headache Relief Cap",
    category: "Wellness",
    price: 29.99,
    comparePrice: 49.99,
    image: "assets/red_light_mask.png", // Clean fallback styling
    rating: 4.9,
    reviews: 215,
    badge: "Relief",
    badgeType: "sale",
    description: "Instant drug-free relief. This stretchable compression cap offers 360-degree hot or cold gel therapy. Fits comfortably around all head shapes, providing deep pressure point relief. Made of medical-grade gel and silky soft Lycra fabric.",
    variants: {
      type: "color",
      options: [
        { label: "Midnight Black", value: "#1A1A1A" },
        { label: "Dusty Pink", value: "#D9A0A0" },
        { label: "Sky Blue", value: "#8CA0BA" }
      ]
    }
  },
  {
    id: "posture-corrector",
    name: "VibeAlign Smart Posture Corrector",
    category: "Wellness",
    price: 39.99,
    comparePrice: 59.99,
    image: "assets/magsafe_charger.png", // Clean fallback styling
    rating: 4.5,
    reviews: 37,
    badge: "Smart",
    badgeType: "hot",
    description: "Train your spine to align. Built with a smart tilt sensor, this lightweight corrector vibrates gently when your posture bends past 25 degrees. Adjustable, breathable strap design hides completely underneath your regular clothing.",
    variants: {
      type: "size",
      options: ["One-Size Fits All", "Plus-Size"]
    }
  },
  {
    id: "digital-clock",
    name: "LumiNova Minimalist 3D Digital LED Clock",
    category: "Home",
    price: 24.99,
    comparePrice: 39.99,
    image: "assets/flame_diffuser.png", // Clean fallback styling
    rating: 4.7,
    reviews: 79,
    badge: "Decor",
    badgeType: "sale",
    description: "Sleek floating digit design. This minimalist 3D LED digital clock mounts on the wall or stands on a desk. Features automatic brightness dimming based on room light, dual alarms, snooze button, and date/temperature readouts.",
    variants: {
      type: "color",
      options: [
        { label: "Oatmeal Wood", value: "#D2B48C" },
        { label: "Carbon Black", value: "#2B2B2B" }
      ]
    }
  }
];

// 2. Global State Variables
let cart = JSON.parse(localStorage.getItem("aurawell_cart")) || [];
let activeCategory = "All";
let searchQuery = "";
let currentSelectedProduct = null;

// Free Shipping threshold
const SHIPPING_THRESHOLD = 50.00;

// 3. Initialize App
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupEventListeners();
  updateCartUI();
  initAnnouncementSlider();
});

// 4. Announcement Bar Auto-Slider
function initAnnouncementSlider() {
  const barItems = document.querySelectorAll(".announcement-item");
  let currentIndex = 0;
  
  if (barItems.length <= 1) return;
  
  setInterval(() => {
    barItems[currentIndex].style.display = "none";
    currentIndex = (currentIndex + 1) % barItems.length;
    barItems[currentIndex].style.display = "block";
  }, 4000);
}

// 5. Header Scroll Effect
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 6. Setup UI Event Listeners
function setupEventListeners() {
  // Category tabs
  const tabContainer = document.querySelector(".filter-tabs");
  if (tabContainer) {
    tabContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("filter-tab")) {
        document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.remove("active"));
        e.target.classList.add("active");
        activeCategory = e.target.getAttribute("data-category");
        renderProducts();
      }
    });
  }

  // Search input
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProducts();
    });
  }

  // Cart Drawer toggling
  const cartBtn = document.getElementById("cart-toggle");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartClose = document.getElementById("cart-close");

  if (cartBtn) cartBtn.addEventListener("click", toggleCartDrawer);
  if (cartClose) cartClose.addEventListener("click", toggleCartDrawer);
  if (cartBackdrop) {
    cartBackdrop.addEventListener("click", (e) => {
      if (e.target === cartBackdrop) toggleCartDrawer();
    });
  }

  // Quick view Modal close
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  // Accordions (FAQs)
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const item = question.parentElement;
      const isActive = item.classList.contains("active");
      
      // Close all first
      document.querySelectorAll(".faq-item").forEach(faq => {
        faq.classList.remove("active");
        faq.querySelector(".faq-answer").style.maxHeight = null;
        faq.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });

      if (!isActive) {
        item.classList.add("active");
        const answer = item.querySelector(".faq-answer");
        answer.style.maxHeight = answer.scrollHeight + "px";
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Newsletter signup simulation
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector(".newsletter-input");
      if (input.value) {
        showToast(`Thank you! Subscription confirmed for ${input.value}. Enjoy 15% off!`);
        input.value = "";
      }
    });
  }

  // Checkout trigger
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      toggleCartDrawer(); // Hide cart
      openCheckoutModal(); // Open checkout wizard
    });
  }
}

// 7. Toggle Cart Drawer Visibility
function toggleCartDrawer() {
  const backdrop = document.getElementById("cart-backdrop");
  backdrop.classList.toggle("open");
  
  if (backdrop.classList.contains("open")) {
    document.body.style.overflow = "hidden"; // Prevent scrolling
  } else {
    document.body.style.overflow = "";
  }
}

// 8. Render Catalog Grid
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = PRODUCTS.filter(prod => {
    const matchesCategory = activeCategory === "All" || prod.category === activeCategory;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery) || 
                          prod.description.toLowerCase().includes(searchQuery) ||
                          prod.category.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="text-center" style="grid-column: 1 / -1; padding: 60px 0;">
        <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" style="color: hsl(var(--color-text-muted)); margin-bottom: 16px;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <p style="color: hsl(var(--color-text-muted));">No products found matching "${searchQuery}".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const starHTML = `<span class="rating-stars">${"★".repeat(Math.round(prod.rating))}${"☆".repeat(5 - Math.round(prod.rating))}</span>`;
    
    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-card-media">
          <div class="product-card-badges">
            ${prod.badge ? `<span class="badge badge-${prod.badgeType}">${prod.badge}</span>` : ""}
          </div>
          <img class="product-card-img" src="${prod.image}" alt="${prod.name}">
          <button class="product-card-quickview" onclick="openQuickView('${prod.id}')">Quick View</button>
        </div>
        <div class="product-card-info">
          <span class="product-card-cat">${prod.category}</span>
          <h3 class="product-card-title" onclick="openQuickView('${prod.id}')">${prod.name}</h3>
          <div class="product-card-rating">
            ${starHTML}
            <span class="rating-count">(${prod.reviews})</span>
          </div>
          <div class="product-card-price-row">
            <span class="price-current">$${prod.price.toFixed(2)}</span>
            ${prod.comparePrice ? `<span class="price-compare">$${prod.comparePrice.toFixed(2)}</span>` : ""}
          </div>
          <button class="btn-add-cart" onclick="addToCart('${prod.id}')">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Add to Cart
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// 9. Quick View Modal Operations
function openQuickView(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  currentSelectedProduct = prod;

  const backdrop = document.getElementById("modal-backdrop");
  const modalContent = document.getElementById("quickview-content");
  
  const starHTML = `<span class="rating-stars">${"★".repeat(Math.round(prod.rating))}${"☆".repeat(5 - Math.round(prod.rating))}</span>`;
  
  // Create variants content
  let variantsHTML = "";
  if (prod.variants) {
    if (prod.variants.type === "color") {
      variantsHTML = `
        <div class="variant-section">
          <span class="variant-label">Select Color: <span id="selected-variant-label" style="font-weight: 400; text-transform: none;">${prod.variants.options[0].label}</span></span>
          <div class="variant-options">
            ${prod.variants.options.map((opt, index) => `
              <div class="variant-swatch ${index === 0 ? 'active' : ''}" data-label="${opt.label}" onclick="selectVariant(this, ${index})">
                <div class="variant-swatch-inner" style="background-color: ${opt.value};"></div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (prod.variants.type === "size") {
      variantsHTML = `
        <div class="variant-section">
          <span class="variant-label">Select Size:</span>
          <div class="variant-options">
            ${prod.variants.options.map((opt, index) => `
              <div class="variant-box ${index === 0 ? 'active' : ''}" onclick="selectVariant(this, ${index})">
                ${opt}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  modalContent.innerHTML = `
    <div class="modal-gallery">
      <img class="modal-gallery-img" src="${prod.image}" alt="${prod.name}">
    </div>
    <div class="modal-details">
      <span class="product-card-cat" style="color: hsl(var(--color-brand-accent)); font-weight: 600; margin-bottom: 8px; display: block;">${prod.category}</span>
      <h2 class="modal-title">${prod.name}</h2>
      <div class="product-card-rating">
        ${starHTML}
        <span class="rating-count">(${prod.reviews} verified reviews)</span>
      </div>
      <div class="product-card-price-row">
        <span class="price-current" style="font-size: 1.6rem;">$${prod.price.toFixed(2)}</span>
        ${prod.comparePrice ? `<span class="price-compare" style="font-size: 1.2rem;">$${prod.comparePrice.toFixed(2)}</span>` : ""}
        ${prod.comparePrice ? `<span class="badge badge-sale" style="margin-left: 8px;">Save ${(100 - (prod.price/prod.comparePrice)*100).toFixed(0)}%</span>` : ""}
      </div>
      <p class="modal-desc">${prod.description}</p>
      
      ${variantsHTML}

      <div class="modal-actions">
        <div class="qty-selector">
          <button class="qty-btn" onclick="adjustModalQty(-1)">-</button>
          <span class="qty-val" id="modal-qty">1</span>
          <button class="qty-btn" onclick="adjustModalQty(1)">+</button>
        </div>
        <button class="btn btn-primary" onclick="addSelectedToCart()">Add to Shopping Cart</button>
      </div>
    </div>
  `;

  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

// Variant Selection Interactive Trigger
function selectVariant(element, index) {
  const container = element.parentElement;
  container.querySelectorAll(".variant-swatch, .variant-box").forEach(el => el.classList.remove("active"));
  element.classList.add("active");

  const labelSpan = document.getElementById("selected-variant-label");
  if (labelSpan && element.hasAttribute("data-label")) {
    labelSpan.innerText = element.getAttribute("data-label");
  }
}

function adjustModalQty(change) {
  const qtyEl = document.getElementById("modal-qty");
  let current = parseInt(qtyEl.innerText);
  current += change;
  if (current < 1) current = 1;
  qtyEl.innerText = current;
}

// Add Custom selected item in Quick view to Cart
function addSelectedToCart() {
  if (!currentSelectedProduct) return;
  
  const qty = parseInt(document.getElementById("modal-qty").innerText);
  
  // Retrieve selected variant option
  let variantLabel = "Default";
  const activeSwatch = document.querySelector(".variant-swatch.active");
  const activeBox = document.querySelector(".variant-box.active");
  if (activeSwatch) {
    variantLabel = activeSwatch.getAttribute("data-label");
  } else if (activeBox) {
    variantLabel = activeBox.innerText.trim();
  }

  addToCart(currentSelectedProduct.id, qty, variantLabel);
  closeModal();
}

// 10. Add Items to Shopping Cart
function addToCart(productId, qty = 1, variant = "Default") {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  // Search if product with same variant is already in cart
  const existing = cart.find(item => item.id === productId && item.variant === variant);
  
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      id: productId,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      variant: variant,
      quantity: qty
    });
  }

  saveCart();
  updateCartUI();
  animateCartIcon();
  
  // Show confirmation toast
  showToast(`Added ${qty}x ${prod.name} (${variant}) to your cart.`);
}

function updateCartQty(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeCartItem(index) {
  const name = cart[index].name;
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  showToast(`Removed ${name} from your cart.`);
}

function saveCart() {
  localStorage.setItem("aurawell_cart", JSON.stringify(cart));
}

// 11. Shopping Cart UI Updates
function updateCartUI() {
  // Update header badges
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartBadge = document.querySelector(".cart-count-badge");
  if (cartBadge) {
    cartBadge.innerText = totalItems;
    cartBadge.style.transform = "scale(1.2)";
    setTimeout(() => {
      cartBadge.style.transform = "scale(1)";
    }, 200);
  }

  // Draw cart items list
  const wrapper = document.getElementById("cart-items");
  if (!wrapper) return;

  if (cart.length === 0) {
    wrapper.innerHTML = `
      <div class="cart-empty-state">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-text">Your cart is currently empty.</p>
        <button class="btn btn-secondary" id="continue-shopping" onclick="toggleCartDrawer()">Continue Browsing</button>
      </div>
    `;
    // Update Subtotal/Totals in footer
    document.getElementById("cart-subtotal").innerText = "$0.00";
    document.getElementById("cart-total-footer").innerText = "$0.00";
    document.getElementById("checkout-btn").disabled = true;
    
    // Update Shipping Goal bar
    updateShippingGoal(0);
    return;
  }

  document.getElementById("checkout-btn").disabled = false;
  wrapper.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-variant">Variant: ${item.variant}</span>
        <div class="cart-item-actions">
          <div class="qty-selector">
            <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
          </div>
          <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
        <button class="cart-item-remove" onclick="removeCartItem(${index})">Remove</button>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  document.getElementById("cart-subtotal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-total-footer").innerText = `$${subtotal.toFixed(2)}`;
  
  // Free Shipping Calculation
  updateShippingGoal(subtotal);
}

function updateShippingGoal(subtotal) {
  const bar = document.getElementById("shipping-progress");
  const text = document.getElementById("shipping-text");
  if (!bar || !text) return;

  if (subtotal >= SHIPPING_THRESHOLD) {
    bar.style.width = "100%";
    text.innerHTML = `🎉 You qualify for <strong>FREE WORLDWIDE SHIPPING</strong>!`;
  } else {
    const percent = (subtotal / SHIPPING_THRESHOLD) * 100;
    const remaining = SHIPPING_THRESHOLD - subtotal;
    bar.style.width = `${percent}%`;
    text.innerHTML = `Add <span>$${remaining.toFixed(2)}</span> more to unlock <strong>FREE SHIPPING</strong>.`;
  }
}

// Animated Feedback on Add-To-Cart
function animateCartIcon() {
  const icon = document.getElementById("cart-toggle");
  icon.style.transform = "scale(1.25) rotate(-10deg)";
  setTimeout(() => {
    icon.style.transform = "scale(1) rotate(0)";
  }, 250);
}

// 12. Alert / Toast system
function showToast(message) {
  let toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.position = "fixed";
    toastContainer.style.bottom = "24px";
    toastContainer.style.left = "24px";
    toastContainer.style.zIndex = "3000";
    toastContainer.style.display = "flex";
    toastContainer.style.flexDirection = "column";
    toastContainer.style.gap = "10px";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.className = "toast-alert";
  toast.style.background = "hsl(var(--color-text-main))";
  toast.style.color = "hsl(var(--color-text-light))";
  toast.style.padding = "12px 24px";
  toast.style.borderRadius = "var(--radius-sm)";
  toast.style.fontSize = "0.9rem";
  toast.style.fontWeight = "500";
  toast.style.boxShadow = "var(--shadow-md)";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(20px)";
  toast.style.transition = "var(--transition-smooth)";
  toast.innerText = message;

  toastContainer.appendChild(toast);
  
  // Trigger entry animation
  setTimeout(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  }, 50);

  // Auto remove toast
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-10px)";
    setTimeout(() => {
      toast.remove();
    }, 350);
  }, 3500);
}

// ==========================================================================
// 13. Simulated Checkout Wizard Modals
// ==========================================================================
function openCheckoutModal() {
  const modalBackdrop = document.getElementById("checkout-backdrop");
  if (!modalBackdrop) {
    createCheckoutModalMarkup();
  }
  
  // Pop values in the shipping panel
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0.00 : 4.99;
  const tax = subtotal * 0.08; // 8% sales tax
  const total = subtotal + shipping + tax;

  document.getElementById("checkout-subtotal").innerText = `$${subtotal.toFixed(2)}`;
  document.getElementById("checkout-shipping").innerText = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  document.getElementById("checkout-tax").innerText = `$${tax.toFixed(2)}`;
  document.getElementById("checkout-total").innerText = `$${total.toFixed(2)}`;

  document.getElementById("checkout-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  document.getElementById("checkout-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

function createCheckoutModalMarkup() {
  const div = document.createElement("div");
  div.id = "checkout-backdrop";
  div.className = "modal-backdrop";
  div.innerHTML = `
    <div class="modal-container checkout-modal-container">
      <button class="modal-close-btn" onclick="closeCheckoutModal()">✕</button>
      
      <div class="checkout-steps">
        <div class="checkout-step-indicator active" id="step-indicator-1"><span>1</span> Delivery Info</div>
        <div class="checkout-step-indicator" id="step-indicator-2"><span>2</span> Secure Payment</div>
        <div class="checkout-step-indicator" id="step-indicator-3"><span>3</span> Done</div>
      </div>

      <!-- Step 1: Delivery Information -->
      <div id="checkout-step-1">
        <h3 style="margin-bottom: 20px;">Shipping Details</h3>
        <form id="shipping-form" onsubmit="submitShipping(event)">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">First Name *</label>
              <input type="text" class="form-input" required placeholder="John">
            </div>
            <div class="form-group">
              <label class="form-label">Last Name *</label>
              <input type="text" class="form-input" required placeholder="Doe">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Address *</label>
            <input type="text" class="form-input" required placeholder="123 Wellness Way">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">City *</label>
              <input type="text" class="form-input" required placeholder="Los Angeles">
            </div>
            <div class="form-group">
              <label class="form-label">Postal / ZIP Code *</label>
              <input type="text" class="form-input" required placeholder="90001">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email Address *</label>
            <input type="email" class="form-input" required placeholder="johndoe@example.com">
          </div>
          
          <div style="border-top: 1px solid hsl(var(--color-border)); margin: 24px 0; padding-top: 16px;">
            <div class="cart-summary-row"><span style="color: hsl(var(--color-text-muted));">Subtotal</span><span id="checkout-subtotal">$0.00</span></div>
            <div class="cart-summary-row"><span style="color: hsl(var(--color-text-muted));">Shipping</span><span id="checkout-shipping">FREE</span></div>
            <div class="cart-summary-row"><span style="color: hsl(var(--color-text-muted));">Tax (8%)</span><span id="checkout-tax">$0.00</span></div>
            <div class="cart-summary-row total"><span>Total Cost</span><span id="checkout-total">$0.00</span></div>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%;">Proceed to Payment</button>
        </form>
      </div>

      <!-- Step 2: Payment Simulation -->
      <div id="checkout-step-2" style="display: none;">
        <h3 style="margin-bottom: 20px;">Credit Card Information</h3>
        <form id="payment-form" onsubmit="submitPayment(event)">
          <div class="form-group">
            <label class="form-label">Cardholder Name</label>
            <input type="text" class="form-input" required placeholder="John Doe">
          </div>
          <div class="form-group">
            <label class="form-label">Card Number</label>
            <input type="text" class="form-input" required placeholder="4111 2222 3333 4444" pattern="[0-9\\s]{13,19}">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Expiry Date</label>
              <input type="text" class="form-input" required placeholder="MM/YY" pattern="[0-9]{2}/[0-9]{2}">
            </div>
            <div class="form-group">
              <label class="form-label">Security Code (CVV)</label>
              <input type="password" class="form-input" required placeholder="123" pattern="[0-9]{3,4}">
            </div>
          </div>

          <div style="background-color: hsl(var(--color-bg-surface)); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 24px; font-size: 0.8rem; color: hsl(var(--color-text-muted));">
            🔒 SSL Encrypted Checkout. Your connection is secure and your credentials are encrypted.
          </div>

          <button type="submit" class="btn btn-primary" id="pay-submit-btn" style="width: 100%;">Pay Securely Now</button>
        </form>
      </div>

      <!-- Step 3: Success Screen -->
      <div id="checkout-step-3" style="display: none;">
        <div class="success-screen">
          <div class="success-icon">✓</div>
          <h2 class="success-title">Order Placed Successfully!</h2>
          <p class="success-text">Thank you for your purchase. We are preparing your dropshipping order right now. You will receive a tracking link in your email shortly.</p>
          <div class="order-number">ORDER ID: AW-<span id="order-id-placeholder">983427</span></div>
          <br>
          <button class="btn btn-primary" onclick="finishCheckout()">Continue Browsing</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(div);
}

function submitShipping(event) {
  event.preventDefault();
  document.getElementById("checkout-step-1").style.display = "none";
  document.getElementById("checkout-step-2").style.display = "block";
  document.getElementById("step-indicator-1").classList.remove("active");
  document.getElementById("step-indicator-2").classList.add("active");
}

function submitPayment(event) {
  event.preventDefault();
  const btn = document.getElementById("pay-submit-btn");
  btn.disabled = true;
  btn.innerText = "Verifying Transaction...";

  // Simulate payment gateway check (1.5 seconds)
  setTimeout(() => {
    document.getElementById("checkout-step-2").style.display = "none";
    document.getElementById("checkout-step-3").style.display = "block";
    document.getElementById("step-indicator-2").classList.remove("active");
    document.getElementById("step-indicator-3").classList.add("active");
    
    // Generate order confirmation number
    const orderNo = Math.floor(100000 + Math.random() * 900000);
    document.getElementById("order-id-placeholder").innerText = orderNo;
  }, 1500);
}

function finishCheckout() {
  // Empty local cart state
  cart = [];
  saveCart();
  updateCartUI();
  closeCheckoutModal();
}
