/* =========================================================
   ARIBA — Shop Page Script (Sidebar Filters, Search, Sort, Chips)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("shop-product-grid");
  const sidebarCats = document.getElementById("sidebar-categories");
  const sidebarSizes = document.getElementById("sidebar-sizes");
  const priceSlider = document.getElementById("shop-price-slider");
  const priceValue = document.getElementById("shop-price-value");
  const filterNew = document.getElementById("filter-new");
  const filterBestseller = document.getElementById("filter-bestseller");
  const filterSale = document.getElementById("filter-sale");
  const searchInput = document.getElementById("shop-search-input");
  const sortSelect = document.getElementById("shop-sort-select");
  const chipsContainer = document.getElementById("active-filter-chips");
  const resultsCount = document.getElementById("results-count");
  const resetBtn = document.getElementById("reset-filters-btn");
  const sidebarResetBtn = document.getElementById("sidebar-reset-btn");
  const heading = document.getElementById("shop-heading");

  const CATEGORY_META = [
    { id: "all", label: "All Girls' Wear" },
    { id: "dresses", label: "Dresses" },
    { id: "tops", label: "Tops & Blouses" },
    { id: "coords", label: "Co-ord Sets" },
    { id: "bottoms", label: "Bottoms & Skirts" },
    { id: "fusion", label: "Ethnic & Fusion" },
    { id: "outerwear", label: "Outerwear & Knits" }
  ];

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get("category") || "all",
    search: params.get("search") || "",
    size: "all",
    maxPrice: 3000,
    onlyNew: params.get("filter") === "new",
    onlyBestseller: params.get("filter") === "bestseller",
    onlySale: params.get("filter") === "sale",
    sort: "featured"
  };

  if (searchInput && state.search) searchInput.value = state.search;
  if (filterNew) filterNew.checked = state.onlyNew;
  if (filterBestseller) filterBestseller.checked = state.onlyBestseller;
  if (filterSale) filterSale.checked = state.onlySale;

  function renderSidebarCategories() {
    if (!sidebarCats) return;
    const allProducts = window.ARIBA_PRODUCTS || [];
    sidebarCats.innerHTML = CATEGORY_META.map((cat) => {
      const count =
        cat.id === "all"
          ? allProducts.length
          : allProducts.filter((p) => p.category === cat.id).length;
      return `
        <button type="button" class="sidebar-cat-btn ${state.category === cat.id ? "active" : ""}" data-cat="${cat.id}">
          <span>${cat.label}</span>
          <span style="font-size:0.78rem; opacity:0.8;">${count}</span>
        </button>
      `;
    }).join("");

    sidebarCats.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderSidebarCategories();
        render();
      });
    });

    const activeCat = CATEGORY_META.find((c) => c.id === state.category);
    if (heading && activeCat) heading.textContent = activeCat.label;
  }

  function renderChips() {
    if (!chipsContainer) return;
    const chips = [];
    if (state.category !== "all") {
      const cat = CATEGORY_META.find((c) => c.id === state.category);
      chips.push({ label: "Category: " + (cat ? cat.label : state.category), key: "category" });
    }
    if (state.size !== "all") chips.push({ label: "Size: " + state.size, key: "size" });
    if (state.maxPrice < 3000) {
      chips.push({ label: "Under " + window.AribaStore.formatPrice(state.maxPrice), key: "price" });
    }
    if (state.search.trim()) chips.push({ label: 'Search: "' + state.search.trim() + '"', key: "search" });
    if (state.onlyNew) chips.push({ label: "New Arrivals", key: "new" });
    if (state.onlyBestseller) chips.push({ label: "Bestsellers", key: "bestseller" });
    if (state.onlySale) chips.push({ label: "On Sale", key: "sale" });

    chipsContainer.innerHTML = chips
      .map(
        (c) =>
          `<button type="button" class="filter-chip" data-clear-chip="${c.key}">${c.label} ✕</button>`
      )
      .join("");

    chipsContainer.querySelectorAll("[data-clear-chip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.clearChip;
        if (k === "category") {
          state.category = "all";
          renderSidebarCategories();
        } else if (k === "size") {
          state.size = "all";
          syncSizeButtons();
        } else if (k === "price") {
          state.maxPrice = 3000;
          if (priceSlider) priceSlider.value = 3000;
          if (priceValue) priceValue.textContent = "Up to ₹3,000";
        } else if (k === "search") {
          state.search = "";
          if (searchInput) searchInput.value = "";
        } else if (k === "new") {
          state.onlyNew = false;
          if (filterNew) filterNew.checked = false;
        } else if (k === "bestseller") {
          state.onlyBestseller = false;
          if (filterBestseller) filterBestseller.checked = false;
        } else if (k === "sale") {
          state.onlySale = false;
          if (filterSale) filterSale.checked = false;
        }
        render();
      });
    });
  }

  function syncSizeButtons() {
    if (!sidebarSizes) return;
    sidebarSizes.querySelectorAll("[data-size]").forEach((b) => {
      b.classList.toggle("active", b.dataset.size === state.size);
    });
  }

  function render() {
    let items = (window.ARIBA_PRODUCTS || []).slice();

    if (state.category !== "all") items = items.filter((p) => p.category === state.category);
    if (state.size !== "all") items = items.filter((p) => p.sizes.includes(state.size));
    if (state.maxPrice < 3000) items = items.filter((p) => p.price <= state.maxPrice);
    if (state.onlyNew) items = items.filter((p) => p.isNew);
    if (state.onlyBestseller) items = items.filter((p) => p.tags && p.tags.includes("bestseller"));
    if (state.onlySale) items = items.filter((p) => p.tags && p.tags.includes("sale"));

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          (p.colors || []).some((c) => c.name.toLowerCase().includes(q))
      );
    }

    if (state.sort === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      items.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else if (state.sort === "newest") {
      items.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (state.sort === "discount") {
      const disc = (p) => (p.originalPrice - p.price) / p.originalPrice;
      items.sort((a, b) => disc(b) - disc(a));
    }

    renderChips();

    const hasFilters =
      state.category !== "all" ||
      state.size !== "all" ||
      state.maxPrice < 3000 ||
      state.search.trim() !== "" ||
      state.onlyNew ||
      state.onlyBestseller ||
      state.onlySale ||
      state.sort !== "featured";

    if (resetBtn) resetBtn.style.display = hasFilters ? "inline-block" : "none";
    if (resultsCount) {
      resultsCount.textContent =
        "Showing " + items.length + " of " + (window.ARIBA_PRODUCTS || []).length + " styles";
    }

    if (!grid) return;

    if (items.length === 0) {
      grid.style.display = "block";
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching styles found</h3>
          <p>Try widening your price range, clearing search keywords, or switching categories.</p>
          <button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Show All Styles</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    grid.style.display = "";
    grid.innerHTML = items.map((p) => window.AribaUI.createProductCardHTML(p)).join("");
    window.AribaUI.bindProductCardActions(grid);
  }

  function resetFilters() {
    state.category = "all";
    state.search = "";
    state.size = "all";
    state.maxPrice = 3000;
    state.onlyNew = false;
    state.onlyBestseller = false;
    state.onlySale = false;
    state.sort = "featured";

    if (searchInput) searchInput.value = "";
    if (priceSlider) priceSlider.value = 3000;
    if (priceValue) priceValue.textContent = "Up to ₹3,000";
    if (filterNew) filterNew.checked = false;
    if (filterBestseller) filterBestseller.checked = false;
    if (filterSale) filterSale.checked = false;
    if (sortSelect) sortSelect.value = "featured";

    renderSidebarCategories();
    syncSizeButtons();
    render();
  }

  // Bind controls
  if (sidebarSizes) {
    sidebarSizes.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.size = btn.dataset.size;
        syncSizeButtons();
        render();
      });
    });
  }

  if (priceSlider) {
    priceSlider.addEventListener("input", () => {
      state.maxPrice = parseInt(priceSlider.value, 10) || 3000;
      if (priceValue) {
        priceValue.textContent = "Up to " + window.AribaStore.formatPrice(state.maxPrice);
      }
      render();
    });
  }

  if (filterNew) filterNew.addEventListener("change", () => { state.onlyNew = filterNew.checked; render(); });
  if (filterBestseller) filterBestseller.addEventListener("change", () => { state.onlyBestseller = filterBestseller.checked; render(); });
  if (filterSale) filterSale.addEventListener("change", () => { state.onlySale = filterSale.checked; render(); });
  if (searchInput) searchInput.addEventListener("input", () => { state.search = searchInput.value; render(); });
  if (sortSelect) sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; render(); });
  if (resetBtn) resetBtn.addEventListener("click", resetFilters);
  if (sidebarResetBtn) sidebarResetBtn.addEventListener("click", resetFilters);

  // Recently Viewed section
  const recentIds = window.AribaStore.getRecentlyViewed();
  const recentProducts = recentIds
    .map((id) => window.AribaStore.getProductById(id))
    .filter(Boolean)
    .slice(0, 4);
  const recentSection = document.getElementById("shop-recent-section");
  const recentGrid = document.getElementById("shop-recent-grid");
  if (recentSection && recentGrid && recentProducts.length > 0) {
    recentSection.style.display = "block";
    recentGrid.innerHTML = recentProducts
      .map((p) => window.AribaUI.createProductCardHTML(p))
      .join("");
    window.AribaUI.bindProductCardActions(recentGrid);
  }

  renderSidebarCategories();
  syncSizeButtons();
  render();
});
