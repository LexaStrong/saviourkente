/* ============================================================
   SAVIOUR KENTE VENTURES — Cart & Order System
   Handles client-side cart state and WhatsApp order generation
   ============================================================ */

let cart = loadCart();

function loadCart() {
  try {
    const saved = localStorage.getItem('kente-cart');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    // Re-hydrate product references from PRODUCTS array
    return parsed
      .map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        return product ? { product, quantity: item.qty } : null;
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function persistCart() {
  const minimal = cart.map(item => ({ id: item.product.id, qty: item.quantity }));
  localStorage.setItem('kente-cart', JSON.stringify(minimal));
}

/* ── Cart State Management ────────────────────────────────── */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.product.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }

  updateCartUI();
  persistCart();
  openCart();

  // Simple feedback animation on the cart icon
  const cartIcon = document.querySelector('.nav-cart');
  if (cartIcon) {
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartUI();
  persistCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
    persistCart();
  }
}

function clearCart() {
  cart = [];
  updateCartUI();
  persistCart();
}

/* ── Cart UI Updates ──────────────────────────────────────── */
function updateCartUI() {
  // Update badge count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count-val').forEach(el => {
    el.textContent = totalItems;
  });

  // Render items
  const cartItemsContainer = document.getElementById('cart-items');
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <p>Your cart is empty.</p>
        <button class="btn btn-outline" style="margin-top: 1rem;" onclick="closeCart()">Continue Shopping</button>
      </div>
    `;
    document.getElementById('cart-total-price').textContent = formatPrice(0);
    return;
  }

  let totalPrice = 0;

  cartItemsContainer.innerHTML = cart.map(item => {
    const itemTotal = item.product.price * item.quantity;
    totalPrice += itemTotal;

    return `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.product.image}" alt="${item.product.name}">
        </div>
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.product.name}</h4>
          <div class="cart-item-price">${formatPrice(item.product.price)}</div>
          <div class="cart-item-qty">
            <button onclick="updateQuantity('${item.product.id}', -1)" aria-label="Decrease quantity">-</button>
            <span>${item.quantity}</span>
            <button onclick="updateQuantity('${item.product.id}', 1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.product.id}')" aria-label="Remove item">✕</button>
      </div>
    `;
  }).join('');

  document.getElementById('cart-total-price').textContent = formatPrice(totalPrice);
}

/* ── Sidebar Toggle ───────────────────────────────────────── */
function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Checkout via WhatsApp ────────────────────────────────── */
function checkoutWhatsApp() {
  if (cart.length === 0) return;

  let message = `Hi Saviour Kente Ventures! 👋\n\nI would like to place an order for the following items:\n\n`;

  let totalPrice = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity;
    totalPrice += itemTotal;
    message += `${index + 1}. *${item.product.name}*\n`;
    message += `   Quantity: ${item.quantity}\n`;
    message += `   Subtotal: ${formatPrice(itemTotal)}\n\n`;
  });

  message += `*Total Order Value: ${formatPrice(totalPrice)}*\n\n`;
  message += `Please confirm availability, wholesale discounts (if applicable), and delivery options to my location. Thank you!`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/233262583840?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');
}
