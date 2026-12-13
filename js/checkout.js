/* =========================================================
   ARIBA — Checkout Page Script (Editable Bag, Promo, Payment, Order)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("checkout-root");
  if (!root) return;

  function renderConfirmation(order) {
    const fmt = window.AribaStore.formatPrice;
    root.innerHTML = `
      <div class="order-confirmation">
        <div class="confirmation-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div class="section-eyebrow">Order Confirmed</div>
        <h1>Thank you, ${order.customer.fullName}!</h1>
        <p style="color: var(--ink-muted);">
          Your Ariba order has been placed and is being prepared with care.
          A confirmation copy has been noted for <strong>${order.customer.email}</strong>.
        </p>

        <div class="order-meta-box">
          <div><span>Order Number</span><strong>${order.orderId}</strong></div>
          <div><span>Status</span><strong style="color:var(--success);">${order.status}</strong></div>
          <div><span>Items Ordered</span><strong>${order.items.reduce((s, i) => s + i.qty, 0)} piece(s)</strong></div>
          <div><span>Payment Method</span><strong>${order.paymentMethod}</strong></div>
          <div><span>Delivering To</span><strong>${order.customer.address}, ${order.customer.city} (${order.customer.pincode})</strong></div>
          <div><span>Total Paid / Due</span><strong>${fmt(order.totals.total)}</strong></div>
        </div>

        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <a href="contact.html?order=${encodeURIComponent(order.orderId)}#track-order" class="btn btn-accent">Track This Order</a>
          <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
          <a href="index.html" class="btn btn-outline">Back to Home</a>
        </div>
      </div>
    `;
  }

  function renderCheckout() {
    const cart = window.AribaStore.getCart();
    const totals = window.AribaStore.getCartTotals();
    const fmt = window.AribaStore.formatPrice;

    if (cart.length === 0) {
      root.innerHTML = `
        <div class="empty-state" style="margin: 48px 0 72px;">
          <h3>Your shopping bag is empty</h3>
          <p>Add your favorite Ariba pieces before checking out.</p>
          <a href="shop.html" class="btn btn-primary">Browse Collection</a>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="checkout-grid">
        <form id="checkout-form" novalidate>
          <div class="checkout-card">
            <h2>1. Delivery Information</h2>
            <div class="form-grid">
              <div class="form-group">
                <label for="fullName">Full Name *</label>
                <input type="text" id="fullName" name="fullName" placeholder="e.g., Ananya Sharma" required />
              </div>
              <div class="form-group">
                <label for="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" placeholder="10-digit mobile number" maxlength="10" required />
              </div>
              <div class="form-group full">
                <label for="email">Email Address *</label>
                <input type="email" id="email" name="email" placeholder="you@example.com" required />
              </div>
              <div class="form-group full">
                <label for="address">Street Address / Flat & Landmark *</label>
                <input type="text" id="address" name="address" placeholder="House no., street, locality" required />
              </div>
              <div class="form-group">
                <label for="city">City *</label>
                <input type="text" id="city" name="city" placeholder="e.g., Mumbai" required />
              </div>
              <div class="form-group">
                <label for="pincode">Pincode *</label>
                <input type="text" id="pincode" name="pincode" placeholder="6-digit pincode" maxlength="6" required />
              </div>
            </div>
          </div>

          <div class="checkout-card">
            <h2>2. Payment Method</h2>
            <div class="payment-options">
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="Cash on Delivery (COD)" checked />
                <div>
                  <strong>Cash on Delivery (COD)</strong>
                  <small>Pay comfortably in cash or UPI when your order arrives</small>
                </div>
              </label>

              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="UPI (GPay / PhonePe / Paytm)" />
                <div>
                  <strong>UPI (GPay / PhonePe / Paytm)</strong>
                  <small>Instant zero-fee demo payment confirmation</small>
                </div>
              </label>

              <div id="upi-extra" style="display:none; padding: 12px; background:var(--bg); border-radius:var(--radius-sm); border:1px solid var(--border);">
                <div class="form-group">
                  <label for="upiId">UPI ID (Demo)</label>
                  <input type="text" id="upiId" placeholder="yourname@upi" />
                </div>
              </div>

              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="Debit / Credit Card" />
                <div>
                  <strong>Debit / Credit Card</strong>
                  <small>Simulated demo checkout — no real payment is charged</small>
                </div>
              </label>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-block" style="padding: 16px;">
            Place Order — ${fmt(totals.total)}
          </button>
        </form>

        <aside class="checkout-card">
          <h2>Order Summary (${window.AribaStore.getCartCount()})</h2>

          <div style="margin-bottom: 18px;">
            ${cart
              .map(
                (item) => `
              <div class="cart-item">
                <a href="product.html?id=${encodeURIComponent(item.id)}">
                  <img class="cart-item-img" src="${item.image}" alt="${item.name}" />
                </a>
                <div>
                  <div class="cart-item-top">
                    <span class="cart-item-title">${item.name}</span>
                    <strong>${fmt(item.price * item.qty)}</strong>
                  </div>
                  <div class="cart-item-variant">Size: ${item.size} • ${item.color}</div>
                  <div class="cart-item-bottom">
                    <div class="mini-qty">
                      <button type="button" data-co-minus="${item.key}" aria-label="Decrease quantity">−</button>
                      <span>${item.qty}</span>
                      <button type="button" data-co-plus="${item.key}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-co-remove="${item.key}">Remove</button>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <form class="promo-row" id="checkout-promo-form">
            <input type="text" id="checkout-promo-input" placeholder="ARIBA10 / WELCOME15 / FREESHIP" value="${totals.promoCode || ""}" />
            <button type="submit" class="btn btn-soft btn-sm">Apply</button>
          </form>

          <div class="summary-line">
            <span>Subtotal</span>
            <span>${fmt(totals.subtotal)}</span>
          </div>
          ${
            totals.discount > 0
              ? `<div class="summary-line discount">
                   <span>Discount (${totals.promoCode}) <button type="button" id="co-clear-promo" class="remove-btn" style="margin-left:6px;">remove</button></span>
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

          <p style="font-size: 0.8rem; color: var(--ink-light); margin-top: 8px;">
            Free shipping above ₹1,999 • Easy 7-day returns & size exchanges on all orders.
          </p>
        </aside>
      </div>
    `;

    // Bind inline bag editing inside checkout
    root.querySelectorAll("[data-co-minus]").forEach((btn) => {
      btn.addEventListener("click", () => window.AribaStore.updateCartQty(btn.dataset.coMinus, -1));
    });
    root.querySelectorAll("[data-co-plus]").forEach((btn) => {
      btn.addEventListener("click", () => window.AribaStore.updateCartQty(btn.dataset.coPlus, 1));
    });
    root.querySelectorAll("[data-co-remove]").forEach((btn) => {
      btn.addEventListener("click", () => window.AribaStore.removeFromCart(btn.dataset.coRemove));
    });

    // Payment method toggle for UPI field
    const upiExtra = document.getElementById("upi-extra");
    root.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        if (upiExtra) {
          upiExtra.style.display = radio.value.startsWith("UPI") ? "block" : "none";
        }
      });
    });

    const promoForm = document.getElementById("checkout-promo-form");
    if (promoForm) {
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("checkout-promo-input").value;
        const res = window.AribaStore.applyPromoCode(code);
        window.AribaUI.showToast(res.message);
        renderCheckout();
      });
    }

    const clearPromo = document.getElementById("co-clear-promo");
    if (clearPromo) {
      clearPromo.addEventListener("click", () => {
        window.AribaStore.clearPromoCode();
        window.AribaUI.showToast("Promo code removed");
        renderCheckout();
      });
    }

    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(checkoutForm);
        const fullName = String(formData.get("fullName") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const address = String(formData.get("address") || "").trim();
        const city = String(formData.get("city") || "").trim();
        const pincode = String(formData.get("pincode") || "").trim();
        const paymentMethod = String(formData.get("paymentMethod") || "Cash on Delivery (COD)");

        if (!fullName || !phone || !email || !address || !city || !pincode) {
          window.AribaUI.showToast("Please fill in all required delivery fields.");
          return;
        }
        if (!/^\d{10}$/.test(phone)) {
          window.AribaUI.showToast("Please enter a valid 10-digit phone number.");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          window.AribaUI.showToast("Please enter a valid email address.");
          return;
        }
        if (!/^\d{6}$/.test(pincode)) {
          window.AribaUI.showToast("Please enter a valid 6-digit pincode.");
          return;
        }

        const order = window.AribaStore.saveOrder({
          customer: { fullName, phone, email, address, city, pincode },
          paymentMethod: paymentMethod,
          items: cart,
          totals: totals
        });

        window.AribaUI.showToast("Order " + order.orderId + " placed successfully!");
        renderConfirmation(order);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  window.addEventListener("ariba:cart-updated", () => {
    if (!root.querySelector(".order-confirmation")) {
      renderCheckout();
    }
  });

  renderCheckout();
});
