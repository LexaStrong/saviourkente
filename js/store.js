/* ============================================================
   SAVIOUR KENTE VENTURES — Product Catalog
   Product data and rendering engine
   ============================================================ */

const PRODUCTS = [
  // ── Kente Cloth (Full Pieces) ──
  {
    id: 'kc-001',
    name: 'Adwinasa Royal Kente',
    category: 'kente-cloth',
    price: 1500,
    wholesalePrice: 1200,
    image: 'assets/product-royal-cloth.png',
    badge: 'bestseller',
    description: 'The most prestigious kente pattern, "all motifs are used up." Hand-woven in Bonwire with premium silk and cotton threads. Reserved traditionally for royalty.',
    details: 'Size: 12ft x 6ft | Material: Silk & Cotton Blend | Weave Time: 3-4 weeks'
  },
  {
    id: 'kc-002',
    name: 'Sika Futoro Kente Cloth',
    category: 'kente-cloth',
    price: 1200,
    wholesalePrice: 950,
    image: 'assets/product-kente-cloth.png',
    badge: 'wholesale',
    description: 'The "Gold Dust" pattern, symbolizing wealth and economic prosperity. Classic gold and black geometric design, perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton | Weave Time: 2-3 weeks'
  },
  {
    id: 'kc-003',
    name: 'Kente Weaving Strips (Set of 12)',
    category: 'kente-cloth',
    price: 480,
    wholesalePrice: 380,
    image: 'assets/product-kente-strips.png',
    badge: 'wholesale',
    description: 'Individual hand-woven kente strips in assorted traditional patterns. Perfect for crafts, custom projects, or creating your own unique kente piece.',
    details: 'Strip Width: 4 inches | Length: 6ft each | Material: Cotton'
  },

  // ── Accessories ──
  {
    id: 'ac-001',
    name: 'Kente Tote Bag - Adinkra Edition',
    category: 'accessories',
    price: 250,
    wholesalePrice: 190,
    image: 'assets/product-kente-bag.png',
    badge: 'bestseller',
    description: 'Handcrafted tote bag featuring authentic kente fabric with leather trim and handles. Adinkra symbol accents. Spacious interior with zip closure.',
    details: 'Size: 16" x 12" x 5" | Handle Drop: 10" | Interior Pocket: Yes'
  },
  {
    id: 'ac-002',
    name: 'Kente Necktie & Bow Tie Set',
    category: 'accessories',
    price: 180,
    wholesalePrice: 140,
    image: 'assets/product-kente-tie.png',
    badge: 'new',
    description: 'Premium menswear set featuring a kente necktie and matching bow tie with pocket square. Perfect for weddings, graduations, and formal events.',
    details: 'Tie Length: 58" | Bow Tie: Adjustable | Includes: Tie, Bow Tie, Pocket Square'
  },
  {
    id: 'ac-003',
    name: 'Graduation Kente Stole',
    category: 'accessories',
    price: 150,
    wholesalePrice: 110,
    image: 'assets/product-kente-stole.png',
    badge: 'bestseller',
    description: 'Celebrate your achievement with an authentic hand-woven kente graduation stole. Features traditional Adinkra symbols representing wisdom and knowledge.',
    details: 'Length: 72" | Width: 5" | Material: Cotton & Rayon | Fringe: Yes'
  },

  // ── Cultural Wares ──
  {
    id: 'cw-001',
    name: 'Traditional Beaded Jewelry Set',
    category: 'cultural-wares',
    price: 200,
    wholesalePrice: 150,
    image: 'assets/product-beads.png',
    badge: 'new',
    description: 'Handmade Ghanaian glass bead jewelry set with Adinkra charm accents. Includes necklace, bracelet, and waist beads in traditional colors.',
    details: 'Includes: Necklace, 2 Bracelets, Waist Beads | Material: Recycled Glass & Brass'
  },
  {
    id: 'cw-002',
    name: 'Kente Ceremonial Fan',
    category: 'cultural-wares',
    price: 120,
    wholesalePrice: 90,
    image: 'assets/product-fan.png',
    badge: null,
    description: 'Beautiful hand-crafted ceremonial fan with kente fabric and cowrie shell embellishments. Carved hardwood handle with Adinkra symbols.',
    details: 'Diameter: 14" | Handle: Carved Hardwood | Accent: Cowrie Shells'
  },

  // ── Custom / Wedding ──
  {
    id: 'cu-001',
    name: 'Wedding Kente Set - Bride & Groom',
    category: 'custom-orders',
    price: 3500,
    wholesalePrice: 2800,
    image: 'assets/product-wedding-set.png',
    badge: 'bestseller',
    description: 'Complete traditional wedding kente set for bride and groom. Includes matching kente cloth, headwrap (duku), cap (kufi), sandals, and jewelry. Custom color coordination available.',
    details: 'Includes: 2 Kente Cloths, Headwrap, Cap, Sandals, Necklace, Bracelet | Lead Time: 4-6 weeks'
  },
  {
    id: 'cu-002',
    name: 'Kente Two-Piece Outfit - Women',
    category: 'custom-orders',
    price: 800,
    wholesalePrice: 650,
    image: 'assets/product-kente-dress.png',
    badge: null,
    description: 'Elegant women\'s two-piece kente outfit with peplum blouse and wrap skirt. Hand-woven fabric with modern tailoring. Custom sizing available.',
    details: 'Sizes: XS-3XL | Material: Hand-woven Kente | Custom Sizing: Available'
  }
  ,{
    id: 'kc-grid-001',
    name: 'Kente Cloth Pattern 1',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-1.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-002',
    name: 'Kente Cloth Pattern 2',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-2.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-003',
    name: 'Kente Cloth Pattern 3',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-3.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-004',
    name: 'Kente Cloth Pattern 4',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-4.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-005',
    name: 'Kente Cloth Pattern 5',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-5.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-006',
    name: 'Kente Cloth Pattern 6',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-6.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-007',
    name: 'Kente Cloth Pattern 7',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-7.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-008',
    name: 'Kente Cloth Pattern 8',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-8.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-009',
    name: 'Kente Cloth Pattern 9',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-9.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-010',
    name: 'Kente Cloth Pattern 10',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-10.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-011',
    name: 'Kente Cloth Pattern 11',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-11.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-012',
    name: 'Kente Cloth Pattern 12',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-12.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-013',
    name: 'Kente Cloth Pattern 13',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-13.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-014',
    name: 'Kente Cloth Pattern 14',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-14.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-015',
    name: 'Kente Cloth Pattern 15',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-15.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-016',
    name: 'Kente Cloth Pattern 16',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-16.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-017',
    name: 'Kente Cloth Pattern 17',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-17.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-018',
    name: 'Kente Cloth Pattern 18',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-18.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-019',
    name: 'Kente Cloth Pattern 19',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-19.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-020',
    name: 'Kente Cloth Pattern 20',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-20.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-021',
    name: 'Kente Cloth Pattern 21',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-21.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-022',
    name: 'Kente Cloth Pattern 22',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-22.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-023',
    name: 'Kente Cloth Pattern 23',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-23.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
  ,{
    id: 'kc-grid-024',
    name: 'Kente Cloth Pattern 24',
    category: 'kente-cloth',
    price: 450,
    wholesalePrice: 380,
    image: 'assets/product-grid-24.jpg',
    badge: null,
    description: 'Authentic hand-woven kente cloth pattern. Perfect for ceremonies and celebrations.',
    details: 'Size: 12ft x 6ft | Material: Cotton/Silk Blend | Weave Time: 2-3 weeks'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'kente-cloth', label: 'Kente Cloth' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'cultural-wares', label: 'Cultural Wares' },
  { id: 'custom-orders', label: 'Custom Orders' }
];

/* ── Format Currency ──────────────────────────────────────── */
function formatPrice(amount) {
  return `GH₵ ${amount.toLocaleString('en')}`;
}

/* ── Generate WhatsApp Message URL ────────────────────────── */
function getWhatsAppURL(product) {
  const message = encodeURIComponent(
    `Hi Saviour Kente Ventures! 👋\n\n` +
    `I'm interested in:\n` +
    `📦 *${product.name}*\n` +
    `💰 Price: ${formatPrice(product.price)}\n\n` +
    `Please confirm availability and delivery details. Thank you!`
  );
  return `https://wa.me/233262583840?text=${message}`;
}

/* ── Render Product Card ──────────────────────────────────── */
function renderProductCard(product) {
  const badgeHTML = product.badge
    ? `<span class="product-badge ${product.badge}">${
        product.badge === 'bestseller' ? '⭐ Best Seller' :
        product.badge === 'wholesale' ? '📦 Wholesale' :
        product.badge === 'new' ? '✨ New' : product.badge
      }</span>`
    : '';

  return `
    <article class="product-card reveal" data-category="${product.category}" data-id="${product.id}">
      <div class="product-image">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="product-quick-view" onclick="openQuickView('${product.id}')" aria-label="Quick view ${product.name}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category.replace(/-/g, ' ')}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <div>
            <span class="product-price">${formatPrice(product.price)}</span>
            <span class="product-price-wholesale">Wholesale: ${formatPrice(product.wholesalePrice)}</span>
          </div>
          <div class="product-actions">
            <button class="product-btn product-btn-cart" onclick="addToCart('${product.id}')" title="Add to cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </button>
            <a class="product-btn product-btn-whatsapp" href="${getWhatsAppURL(product)}" target="_blank" rel="noopener" title="Order on WhatsApp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  `;
}

/* ── Render All Products ──────────────────────────────────── */
function renderProducts(category = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = category === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === category);

  grid.innerHTML = filtered.map(renderProductCard).join('');

  // Re-trigger reveal animations
  requestAnimationFrame(() => {
    const cards = grid.querySelectorAll('.reveal');
    cards.forEach((card, i) => {
      setTimeout(() => card.classList.add('visible'), i * 80);
    });
  });
}

