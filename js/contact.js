/* =========================================================
   ARIBA — Contact, Live Order Tracking & FAQ Script
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const trackForm = document.getElementById("track-order-form");
  const trackInput = document.getElementById("track-order-input");
  const trackResult = document.getElementById("track-order-result");
  const recentPills = document.getElementById("recent-orders-pills");
  const contactForm = document.getElementById("contact-support-form");

  function displayOrder(orderId) {
    if (!trackResult) return;
    const order = window.AribaStore.findOrder(orderId);
    const fmt = window.AribaStore.formatPrice;

    if (!order) {
      trackResult.innerHTML = `
        <div style="padding:16px; border-radius:var(--radius-sm); background:#fdf2f2; border:1px solid #f2c6c6; color:var(--danger); font-size:0.9rem;">
          No order found with ID <strong>${orderId}</strong>. Place an order at checkout first, or select one of your recent orders above.
        </div>
      `;
      return;
    }

    const placedDate = new Date(order.createdAt).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    trackResult.innerHTML = `
      <div style="border:1px solid var(--border); border-radius:var(--radius-md); padding:20px; background:var(--bg);">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <strong style="font-size:1.05rem;">Order ${order.orderId}</strong>
            <div style="font-size:0.82rem; color:var(--ink-muted);">Placed on ${placedDate} • ${order.paymentMethod}</div>
          </div>
          <span style="padding:5px 12px; border-radius:var(--radius-pill); background:#e9f5ee; color:var(--success); font-weight:700; font-size:0.82rem; align-self:center;">
            ${order.status}
          </span>
        </div>

        <div class="track-timeline">
          <div class="track-step done">1. Order Placed ✓</div>
          <div class="track-step done">2. Quality Checked ✓</div>
          <div class="track-step">3. Shipped via Express</div>
          <div class="track-step">4. Delivered</div>
        </div>

        <div style="font-size:0.88rem; color:var(--ink-muted); margin-bottom:12px;">
          <strong>Shipping to:</strong> ${order.customer.fullName}, ${order.customer.address}, ${order.customer.city} (${order.customer.pincode})
        </div>

        <div style="display:grid; gap:8px;">
          ${order.items
            .map(
              (item) => `
            <div style="display:flex; justify-content:space-between; align-items:center; background:var(--surface); padding:10px 14px; border-radius:var(--radius-sm); border:1px solid var(--border); font-size:0.88rem;">
              <span><strong>${item.name}</strong> (${item.size}, ${item.color}) × ${item.qty}</span>
              <strong>${fmt(item.price * item.qty)}</strong>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="text-align:right; margin-top:12px; font-size:1rem;">
          Total: <strong>${fmt(order.totals.total)}</strong>
        </div>
      </div>
    `;
  }

  // Render recent orders placed in this browser
  const orders = window.AribaStore.getOrders();
  if (recentPills && orders.length > 0) {
    recentPills.innerHTML =
      '<span style="font-size:0.82rem; color:var(--ink-muted); align-self:center;">Your recent orders:</span>' +
      orders
        .slice(0, 5)
        .map(
          (o) =>
            `<button type="button" class="filter-chip" data-pick-order="${o.orderId}">${o.orderId}</button>`
        )
        .join("");

    recentPills.querySelectorAll("[data-pick-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (trackInput) trackInput.value = btn.dataset.pickOrder;
        displayOrder(btn.dataset.pickOrder);
      });
    });
  }

  // Auto-load order from URL (?order=ARB-...)
  const params = new URLSearchParams(window.location.search);
  const urlOrder = params.get("order");
  if (urlOrder) {
    if (trackInput) trackInput.value = urlOrder;
    displayOrder(urlOrder);
  }

  if (trackForm) {
    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = trackInput ? trackInput.value.trim() : "";
      if (!id) {
        window.AribaUI.showToast("Please enter your Order ID.");
        return;
      }
      displayOrder(id);
    });
  }

  // Contact form
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("c-name").value.trim();
      const email = document.getElementById("c-email").value.trim();
      const msg = document.getElementById("c-message").value.trim();
      if (!name || !email || !msg) {
        window.AribaUI.showToast("Please fill in all required fields.");
        return;
      }
      window.AribaUI.showToast("Thank you, " + name + "! Our Ariba studio team will reply within 24 hours.");
      contactForm.reset();
    });
  }

  // FAQs accordion
  document.querySelectorAll("#contact-faq-list .accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const open = item.classList.toggle("open");
      const icon = trigger.querySelector("span:last-child");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });
});
