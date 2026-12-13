/* =========================================================
   ARIBA — Product Detail Page Script (Gallery, Pincode, Reviews)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("product-detail-root");
  const breadcrumbs = document.getElementById("product-breadcrumbs");
  const relatedGrid = document.getElementById("related-products");
  const sizeGuideModal = document.getElementById("size-guide-modal");
  const closeSizeGuide = document.getElementById("close-size-guide");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeLightbox = document.getElementById("close-lightbox");

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const products = window.ARIBA_PRODUCTS || [];
  const product = window.AribaStore.getProductById(requestedId) || products[0];

  if (!product || !root) return;

  window.AribaStore.addRecentlyViewed(product.id);
  document.title = product.name + " — ARIBA";

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, label: "Studio View" }];

  let currentImgIdx = 0;
  let selectedSize = product.sizes.includes("S") ? "S" : product.sizes[0];
  let selectedColor = product.colors[0] ? product.colors[0].name : "Default";
  let quantity = 1;

  const fmt = window.AribaStore.formatPrice;
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  if (breadcrumbs) {
    breadcrumbs.innerHTML = `
      <a href="index.html">Home</a>
      <span>/</span>
      <a href="shop.html">Shop</a>
      <span>/</span>
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.categoryLabel}</a>
      <span>/</span>
      <span style="color: var(--ink);">${product.name}</span>
    `;
  }

  const isSaved = window.AribaStore.isWishlisted(product.id);

  root.innerHTML = `
    <div class="product-gallery">
      <div class="gallery-stage">
        <div class="product-main-image" style="cursor: zoom-in;" id="main-image-box" title="Click to zoom">
          <img id="main-product-img" src="${gallery[0].src}" alt="${product.name}" />
          ${
            product.badge
              ? `<span class="product-tag ${product.badge.toLowerCase() === "sale" ? "tag-sale" : ""}">${product.badge}</span>`
              : ""
          }
          <span class="gallery-caption" id="gallery-caption">${gallery[0].label}</span>
        </div>
        <button type="button" class="gallery-nav-btn prev" id="gallery-prev" aria-label="Previous photo">‹</button>
        <button type="button" class="gallery-nav-btn next" id="gallery-next" aria-label="Next photo">›</button>
      </div>

      <div class="gallery-thumbs" id="gallery-thumbs">
        ${gallery
          .map(
            (img, idx) => `
          <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-thumb-idx="${idx}" aria-label="View ${img.label}">
            <img src="${img.src}" alt="${img.label}" />
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="product-info-col">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:6px;">
        <div class="product-category-label" style="margin:0;">${product.categoryLabel} • ${product.sku}</div>
        <span style="font-size:0.78rem; color:var(--success); font-weight:700;">● In Stock — Ready to Ship</span>
      </div>

      <h1 class="product-detail-title">${product.name}</h1>

      <div class="product-detail-rating">
        <span style="color: #d6933d; font-weight: 700;">★★★★★</span>
        <strong>${product.rating.toFixed(1)}</strong>
        <a href="#reviews-section" style="text-decoration:underline;">(${product.reviews} verified reviews)</a>
      </div>

      <div class="product-detail-price">
        <span class="price-current">${fmt(product.price)}</span>
        ${
          product.originalPrice > product.price
            ? `<span class="price-original">${fmt(product.originalPrice)}</span>
               <span class="price-discount">Save ${discountPct}%</span>`
            : ""
        }
        <span class="tax-note">Inclusive of all taxes</span>
      </div>

      <p class="product-short-desc">${product.shortDesc}</p>

      <!-- Color Picker -->
      <div class="option-group">
        <div class="option-header">
          <span>Color: <strong id="selected-color-label">${selectedColor}</strong></span>
        </div>
        <div class="color-swatches" id="color-swatches">
          ${product.colors
            .map(
              (c, idx) => `
            <button type="button" class="color-swatch ${idx === 0 ? "active" : ""}" data-color="${c.name}">
              <span class="swatch-dot" style="background-color: ${c.hex};"></span>
              <span>${c.name}</span>
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Size Picker -->
      <div class="option-group">
        <div class="option-header">
          <span>Select Size: <strong id="selected-size-label">${selectedSize}</strong></span>
          <button type="button" class="size-guide-link" id="open-size-guide">Size Guide</button>
        </div>
        <div class="size-grid" id="size-grid">
          ${product.sizes
            .map(
              (sz) => `
            <button type="button" class="size-btn ${sz === selectedSize ? "active" : ""}" data-size="${sz}">
              ${sz}
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Quantity + Add to Bag -->
      <div class="purchase-row">
        <div class="qty-selector" aria-label="Quantity">
          <button type="button" id="qty-decrease" aria-label="Decrease quantity">−</button>
          <span id="qty-value">1</span>
          <button type="button" id="qty-increase" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="btn btn-primary" id="add-to-bag-btn">
          Add to Bag — ${fmt(product.price)}
        </button>
      </div>

      <div class="secondary-actions" style="grid-template-columns: 1fr auto auto;">
        <button type="button" class="btn btn-accent" id="buy-now-btn">Buy It Now</button>
        <button type="button" class="btn btn-soft" id="detail-wishlist-btn">
          ${isSaved ? "♥ Saved" : "♡ Save"}
        </button>
        <button type="button" class="btn btn-soft" id="share-product-btn" title="Copy product link">
          Share
        </button>
      </div>

      <!-- Delivery Pincode Checker -->
      <div class="pincode-box">
        <strong style="font-size: 0.86rem;">Check Delivery & COD Availability</strong>
        <form class="pincode-form" id="pincode-form">
          <input type="text" id="pincode-input" maxlength="6" placeholder="Enter 6-digit pincode (e.g. 400001)" />
          <button type="submit" class="btn btn-soft btn-sm">Check</button>
        </form>
        <div class="pincode-result" id="pincode-result"></div>
      </div>

      <div class="trust-badges">
        <div><strong>Free Shipping</strong>On orders ₹1,999+</div>
        <div><strong>7-Day Returns</strong>Hassle-free exchange</div>
        <div><strong>COD Available</strong>Pay at your doorstep</div>
      </div>

      <!-- Accordions -->
      <div class="accordion-list">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger">
            <span>Product Details & Fabric</span>
            <span>−</span>
          </button>
          <div class="accordion-content">
            <ul>
              ${product.details.map((d) => `<li>${d}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Size & Fit Notes</span>
            <span>+</span>
          </button>
          <div class="accordion-content">
            <p>${product.fitNote}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Wash & Care Instructions</span>
            <span>+</span>
          </button>
          <div class="accordion-content">
            <p>${product.care || "Gentle cold wash separately. Dry in shade."}</p>
          </div>
        </div>

        <div class="accordion-item">
          <button type="button" class="accordion-trigger">
            <span>Shipping & Easy Returns</span>
            <span>+</span>
          </button>
          <div class="accordion-content">
            <p>
              Orders dispatch within 24 hours and arrive in 3–5 business days across India.
              Enjoy free size exchanges or returns within 7 days of delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  // Gallery navigation
  const mainImg = document.getElementById("main-product-img");
  const captionEl = document.getElementById("gallery-caption");
  function showImage(index) {
    currentImgIdx = (index + gallery.length) % gallery.length;
    if (mainImg) mainImg.src = gallery[currentImgIdx].src;
    if (captionEl) captionEl.textContent = gallery[currentImgIdx].label;
    root.querySelectorAll("[data-thumb-idx]").forEach((t, i) => {
      t.classList.toggle("active", i === currentImgIdx);
    });
  }

  document.getElementById("gallery-prev").addEventListener("click", () => showImage(currentImgIdx - 1));
  document.getElementById("gallery-next").addEventListener("click", () => showImage(currentImgIdx + 1));
  root.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
    btn.addEventListener("click", () => showImage(parseInt(btn.dataset.thumbIdx, 10)));
  });

  // Lightbox zoom
  document.getElementById("main-image-box").addEventListener("click", () => {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = gallery[currentImgIdx].src;
    if (lightboxCaption) lightboxCaption.textContent = product.name + " — " + gallery[currentImgIdx].label;
    lightboxModal.classList.add("open");
  });
  if (closeLightbox && lightboxModal) {
    closeLightbox.addEventListener("click", () => lightboxModal.classList.remove("open"));
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.remove("open");
    });
  }

  // Color buttons
  const colorLabel = document.getElementById("selected-color-label");
  root.querySelectorAll("[data-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedColor = btn.dataset.color;
      if (colorLabel) colorLabel.textContent = selectedColor;
      root.querySelectorAll("[data-color]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Size buttons
  const sizeLabel = document.getElementById("selected-size-label");
  root.querySelectorAll("[data-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSize = btn.dataset.size;
      if (sizeLabel) sizeLabel.textContent = selectedSize;
      root.querySelectorAll("[data-size]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Quantity controls
  const qtyVal = document.getElementById("qty-value");
  const addBtn = document.getElementById("add-to-bag-btn");

  function updateQtyUI() {
    if (qtyVal) qtyVal.textContent = quantity;
    if (addBtn) addBtn.textContent = "Add to Bag — " + fmt(product.price * quantity);
  }

  document.getElementById("qty-decrease").addEventListener("click", () => {
    if (quantity > 1) {
      quantity -= 1;
      updateQtyUI();
    }
  });
  document.getElementById("qty-increase").addEventListener("click", () => {
    if (quantity < 10) {
      quantity += 1;
      updateQtyUI();
    }
  });

  // Add to Bag & Buy Now
  addBtn.addEventListener("click", () => {
    window.AribaStore.addToCart(product.id, {
      size: selectedSize,
      color: selectedColor,
      qty: quantity
    });
    window.AribaUI.showToast("Added " + product.name + " (" + selectedSize + ") to bag");
    window.AribaUI.openCartDrawer();
  });

  document.getElementById("buy-now-btn").addEventListener("click", () => {
    window.AribaStore.addToCart(product.id, {
      size: selectedSize,
      color: selectedColor,
      qty: quantity
    });
    window.location.href = "checkout.html";
  });

  // Wishlist & Share
  const detailWishBtn = document.getElementById("detail-wishlist-btn");
  detailWishBtn.addEventListener("click", () => {
    const added = window.AribaStore.toggleWishlist(product.id);
    detailWishBtn.textContent = added ? "♥ Saved" : "♡ Save";
    window.AribaUI.showToast(added ? "Saved to wishlist" : "Removed from wishlist");
  });

  document.getElementById("share-product-btn").addEventListener("click", () => {
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    window.AribaUI.showToast("Product link copied — share it with your besties!");
  });

  // Pincode Checker
  const pincodeForm = document.getElementById("pincode-form");
  const pincodeResult = document.getElementById("pincode-result");
  if (pincodeForm && pincodeResult) {
    pincodeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("pincode-input").value.trim();
      if (!/^\d{6}$/.test(val)) {
        pincodeResult.style.color = "var(--danger)";
        pincodeResult.textContent = "Please enter a valid 6-digit Indian pincode.";
        return;
      }
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 4);
      const dateStr = deliveryDate.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short"
      });
      pincodeResult.style.color = "var(--success)";
      pincodeResult.textContent =
        "✓ Express delivery to " + val + " by " + dateStr + " • Cash on Delivery available!";
    });
  }

  // Accordions
  root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const open = item.classList.toggle("open");
      const icon = trigger.querySelector("span:last-child");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  // Size guide modal
  const openSizeGuide = document.getElementById("open-size-guide");
  if (openSizeGuide && sizeGuideModal) {
    openSizeGuide.addEventListener("click", () => sizeGuideModal.classList.add("open"));
  }
  if (closeSizeGuide && sizeGuideModal) {
    closeSizeGuide.addEventListener("click", () => sizeGuideModal.classList.remove("open"));
  }
  if (sizeGuideModal) {
    sizeGuideModal.addEventListener("click", (e) => {
      if (e.target === sizeGuideModal) sizeGuideModal.classList.remove("open");
    });
  }

  // Reviews Section
  const reviewsList = document.getElementById("product-reviews-list");
  const reviewSummary = document.getElementById("review-summary-text");
  const reviewForm = document.getElementById("product-review-form");

  function renderReviews() {
    const reviews = window.AribaStore.getProductReviews(product.id);
    if (reviewSummary) {
      reviewSummary.innerHTML =
        "<strong>" + product.rating.toFixed(1) + " ★</strong> • Showing " + reviews.length + " review(s)";
    }
    if (!reviewsList) return;
    if (reviews.length === 0) {
      reviewsList.innerHTML = '<div class="review-card"><p>Be the first to review this Ariba piece!</p></div>';
      return;
    }
    reviewsList.innerHTML = reviews
      .map(
        (r) => `
      <article class="review-card">
        <div class="review-card-head">
          <div>
            <strong>${r.name}</strong>
            <span style="color:var(--ink-light); font-size:0.8rem;"> • ${r.city}</span>
          </div>
          <span style="color:#d6933d; letter-spacing:1px;">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
        </div>
        <p style="font-size:0.92rem; color:var(--ink-muted); margin-bottom:6px;">${r.text}</p>
        <span style="font-size:0.76rem; color:var(--ink-light);">Verified Ariba Shopper • ${r.date}</span>
      </article>
    `
      )
      .join("");
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rev-name").value.trim();
      const city = document.getElementById("rev-city").value.trim() || "India";
      const rating = document.getElementById("rev-rating").value;
      const text = document.getElementById("rev-text").value.trim();
      if (!name || !text) {
        window.AribaUI.showToast("Please fill in your name and review.");
        return;
      }
      window.AribaStore.addProductReview(product.id, { name, city, rating, text });
      reviewForm.reset();
      renderReviews();
      window.AribaUI.showToast("Thank you! Your review has been posted.");
    });
  }

  renderReviews();

  // Related products
  if (relatedGrid) {
    const related = products
      .filter((p) => p.id !== product.id)
      .sort((a, b) => (a.category === product.category ? -1 : 1))
      .slice(0, 4);
    relatedGrid.innerHTML = related
      .map((p) => window.AribaUI.createProductCardHTML(p))
      .join("");
    window.AribaUI.bindProductCardActions(relatedGrid);
  }
});