/* ── Filter Buttons ───────────────────────────────────────── */
function renderFilters() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;

  bar.innerHTML = CATEGORIES.map(cat => `
    <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}"
            data-category="${cat.id}"
            onclick="filterProducts('${cat.id}')">
      ${cat.label}
    </button>
  `).join('');
}

function filterProducts(category) {
  // Update active state
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });

  renderProducts(category);
}

/* ── Quick View Modal ─────────────────────────────────────── */
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quick-view-modal');
  const content = modal.querySelector('.modal');

  content.innerHTML = `
    <button class="modal-close" onclick="closeQuickView()">✕</button>
    <div class="modal-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-content">
      <span class="modal-category">${product.category.replace(/-/g, ' ')}</span>
      <h3 class="modal-name">${product.name}</h3>
      <p class="modal-description">${product.description}</p>
      <p style="font-size: 0.8rem; color: var(--color-text-dim); margin-bottom: 1rem;">${product.details}</p>
      <div class="modal-price">
        ${formatPrice(product.price)}
        <span style="display:block; font-size: 0.9rem; font-weight: 500; color: var(--green-300);">
          Wholesale: ${formatPrice(product.wholesalePrice)}
        </span>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" onclick="addToCart('${product.id}'); closeQuickView();">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Add to Cart</span>
        </button>
        <a class="btn btn-whatsapp" href="${getWhatsAppURL(product)}" target="_blank" rel="noopener">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          <span>Order on WhatsApp</span>
        </a>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Initialize Store ─────────────────────────────────────── */
function initStore() {
  renderFilters();
  renderProducts();
}
