/* =========================================================
   ARIBA — Home Page Script (Tabs, Looks, Reviews, Social, FAQ)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const catGrid = document.getElementById("home-categories");
  const featuredGrid = document.getElementById("home-featured-products");
  const tabButtons = document.querySelectorAll("#home-product-tabs .tab-btn");
  const looksGrid = document.getElementById("home-looks-grid");
  const testimonialsGrid = document.getElementById("home-testimonials");
  const socialGrid = document.getElementById("home-social-grid");
  const promoBtn = document.getElementById("apply-welcome-code-btn");
  const newsletterForm = document.getElementById("newsletter-form");

  // 1. Categories
  if (catGrid && window.ARIBA_CATEGORIES) {
    catGrid.innerHTML = window.ARIBA_CATEGORIES.map(
      (cat) => `
      <a href="shop.html?category=${encodeURIComponent(cat.id)}" class="category-card">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
        <div class="category-overlay">
          <h3>${cat.name}</h3>
          <span>${cat.tagline} →</span>
        </div>
      </a>
    `
    ).join("");
  }

  // 2. Tabbed Product Showcase
  function renderProductsForTab(tab) {
    if (!featuredGrid || !window.ARIBA_PRODUCTS) return;
    let list = window.ARIBA_PRODUCTS.slice();

    if (tab === "new") {
      list = list.filter((p) => p.isNew);
    } else if (tab === "bestseller") {
      list = list.filter((p) => p.tags && p.tags.includes("bestseller"));
    } else if (tab === "under2000") {
      list = list.filter((p) => p.price <= 2000);
    } else {
      list = list.slice(0, 8);
    }

    featuredGrid.innerHTML = list
      .slice(0, 8)
      .map((p) => window.AribaUI.createProductCardHTML(p))
      .join("");
    window.AribaUI.bindProductCardActions(featuredGrid);
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProductsForTab(btn.dataset.tab);
    });
  });

  renderProductsForTab("featured");

  // 3. Apply Welcome Promo Button
  if (promoBtn) {
    promoBtn.addEventListener("click", () => {
      const res = window.AribaStore.applyPromoCode("WELCOME15");
      window.AribaUI.showToast(res.message);
    });
  }

  // 4. Shop The Look
  if (looksGrid && window.ARIBA_LOOKS) {
    const fmt = window.AribaStore.formatPrice;
    looksGrid.innerHTML = window.ARIBA_LOOKS.map((look) => {
      const items = look.productIds
        .map((id) => window.AribaStore.getProductById(id))
        .filter(Boolean);
      const total = items.reduce((sum, p) => sum + p.price, 0);

      return `
        <article class="look-card">
          <div class="look-media">
            <img src="${look.image}" alt="${look.title}" loading="lazy" />
          </div>
          <div class="look-body">
            <h3>${look.title}</h3>
            <p>${look.subtitle}</p>
            <div class="look-items-list">
              ${items
                .map(
                  (p) => `
                <div class="look-mini-item">
                  <a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a>
                  <strong>${fmt(p.price)}</strong>
                </div>
              `
                )
                .join("")}
            </div>
            <button type="button" class="btn btn-primary btn-sm btn-block" data-add-look="${look.id}" style="margin-top:auto;">
              Add Full Look to Bag — ${fmt(total)}
            </button>
          </div>
        </article>
      `;
    }).join("");

    looksGrid.querySelectorAll("[data-add-look]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const look = window.ARIBA_LOOKS.find((l) => l.id === btn.dataset.addLook);
        if (!look) return;
        look.productIds.forEach((id) => window.AribaStore.addToCart(id));
        window.AribaUI.showToast("Added complete look (" + look.title + ") to your bag!");
        window.AribaUI.openCartDrawer();
      });
    });
  }

  // 5. Testimonials
  if (testimonialsGrid && window.ARIBA_TESTIMONIALS) {
    testimonialsGrid.innerHTML = window.ARIBA_TESTIMONIALS.map(
      (t) => `
      <article class="testimonial-card">
        <div class="testimonial-stars">${"★".repeat(t.rating)}</div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author">
          <strong>${t.name} • ${t.city}</strong>
          <span>Verified Buyer</span><br/>
          <a href="product.html?id=${encodeURIComponent(t.productId)}">Shop: ${t.productName}</a>
        </div>
      </article>
    `
    ).join("");
  }

  // 6. Community Style Grid (@aribawear)
  if (socialGrid && window.ARIBA_PRODUCTS) {
    const picks = [
      "ariba-floral-midi",
      "ariba-sage-coord",
      "ariba-butter-maxi",
      "ariba-cream-cardigan",
      "ariba-peach-chikankari",
      "ariba-mocha-coord"
    ]
      .map((id) => window.AribaStore.getProductById(id))
      .filter(Boolean);

    socialGrid.innerHTML = picks
      .map(
        (p) => `
      <button type="button" class="social-tile" data-social-qv="${p.id}" aria-label="Quick view ${p.name}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="social-tile-overlay">Quick View<br/>${p.name}</div>
      </button>
    `
      )
      .join("");

    socialGrid.querySelectorAll("[data-social-qv]").forEach((tile) => {
      tile.addEventListener("click", () => window.AribaUI.openQuickView(tile.dataset.socialQv));
    });
  }

  // 7. Home FAQs Accordion
  document.querySelectorAll("#home-faq-list .accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const open = item.classList.toggle("open");
      const icon = trigger.querySelector("span:last-child");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  // 8. Newsletter
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const email = emailInput ? emailInput.value.trim() : "";
      if (!email) return;
      window.AribaStore.applyPromoCode("WELCOME15");
      window.AribaUI.showToast("Welcome to Ariba Club! Code WELCOME15 (15% off) unlocked.");
      newsletterForm.reset();
    });
  }
});
