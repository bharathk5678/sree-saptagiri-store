/* ============================================
   Sree Saptagiri Enterprises — App Logic
   ============================================ */

// --- Product Data Store ---
const PRODUCTS = [
  {
    id: 1,
    name: "Face Pack Powder",
    category: "Skincare",
    price: 550,
    weight: "250g",
    image: "images/face-pack-powder.png",
    badge: "Best Seller",
    shortDesc: "Natural Ayurvedic face pack with rose, turmeric & neem for glowing, radiant skin.",
    ingredients: ["Sprouts", "Horse Gram", "Rose", "Tulasi", "Wild Turmeric", "Neem", "Sandal Powder", "Bakuchi", "Sweet Marjoram"],
    usage: "Wash your face, then apply a little moisturizer or coconut oil. Mix one spoon of the powder with milk or curd to make a paste and apply it to your face. Leave it for 20 minutes, then wash with water. Do not use soap after washing.",
    benefits: ["Natural glow", "Deep cleansing", "Anti-aging", "Skin brightening"],
    color: "#2D5016"
  },
  {
    id: 2,
    name: "Shakti Protine Powder",
    category: "Nutrition",
    price: 750,
    weight: "250g",
    image: "images/shakti-protine-powder.png",
    badge: "Premium",
    shortDesc: "Power-packed protein blend with almonds, ashwagandha & barley for strength & vitality.",
    ingredients: ["Almond", "Cashew", "Pista", "Pumpkin Seeds", "Horse Gram", "Rock Candy", "Wheat", "Milk Powder", "Soya Beans", "Country Mallow", "Ashwagandha", "Barley"],
    usage: "Add one scoop (20gms to 30gms) in a 250ml glass of warm water or milk. Mix well while drinking so that the powder doesn't settle at the bottom of the glass.",
    benefits: ["Muscle strength", "Energy boost", "Natural protein", "Overall vitality"],
    color: "#9e7e28"
  },
  {
    id: 3,
    name: "Panchayudh",
    category: "Digestive Health",
    price: 450,
    weight: "250g",
    image: "images/panchayudh.png",
    badge: "Traditional",
    shortDesc: "Traditional 5-spice digestive formula for relief from gas, indigestion & body pains.",
    ingredients: ["Ajwain", "Ginger", "Fennel", "Long Pepper", "Jeera", "Black Salt (trace)"],
    usage: "Take ¼ spoon daily and drink water afterwards. It can be consumed after lunch or dinner. If gas pain or indigestion is persistent, you can take ½ spoon. Note: Children below 14 years can consume 2 grams mixed in 100 ml warm water.",
    benefits: ["Gas relief", "Aids digestion", "Body pain relief", "Cold & cough relief"],
    color: "#6b1d2e"
  }
];

const COMPANY = {
  name: "Sree Saptagiri Enterprises",
  tagline: "Traditional & Ayurvedic Health for Life!",
  fssai: "23626030001707",
  phone: "8886338885",
  email: "ssenterprises@gmail.com",
  address: "Bagh Amberpet, Hyderabad - 13",
  packedOn: "March 2026",
  bestBefore: "6 Months"
};

// --- Cart Management ---
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('saptagiri_cart')) || [];
    this.updateBadge();
  }

  add(productId, qty = 1) {
    const existing = this.items.find(item => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ id: productId, qty });
    }
    this.save();
    this.updateBadge();
    showToast(`Added to cart!`);
  }

  remove(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.updateBadge();
  }

  updateQty(productId, qty) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      this.save();
      this.updateBadge();
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => {
      const product = PRODUCTS.find(p => p.id === item.id);
      return total + (product ? product.price * item.qty : 0);
    }, 0);
  }

  getCount() {
    return this.items.reduce((count, item) => count + item.qty, 0);
  }

  clear() {
    this.items = [];
    this.save();
    this.updateBadge();
  }

  save() {
    localStorage.setItem('saptagiri_cart', JSON.stringify(this.items));
  }

  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.classList.toggle('show', count > 0);
    });
  }
}

const cart = new Cart();

// --- Toast Notification ---
function showToast(message) {
  const existingToast = document.querySelector('.toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">✓</span> ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// --- Navbar Scroll Effect ---
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }
}

// --- Scroll Animations ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// --- Product Cards (Homepage) ---
function renderProductCards() {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((product, i) => `
    <div class="product-card fade-up delay-${i + 1}" id="product-card-${product.id}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-card-badge">${product.badge}</span>
        <div class="product-card-actions">
          <button class="quick-action-btn" onclick="cart.add(${product.id})" title="Add to Cart">🛒</button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.category}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <p class="product-card-desc">${product.shortDesc}</p>
        <div class="product-card-footer">
          <div class="product-price">
            <span class="currency">₹</span>${product.price}<span class="product-weight">/ ${product.weight}</span>
          </div>
          <a href="product.html?id=${product.id}" class="product-card-btn">View Details</a>
        </div>
      </div>
    </div>
  `).join('');
}

