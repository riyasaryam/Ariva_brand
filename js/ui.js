/* =========================================================
   ARIBA — Shared UI (Header, Live Search, Quick View, Drawers, Footer)
   ========================================================= */

(function () {
  const ICONS = {
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    bag:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    truck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
  };

  function getActiveNav() {
    const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") || "";
    if (page === "index.html" || page === "") return "home";
    if (page === "shop.html") return cat || "shop";
    if (page === "about.html") return "about";
    if (page === "contact.html") return "contact";
    return "";
  }

  function showToast(message) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const active = getActiveNav();

    mount.innerHTML = `
      <div class="announcement-bar">
        <div class="container announcement-inner">
          <span>Free shipping above ₹1,999 &nbsp;•&nbsp; Code <strong>ARIBA10</strong> for 10% off &nbsp;•&nbsp; <strong>WELCOME15</strong> for 15% off</span>
          <div class="announcement-links">
            <a href="contact.html#track-order">Track Order</a>
            <a href="about.html">Our Story</a>
            <a href="contact.html">Help & FAQs</a>
          </div>
        </div>
      </div>
      <header class="site-header">
        <div class="container header-inner">
          <button class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu">
            ${ICONS.menu}
          </button>

          <a href="index.html" class="brand-logo" aria-label="Ariba Home">
            ARIBA <span>Girls' Wear</span>
          </a>

          <nav class="nav-links" aria-label="Main navigation">
            <a href="index.html" class="${active === "home" ? "active" : ""}">Home</a>
            <a href="shop.html" class="${active === "shop" ? "active" : ""}">Shop All</a>
            <a href="shop.html?category=dresses" class="${active === "dresses" ? "active" : ""}">Dresses</a>
            <a href="shop.html?category=tops" class="${active === "tops" ? "active" : ""}">Tops</a>
            <a href="shop.html?category=coords" class="${active === "coords" ? "active" : ""}">Co-ords</a>
            <a href="shop.html?category=fusion" class="${active === "fusion" ? "active" : ""}">Fusion</a>
            <a href="about.html" class="${active === "about" ? "active" : ""}">About</a>
            <a href="contact.html" class="${active === "contact" ? "active" : ""}">Contact</a>
          </nav>

          <div class="header-actions">
            <button class="icon-btn" id="search-toggle-btn" aria-label="Search products" title="Search">
              ${ICONS.search}
            </button>
            <a href="contact.html#track-order" class="icon-btn" aria-label="Track your order" title="Track Order">
              ${ICONS.truck}
            </a>
            <button class="icon-btn" id="wishlist-open-btn" aria-label="Open wishlist" title="Wishlist">
              ${ICONS.heart}
              <span class="badge-count is-empty" id="wishlist-badge">0</span>
            </button>
            <button class="icon-btn" id="cart-open-btn" aria-label="Open shopping bag" title="Shopping Bag">
              ${ICONS.bag}
              <span class="badge-count is-empty" id="cart-badge">0</span>
            </button>
          </div>
        </div>

        <div class="header-search-bar" id="header-search-bar">
          <div class="container">
            <div class="header-search-wrap">
              <form class="header-search-form" id="header-search-form">
                <input type="search" id="header-search-input" placeholder="Search dresses, linen tops, co-ords, cardigans, chikankari..." autocomplete="off" />
                <button type="submit" class="btn btn-primary btn-sm">Search</button>
              </form>
              <div class="search-suggestions" id="header-search-suggestions"></div>
            </div>
          </div>
        </div>

        <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          <a href="index.html">Home</a>
          <a href="shop.html">Shop All (12 Styles)</a>
          <a href="shop.html?category=dresses">Dresses</a>
          <a href="shop.html?category=tops">Tops & Blouses</a>
          <a href="shop.html?category=coords">Co-ord Sets</a>
          <a href="shop.html?category=bottoms">Bottoms & Skirts</a>
          <a href="shop.html?category=fusion">Ethnic & Fusion</a>
          <a href="shop.html?category=outerwear">Outerwear & Knits</a>
          <a href="about.html">About Ariba</a>
          <a href="contact.html">Contact & Track Order</a>
        </nav>
      </header>
    `;

    const searchToggle = document.getElementById("search-toggle-btn");
    const searchBar = document.getElementById("header-search-bar");
    const searchInput = document.getElementById("header-search-input");
    const searchForm = document.getElementById("header-search-form");
    const suggestionsBox = document.getElementById("header-search-suggestions");
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    if (searchToggle && searchBar) {
      searchToggle.addEventListener("click", () => {
        searchBar.classList.toggle("open");
        if (searchBar.classList.contains("open") && searchInput) {
          searchInput.focus();
        }
      });
    }

    if (searchInput && suggestionsBox) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          suggestionsBox.classList.remove("open");
          suggestionsBox.innerHTML = "";
          return;
        }
        const matches = (window.ARIBA_PRODUCTS || [])
          .filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.categoryLabel.toLowerCase().includes(q) ||
              p.shortDesc.toLowerCase().includes(q)
          )
          .slice(0, 5);

        if (matches.length === 0) {
          suggestionsBox.innerHTML =
            '<div style="padding: 14px; font-size: 0.88rem; color: var(--ink-muted);">No matching styles found for "' +
            q +
            '".</div>';
        } else {
          suggestionsBox.innerHTML = matches
            .map(
              (p) => `
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="search-suggestion-item">
              <img src="${p.image}" alt="${p.name}" />
              <div class="search-suggestion-info">
                <strong>${p.name}</strong>
                <span>${p.categoryLabel}</span>
              </div>
              <strong>${window.AribaStore.formatPrice(p.price)}</strong>
            </a>
          `
            )
            .join("");
        }
        suggestionsBox.classList.add("open");
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        window.location.href = q ? "shop.html?search=" + encodeURIComponent(q) : "shop.html";
      });
    }

    if (mobileToggle && mobileNav) {
      mobileToggle.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
      });
    }

    document.getElementById("cart-open-btn").addEventListener("click", openCartDrawer);
    document.getElementById("wishlist-open-btn").addEventListener("click", openWishlistDrawer);
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-logo">ARIBA</a>
              <p>
                Thoughtfully designed everyday & occasion wear exclusively for girls and young women.
                Soft natural fabrics, flattering cuts, and effortless style.
              </p>
              <div class="payment-badges">
                <span class="payment-badge">UPI</span>
                <span class="payment-badge">VISA</span>
                <span class="payment-badge">MASTERCARD</span>
                <span class="payment-badge">COD</span>
              </div>
            </div>

            <div class="footer-col">
              <h4>Shop</h4>
              <ul>
                <li><a href="shop.html">All Clothing (12)</a></li>
                <li><a href="shop.html?category=dresses">Dresses</a></li>
                <li><a href="shop.html?category=tops">Tops & Blouses</a></li>
                <li><a href="shop.html?category=coords">Co-ord Sets</a></li>
                <li><a href="shop.html?category=bottoms">Bottoms & Skirts</a></li>
                <li><a href="shop.html?category=fusion">Ethnic & Fusion</a></li>
                <li><a href="shop.html?category=outerwear">Outerwear & Knits</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Customer Care</h4>
              <ul>
                <li><a href="contact.html#track-order">Track Your Order</a></li>
                <li><a href="checkout.html">Shopping Bag & Checkout</a></li>
                <li><a href="contact.html#faq">Shipping & 7-Day Returns</a></li>
                <li><a href="product.html?id=ariba-floral-midi">Size & Fit Guide</a></li>
                <li><a href="contact.html">Contact Support</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>About Ariba</h4>
              <ul>
                <li><a href="about.html">Our Story & Craft</a></li>
                <li><a href="about.html#fabrics">Natural Fabrics Promise</a></li>
                <li><a href="index.html#newsletter">Join Ariba Club (15% Off)</a></li>
                <li><a href="mailto:hello@aribawear.com">hello@aribawear.com</a></li>
                <li><span>Bandra West, Mumbai • Mon–Sat</span></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ARIBA Clothing. Exclusively Girls' Wear.</span>
            <span>Promo codes: <strong>ARIBA10</strong> • <strong>WELCOME15</strong> • <strong>FREESHIP</strong></span>
          </div>
        </div>
      </footer>
    `;
  }

  function mountDrawersAndModals() {
    if (document.getElementById("cart-drawer")) return;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>

      <!-- Shopping Bag Drawer -->
      <aside class="drawer" id="cart-drawer" aria-label="Shopping bag">
        <div class="drawer-header">
          <h2>Your Bag (<span id="drawer-cart-count">0</span>)</h2>
          <button class="icon-btn" id="cart-close-btn" aria-label="Close bag">${ICONS.close}</button>
        </div>
        <div class="shipping-meter" id="shipping-meter"></div>
        <div class="drawer-body" id="cart-drawer-body"></div>
        <div class="drawer-footer" id="cart-drawer-footer"></div>
      </aside>

      <!-- Wishlist Drawer -->
      <aside class="drawer" id="wishlist-drawer" aria-label="Saved wishlist">
        <div class="drawer-header">
          <h2>Wishlist (<span id="drawer-wishlist-count">0</span>)</h2>
          <button class="icon-btn" id="wishlist-close-btn" aria-label="Close wishlist">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="wishlist-drawer-body"></div>
      </aside>

      <!-- Quick View Modal -->
      <div class="modal-backdrop" id="quick-view-modal" role="dialog" aria-modal="true" aria-label="Product Quick View">
        <div class="modal-card quick-view-card" id="quick-view-content"></div>
      </div>
    `;
    document.body.appendChild(wrapper);

    document.getElementById("drawer-backdrop").addEventListener("click", closeAllDrawers);
    document.getElementById("cart-close-btn").addEventListener("click", closeAllDrawers);
    document.getElementById("wishlist-close-btn").addEventListener("click", closeAllDrawers);

    const qvModal = document.getElementById("quick-view-modal");
    qvModal.addEventListener("click", (e) => {
      if (e.target === qvModal) closeQuickView();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDrawers();
        closeQuickView();
      }
    });
  }

  function openCartDrawer() {
    closeAllDrawers();
    renderCartDrawer();
    document.getElementById("drawer-backdrop").classList.add("open");
    document.getElementById("cart-drawer").classList.add("open");
  }

  function openWishlistDrawer() {
    closeAllDrawers();
    renderWishlistDrawer();
    document.getElementById("drawer-backdrop").classList.add("open");
    document.getElementById("wishlist-drawer").classList.add("open");
  }

  function closeAllDrawers() {
    const backdrop = document.getElementById("drawer-backdrop");
    const cartDrawer = document.getElementById("cart-drawer");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    if (backdrop) backdrop.classList.remove("open");
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (wishlistDrawer) wishlistDrawer.classList.remove("open");
  }

  function closeQuickView() {
    const qvModal = document.getElementById("quick-view-modal");
    if (qvModal) qvModal.classList.remove("open");
  }

  function openQuickView(productId) {
    const product = window.AribaStore.getProductById(productId);
    const modal = document.getElementById("quick-view-modal");
    const content = document.getElementById("quick-view-content");
    if (!product || !modal || !content) return;

    const fmt = window.AribaStore.formatPrice;
    let selectedSize = product.sizes.includes("S") ? "S" : product.sizes[0];
    let selectedColor = product.colors[0] ? product.colors[0].name : "Default";

    content.innerHTML = `
      <div class="quick-view-grid">
        <div class="quick-view-media">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="quick-view-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
            <span class="section-eyebrow" style="margin:0;">${product.categoryLabel}</span>
            <button type="button" class="icon-btn" id="qv-close-btn" aria-label="Close quick view" style="width:34px;height:34px;">✕</button>
          </div>
          <h3 style="font-family: var(--font-serif); font-size: 1.45rem; font-weight: 500; margin-bottom: 6px;">${product.name}</h3>
          <div style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 12px;">
            <span style="color:#d6933d;">★</span> ${product.rating.toFixed(1)} (${product.reviews} reviews) • SKU: ${product.sku}
          </div>
          <div class="product-price-row" style="margin-bottom: 14px;">
            <span class="price-current" style="font-size: 1.3rem;">${fmt(product.price)}</span>
            <span class="price-original">${fmt(product.originalPrice)}</span>
          </div>
          <p style="font-size: 0.88rem; color: var(--ink-muted); margin-bottom: 16px;">${product.shortDesc}</p>

          <div class="option-group" style="margin-bottom: 14px;">
            <div class="option-header"><span>Color: <strong id="qv-color-label">${selectedColor}</strong></span></div>
            <div class="color-swatches">
              ${product.colors
                .map(
                  (c, idx) => `
                <button type="button" class="color-swatch ${idx === 0 ? "active" : ""}" data-qv-color="${c.name}">
                  <span class="swatch-dot" style="background:${c.hex};"></span>
                  <span>${c.name}</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="option-group" style="margin-bottom: 18px;">
            <div class="option-header"><span>Size: <strong id="qv-size-label">${selectedSize}</strong></span></div>
            <div class="size-grid">
              ${product.sizes
                .map(
                  (sz) => `
                <button type="button" class="size-btn ${sz === selectedSize ? "active" : ""}" data-qv-size="${sz}">${sz}</button>
              `
                )
                .join("")}
            </div>
          </div>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-bottom: 12px;">
            <button type="button" class="btn btn-primary btn-sm" id="qv-add-btn">Add to Bag</button>
            <button type="button" class="btn btn-accent btn-sm" id="qv-buy-btn">Buy Now</button>
          </div>
          <a href="product.html?id=${encodeURIComponent(product.id)}" style="text-align:center; font-size:0.84rem; color:var(--accent-dark); text-decoration:underline;">
            View Full Product Details & Reviews →
          </a>
        </div>
      </div>
    `;

    modal.classList.add("open");

    document.getElementById("qv-close-btn").addEventListener("click", closeQuickView);
    content.querySelectorAll("[data-qv-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColor = btn.dataset.qvColor;
        document.getElementById("qv-color-label").textContent = selectedColor;
        content.querySelectorAll("[data-qv-color]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
    content.querySelectorAll("[data-qv-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.qvSize;
        document.getElementById("qv-size-label").textContent = selectedSize;
        content.querySelectorAll("[data-qv-size]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
    document.getElementById("qv-add-btn").addEventListener("click", () => {
      window.AribaStore.addToCart(product.id, { size: selectedSize, color: selectedColor, qty: 1 });
      closeQuickView();
      showToast("Added " + product.name + " (" + selectedSize + ") to bag");
      openCartDrawer();
    });
    document.getElementById("qv-buy-btn").addEventListener("click", () => {
      window.AribaStore.addToCart(product.id, { size: selectedSize, color: selectedColor, qty: 1 });
      window.location.href = "checkout.html";
    });
  }

  function updateBadges() {
    const cartCount = window.AribaStore.getCartCount();
    const wishlistCount = window.AribaStore.getWishlist().length;

    const cartBadge = document.getElementById("cart-badge");
    const wishBadge = document.getElementById("wishlist-badge");
    const drawerCartCount = document.getElementById("drawer-cart-count");
    const drawerWishCount = document.getElementById("drawer-wishlist-count");

    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.toggle("is-empty", cartCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = wishlistCount;
      wishBadge.classList.toggle("is-empty", wishlistCount === 0);
    }
    if (drawerCartCount) drawerCartCount.textContent = cartCount;
    if (drawerWishCount) drawerWishCount.textContent = wishlistCount;
  }

  function renderCartDrawer() {
    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    const meter = document.getElementById("shipping-meter");
    if (!body || !footer || !meter) return;

    const cart = window.AribaStore.getCart();
    const totals = window.AribaStore.getCartTotals();
    const fmt = window.AribaStore.formatPrice;

    if (cart.length === 0) {
      meter.innerHTML = `Free shipping on orders above <strong>${fmt(totals.freeShippingThreshold)}</strong>`;
    } else if (totals.remainingForFreeShipping === 0) {
      meter.innerHTML = `
        You unlocked <strong>FREE Express Shipping</strong>!
        <div class="shipping-meter-bar"><div class="shipping-meter-fill" style="width:100%"></div></div>
      `;
    } else {
      const pct = Math.min(
        100,
        Math.round(
          ((totals.freeShippingThreshold - totals.remainingForFreeShipping) /
            totals.freeShippingThreshold) *
            100
        )
      );
      meter.innerHTML = `
        Add <strong>${fmt(totals.remainingForFreeShipping)}</strong> more for free shipping
        <div class="shipping-meter-bar"><div class="shipping-meter-fill" style="width:${pct}%"></div></div>
      `;
    }

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <h3>Your bag is empty</h3>
          <p>Explore our 12 dreamy dresses, linen tops, co-ord sets & ethnic wear.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Start Shopping</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <a href="product.html?id=${encodeURIComponent(item.id)}">
          <img class="cart-item-img" src="${item.image}" alt="${item.name}" />
        </a>
        <div>
          <div class="cart-item-top">
            <a href="product.html?id=${encodeURIComponent(item.id)}" class="cart-item-title">${item.name}</a>
            <strong>${fmt(item.price * item.qty)}</strong>
          </div>
          <div class="cart-item-variant">Size: ${item.size} • ${item.color}</div>
          <div class="cart-item-bottom">
            <div class="mini-qty">
              <button type="button" data-qty-minus="${item.key}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove-item="${item.key}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    footer.innerHTML = `
      <form class="promo-row" id="drawer-promo-form">
        <input type="text" id="drawer-promo-input" placeholder="Code: ARIBA10 / WELCOME15" value="${totals.promoCode || ""}" />
        <button type="submit" class="btn btn-soft btn-sm">Apply</button>
      </form>
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${fmt(totals.subtotal)}</span>
      </div>
      ${
        totals.discount > 0
          ? `<div class="summary-line discount">
               <span>Discount (${totals.promoCode}) <button type="button" id="drawer-clear-promo" class="remove-btn" style="margin-left:6px;">remove</button></span>
               <span>−${fmt(totals.discount)}</span>
             </div>`
          : ""
      }
      <div class="summary-line">
        <span>Shipping</span>
        <span>${totals.shipping === 0 ? "FREE" : fmt(totals.shipping)}</span>
      </div>
      <div class="summary-line total">
        <span>Total</span>
        <span>${fmt(totals.total)}</span>
      </div>
      <div style="display:grid; gap:8px;">
        <a href="checkout.html" class="btn btn-primary btn-block">Proceed to Checkout</a>
        <button type="button" class="remove-btn" id="drawer-clear-cart" style="text-align:center;">Clear Bag</button>
      </div>
    `;

    body.querySelectorAll("[data-qty-minus]").forEach((btn) => {
      btn.addEventListener("click", () => window.AribaStore.updateCartQty(btn.dataset.qtyMinus, -1));
    });
    body.querySelectorAll("[data-qty-plus]").forEach((btn) => {
      btn.addEventListener("click", () => window.AribaStore.updateCartQty(btn.dataset.qtyPlus, 1));
    });
    body.querySelectorAll("[data-remove-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AribaStore.removeFromCart(btn.dataset.removeItem);
        showToast("Removed item from bag");
      });
    });

    const promoForm = document.getElementById("drawer-promo-form");
    if (promoForm) {
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("drawer-promo-input").value;
        const res = window.AribaStore.applyPromoCode(code);
        showToast(res.message);
      });
    }

    const clearPromo = document.getElementById("drawer-clear-promo");
    if (clearPromo) {
      clearPromo.addEventListener("click", () => {
        window.AribaStore.clearPromoCode();
        showToast("Promo code removed");
      });
    }

    const clearCartBtn = document.getElementById("drawer-clear-cart");
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => {
        window.AribaStore.clearCart();
        showToast("Shopping bag cleared");
      });
    }
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("wishlist-drawer-body");
    if (!body) return;

    const ids = window.AribaStore.getWishlist();
    const products = ids.map((id) => window.AribaStore.getProductById(id)).filter(Boolean);
    const fmt = window.AribaStore.formatPrice;

    if (products.length === 0) {
      body.innerHTML = `
        <div class="drawer-empty">
          <h3>No saved favorites yet</h3>
          <p>Tap the heart icon on any piece you love to keep it here.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Explore Collection</a>
        </div>
      `;
      return;
    }

    body.innerHTML = products
      .map(
        (p) => `
      <div class="cart-item">
        <a href="product.html?id=${encodeURIComponent(p.id)}">
          <img class="cart-item-img" src="${p.image}" alt="${p.name}" />
        </a>
        <div>
          <div class="cart-item-top">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="cart-item-title">${p.name}</a>
            <strong>${fmt(p.price)}</strong>
          </div>
          <div class="cart-item-variant">${p.categoryLabel}</div>
          <div class="cart-item-bottom">
            <button type="button" class="btn btn-primary btn-sm" data-move-cart="${p.id}">Add to Bag</button>
            <button type="button" class="remove-btn" data-remove-wish="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    body.querySelectorAll("[data-move-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AribaStore.addToCart(btn.dataset.moveCart);
        showToast("Added to your bag");
        openCartDrawer();
      });
    });

    body.querySelectorAll("[data-remove-wish]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AribaStore.toggleWishlist(btn.dataset.removeWish);
        showToast("Removed from wishlist");
      });
    });
  }

  function createProductCardHTML(product) {
    const fmt = window.AribaStore.formatPrice;
    const wishlisted = window.AribaStore.isWishlisted(product.id);
    const discountPct =
      product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
    const secondaryImg =
      product.gallery && product.gallery[1] ? product.gallery[1].src : "";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-media">
          <a href="product.html?id=${encodeURIComponent(product.id)}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            ${
              secondaryImg
                ? `<img class="img-secondary" src="${secondaryImg}" alt="${product.name} alternate view" loading="lazy" />`
                : ""
            }
          </a>
          ${
            product.badge
              ? `<span class="product-tag ${product.badge.toLowerCase() === "sale" ? "tag-sale" : ""}">${product.badge}</span>`
              : ""
          }
          <button
            type="button"
            class="wishlist-toggle ${wishlisted ? "active" : ""}"
            data-wishlist-btn="${product.id}"
            aria-label="Save ${product.name} to wishlist"
          >
            ${ICONS.heart}
          </button>
          <button type="button" class="quick-view-trigger" data-quick-view="${product.id}">
            Quick View
          </button>
        </div>

        <div class="product-card-body">
          <div class="product-card-meta">
            <span>${product.categoryLabel}</span>
            <span class="product-rating"><span class="star">★</span> ${product.rating.toFixed(1)} (${product.reviews})</span>
          </div>

          <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card-title">${product.name}</a>

          <div class="card-color-dots" title="Available colors">
            ${product.colors
              .map(
                (c) =>
                  `<span class="card-color-dot" style="background:${c.hex};" title="${c.name}"></span>`
              )
              .join("")}
          </div>

          <div class="product-price-row">
            <span class="price-current">${fmt(product.price)}</span>
            ${
              product.originalPrice > product.price
                ? `<span class="price-original">${fmt(product.originalPrice)}</span>
                   <span class="price-discount">${discountPct}% OFF</span>`
                : ""
            }
          </div>

          <div class="product-card-actions dual-buy">
            <button type="button" class="btn btn-primary btn-sm" data-quick-add="${product.id}">Add to Bag</button>
            <button type="button" class="btn btn-soft btn-sm" data-card-buy="${product.id}">Buy Now</button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCardActions(root) {
    const scope = root || document;

    scope.querySelectorAll("[data-quick-add]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const id = btn.dataset.quickAdd;
        const p = window.AribaStore.getProductById(id);
        if (window.AribaStore.addToCart(id)) {
          showToast("Added " + (p ? p.name : "item") + " to bag");
          openCartDrawer();
        }
      });
    });

    scope.querySelectorAll("[data-card-buy]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const id = btn.dataset.cardBuy;
        if (window.AribaStore.addToCart(id)) {
          window.location.href = "checkout.html";
        }
      });
    });

    scope.querySelectorAll("[data-quick-view]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => openQuickView(btn.dataset.quickView));
    });

    scope.querySelectorAll("[data-wishlist-btn]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const id = btn.dataset.wishlistBtn;
        const added = window.AribaStore.toggleWishlist(id);
        showToast(added ? "Saved to wishlist" : "Removed from wishlist");
      });
    });
  }

  function syncWishlistButtons() {
    document.querySelectorAll("[data-wishlist-btn]").forEach((btn) => {
      const id = btn.dataset.wishlistBtn;
      btn.classList.toggle("active", window.AribaStore.isWishlisted(id));
    });
  }

  function initSharedUI() {
    renderHeader();
    renderFooter();
    mountDrawersAndModals();
    updateBadges();

    window.addEventListener("ariba:cart-updated", () => {
      updateBadges();
      renderCartDrawer();
    });

    window.addEventListener("ariba:wishlist-updated", () => {
      updateBadges();
      renderWishlistDrawer();
      syncWishlistButtons();
    });
  }

  window.AribaUI = {
    init: initSharedUI,
    showToast: showToast,
    openCartDrawer: openCartDrawer,
    openWishlistDrawer: openWishlistDrawer,
    closeAllDrawers: closeAllDrawers,
    openQuickView: openQuickView,
    createProductCardHTML: createProductCardHTML,
    bindProductCardActions: bindProductCardActions
  };

  document.addEventListener("DOMContentLoaded", initSharedUI);
})();