// --- Product Detail Page ---
function renderProductDetail() {
  const container = document.querySelector('.product-detail');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    container.innerHTML = `
      <div class="container" style="text-align:center; padding: 4rem 0;">
        <h2>Product not found</h2>
        <p style="margin: 1rem 0;">The product you're looking for doesn't exist.</p>
        <a href="index.html" class="btn btn-primary">Back to Home</a>
      </div>`;
    return;
  }

  // Update page title
  document.title = `${product.name} — Sree Saptagiri Enterprises`;

  const detailGrid = container.querySelector('.product-detail-grid');
  if (!detailGrid) return;

  detailGrid.innerHTML = `
    <div class="product-detail-image fade-up">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-detail-info fade-up delay-1">
      <div class="breadcrumb">
        <a href="index.html">Home</a>
        <span class="sep">›</span>
        <a href="index.html#products">Products</a>
        <span class="sep">›</span>
        <span>${product.name}</span>
      </div>
      <div class="product-detail-category">${product.category}</div>
      <h1 class="product-detail-name">${product.name}</h1>
      <div class="product-detail-price">
        ₹${product.price} <span class="tax-note">(Incl. of all taxes)</span>
      </div>
      <div class="product-detail-weight">Net Weight: ${product.weight} &nbsp;•&nbsp; Best Before: ${COMPANY.bestBefore}</div>

      <div class="product-detail-section">
        <h4>🌿 Ingredients</h4>
        <div class="ingredients-list">
          ${product.ingredients.map(ing => `<span class="ingredient-tag">${ing}</span>`).join('')}
        </div>
      </div>

      <div class="product-detail-section">
        <h4>📋 How to Use</h4>
        <p class="usage-text">${product.usage}</p>
      </div>

      <div class="product-detail-section">
        <h4>✨ Benefits</h4>
        <div class="ingredients-list">
          ${product.benefits.map(b => `<span class="ingredient-tag" style="background:#FFF8E7; color: #9e7e28; border-color: #f5ecd3;">★ ${b}</span>`).join('')}
        </div>
      </div>

      <div class="quantity-selector">
        <span style="font-weight:600; color: var(--text-secondary);">Quantity:</span>
        <div class="qty-controls">
          <button class="qty-btn" id="qty-minus">−</button>
          <div class="qty-value" id="qty-value">1</div>
          <button class="qty-btn" id="qty-plus">+</button>
        </div>
      </div>

      <div class="detail-buttons">
        <button class="btn btn-primary btn-lg" id="add-to-cart-btn" onclick="addDetailToCart(${product.id})">
          🛒 Add to Cart
        </button>
        <a href="order.html" class="btn btn-outline btn-lg">Buy Now</a>
      </div>

      <div class="product-meta">
        <div class="meta-item">
          <span class="meta-icon">🏭</span>
          <span>${COMPANY.name}</span>
        </div>
        <div class="meta-item">
          <span class="meta-icon">📍</span>
          <span>${COMPANY.address}</span>
        </div>
        <div class="meta-item">
          <span class="meta-icon">🔖</span>
          <span>FSSAI: ${COMPANY.fssai}</span>
        </div>
        <div class="meta-item">
          <span class="meta-icon">🇮🇳</span>
          <span>Made in India</span>
        </div>
      </div>
    </div>
  `;

  // Quantity controls
  let qty = 1;
  const qtyValue = document.getElementById('qty-value');
  document.getElementById('qty-minus')?.addEventListener('click', () => {
    if (qty > 1) { qty--; qtyValue.textContent = qty; }
  });
  document.getElementById('qty-plus')?.addEventListener('click', () => {
    if (qty < 10) { qty++; qtyValue.textContent = qty; }
  });

  // Related products
  renderRelatedProducts(product.id);
}

function addDetailToCart(productId) {
  const qtyEl = document.getElementById('qty-value');
  const qty = qtyEl ? parseInt(qtyEl.textContent) : 1;
  cart.add(productId, qty);
}

function renderRelatedProducts(currentId) {
  const section = document.querySelector('.related-section .products-grid');
  if (!section) return;

  const related = PRODUCTS.filter(p => p.id !== currentId);
  section.innerHTML = related.map((product, i) => `
    <div class="product-card fade-up delay-${i + 1}">
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-card-badge">${product.badge}</span>
      </div>
      <div class="product-card-body">
        <div class="product-card-category">${product.category}</div>
        <h3 class="product-card-name">${product.name}</h3>
        <p class="product-card-desc">${product.shortDesc}</p>
        <div class="product-card-footer">
          <div class="product-price">
            <span class="currency">₹</span>${product.price}<span class="product-weight">/ ${product.weight}</span>
          </div>
          <a href="product.html?id=${product.id}" class="product-card-btn">View Details</a>
        </div>
      </div>
    </div>
  `).join('');
}

// --- Order Page ---
function renderOrderPage() {
  const cartContainer = document.getElementById('cart-items-container');
  const summaryContainer = document.getElementById('order-summary-container');
  if (!cartContainer) return;

  if (cart.items.length === 0) {
    cartContainer.closest('.order-grid').innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <div class="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added any products yet.</p>
        <a href="index.html#products" class="btn btn-primary">Browse Products</a>
      </div>`;
    return;
  }

  // Render cart items
  cartContainer.innerHTML = cart.items.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item" data-id="${product.id}">
        <div class="cart-item-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-weight">${product.weight}</div>
          <div class="cart-item-bottom">
            <div class="cart-item-qty">
              <button class="cart-qty-btn" onclick="updateCartQty(${product.id}, -1)">−</button>
              <div class="cart-qty-value">${item.qty}</div>
              <button class="cart-qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
            </div>
            <div class="cart-item-price">₹${product.price * item.qty}</div>
          </div>
          <button class="cart-item-remove" onclick="removeCartItem(${product.id})">✕ Remove</button>
        </div>
      </div>`;
  }).join('');

  // Render summary
  if (summaryContainer) {
    const subtotal = cart.getTotal();
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;

    summaryContainer.innerHTML = `
      <div class="summary-row">
        <span>Subtotal (${cart.getCount()} items)</span>
        <span>₹${subtotal}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span>${shipping === 0 ? '<span style="color: var(--green-600); font-weight:600;">FREE</span>' : '₹' + shipping}</span>
      </div>
      ${shipping === 0 ? '' : '<div class="summary-row" style="font-size: 0.8rem; color: var(--green-600);">Free shipping on orders above ₹500</div>'}
      <hr class="summary-divider">
      <div class="summary-total">
        <span>Total</span>
        <span>₹${total}</span>
      </div>
      <button class="btn btn-primary btn-lg place-order-btn" onclick="placeOrder()">
        Place Order
      </button>
      <div class="order-note">
        <span class="icon">🔒</span> Payment will be collected on delivery
      </div>`;
  }
}

function updateCartQty(productId, change) {
  const item = cart.items.find(i => i.id === productId);
  if (item) {
    const newQty = item.qty + change;
    if (newQty < 1) {
      removeCartItem(productId);
      return;
    }
    cart.updateQty(productId, newQty);
    renderOrderPage();
  }
}

function removeCartItem(productId) {
  cart.remove(productId);
  renderOrderPage();
}

function placeOrder() {
  // Validate form
  const form = document.getElementById('shipping-form');
  if (form && !form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Validate payment method
  const paymentSelected = document.querySelector('input[name="payment"]:checked');
  if (!paymentSelected) {
    showToast('Please select a payment method');
    return;
  }

  const paymentMethod = paymentSelected.value === 'upi' ? 'UPI Payment' : 'Cash on Delivery';

  // Show confirmation modal
  const modal = document.getElementById('order-modal');
  if (modal) {
    const orderId = 'SS' + Date.now().toString().slice(-8);
    modal.querySelector('.order-id').textContent = orderId;
    const paymentEl = modal.querySelector('.order-payment-method');
    if (paymentEl) paymentEl.textContent = paymentMethod;
    modal.classList.add('show');
    cart.clear();
  }
}

function closeModal() {
  const modal = document.getElementById('order-modal');
  if (modal) {
    modal.classList.remove('show');
    window.location.href = 'index.html';
  }
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderProductCards();
  renderProductDetail();
  renderOrderPage();

  // UPI/COD toggle
  const upiRadio = document.getElementById('payment-upi');
  const codRadio = document.getElementById('payment-cod');
  const upiDetails = document.getElementById('upi-details');
  if (upiRadio && codRadio && upiDetails) {
    upiRadio.addEventListener('change', () => {
      upiDetails.style.display = upiRadio.checked ? 'block' : 'none';
    });
    codRadio.addEventListener('change', () => {
      upiDetails.style.display = 'none';
    });
  }

  // Defer scroll animations
  setTimeout(initScrollAnimations, 100);
});
