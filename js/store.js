/* =========================================================
   ARIBA — Cart, Wishlist, Promo, Reviews & Order State
   ========================================================= */

(function () {
  const CART_KEY = "ariba_cart_v1";
  const WISHLIST_KEY = "ariba_wishlist_v1";
  const PROMO_KEY = "ariba_promo_v1";
  const ORDERS_KEY = "ariba_orders_v1";
  const REVIEWS_KEY = "ariba_reviews_v1";
  const RECENT_KEY = "ariba_recent_v1";

  const FREE_SHIPPING_THRESHOLD = 1999;
  const SHIPPING_FEE = 99;

  const PROMO_CODES = {
    ARIBA10: { percent: 10, freeShip: false, label: "10% off with ARIBA10" },
    WELCOME15: { percent: 15, freeShip: false, label: "15% off with WELCOME15" },
    FREESHIP: { percent: 0, freeShip: true, label: "Free shipping unlocked with FREESHIP" }
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function formatPrice(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function getProductById(id) {
    return (window.ARIBA_PRODUCTS || []).find((p) => p.id === id) || null;
  }

  /* ---------- Cart ---------- */
  function getCart() {
    return readJSON(CART_KEY, []);
  }

  function saveCart(cart) {
    writeJSON(CART_KEY, cart);
    window.dispatchEvent(new CustomEvent("ariba:cart-updated"));
  }

  function addToCart(productId, options) {
    const product = getProductById(productId);
    if (!product) return false;

    const opts = options || {};
    const size = opts.size || product.sizes[1] || product.sizes[0] || "M";
    const color = opts.color || (product.colors[0] ? product.colors[0].name : "Default");
    const qty = Math.max(1, parseInt(opts.qty, 10) || 1);

    const cart = getCart();
    const key = product.id + "__" + size + "__" + color;
    const existing = cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key: key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: size,
        color: color,
        qty: qty
      });
    }

    saveCart(cart);
    return true;
  }

  function updateCartQty(itemKey, delta) {
    const cart = getCart();
    const idx = cart.findIndex((item) => item.key === itemKey);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function removeFromCart(itemKey) {
    const cart = getCart().filter((item) => item.key !== itemKey);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    clearPromoCode();
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  /* ---------- Promo Codes ---------- */
  function getPromoCode() {
    const code = readJSON(PROMO_KEY, "");
    return code && PROMO_CODES[code] ? code : "";
  }

  function applyPromoCode(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      clearPromoCode();
      return { ok: false, message: "Enter a promo code (ARIBA10, WELCOME15, or FREESHIP)." };
    }
    if (!PROMO_CODES[code]) {
      return { ok: false, message: "Invalid code. Try ARIBA10, WELCOME15, or FREESHIP." };
    }
    writeJSON(PROMO_KEY, code);
    window.dispatchEvent(new CustomEvent("ariba:cart-updated"));
    return { ok: true, message: "Applied " + PROMO_CODES[code].label + "!" };
  }

  function clearPromoCode() {
    writeJSON(PROMO_KEY, "");
    window.dispatchEvent(new CustomEvent("ariba:cart-updated"));
  }

  function getCartTotals() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promoCode = getPromoCode();
    const promoObj = promoCode ? PROMO_CODES[promoCode] : null;
    const promoPercent = promoObj ? promoObj.percent : 0;
    const discount = Math.round((subtotal * promoPercent) / 100);
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      subtotal === 0
        ? 0
        : (promoObj && promoObj.freeShip) || afterDiscount >= FREE_SHIPPING_THRESHOLD
          ? 0
          : SHIPPING_FEE;
    const total = afterDiscount + shipping;
    const remainingForFreeShipping =
      promoObj && promoObj.freeShip ? 0 : Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

    return {
      subtotal: subtotal,
      promoCode: promoCode,
      promoPercent: promoPercent,
      discount: discount,
      shipping: shipping,
      total: total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      remainingForFreeShipping: remainingForFreeShipping
    };
  }

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    return readJSON(WISHLIST_KEY, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    let list = getWishlist();
    let added = false;
    if (list.includes(productId)) {
      list = list.filter((id) => id !== productId);
    } else {
      list.push(productId);
      added = true;
    }
    writeJSON(WISHLIST_KEY, list);
    window.dispatchEvent(new CustomEvent("ariba:wishlist-updated"));
    return added;
  }

  /* ---------- Orders & Tracking ---------- */
  function getOrders() {
    return readJSON(ORDERS_KEY, []);
  }

  function findOrder(orderId) {
    const clean = String(orderId || "").trim().toUpperCase();
    return getOrders().find((o) => o.orderId.toUpperCase() === clean) || null;
  }

  function saveOrder(orderData) {
    const orders = getOrders();
    const orderId =
      "ARB-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    const record = Object.assign(
      {
        orderId: orderId,
        status: "Confirmed & Packing",
        createdAt: new Date().toISOString()
      },
      orderData
    );
    orders.unshift(record);
    writeJSON(ORDERS_KEY, orders);
    clearCart();
    return record;
  }

  /* ---------- Product Reviews ---------- */
  function getProductReviews(productId) {
    const product = getProductById(productId);
    const base = (product && product.initialReviews) || [];
    const savedMap = readJSON(REVIEWS_KEY, {});
    const userReviews = savedMap[productId] || [];
    return userReviews.concat(base);
  }

  function addProductReview(productId, review) {
    const savedMap = readJSON(REVIEWS_KEY, {});
    if (!savedMap[productId]) savedMap[productId] = [];
    savedMap[productId].unshift({
      name: review.name,
      city: review.city || "India",
      rating: Math.min(5, Math.max(1, parseInt(review.rating, 10) || 5)),
      date: "Just now",
      text: review.text
    });
    writeJSON(REVIEWS_KEY, savedMap);
    return getProductReviews(productId);
  }

  /* ---------- Recently Viewed ---------- */
  function getRecentlyViewed() {
    return readJSON(RECENT_KEY, []);
  }

  function addRecentlyViewed(productId) {
    let list = getRecentlyViewed().filter((id) => id !== productId);
    list.unshift(productId);
    list = list.slice(0, 6);
    writeJSON(RECENT_KEY, list);
  }

  window.AribaStore = {
    formatPrice: formatPrice,
    getProductById: getProductById,
    getCart: getCart,
    addToCart: addToCart,
    updateCartQty: updateCartQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getPromoCode: getPromoCode,
    applyPromoCode: applyPromoCode,
    clearPromoCode: clearPromoCode,
    getCartTotals: getCartTotals,
    getWishlist: getWishlist,
    isWishlisted: isWishlisted,
    toggleWishlist: toggleWishlist,
    getOrders: getOrders,
    findOrder: findOrder,
    saveOrder: saveOrder,
    getProductReviews: getProductReviews,
    addProductReview: addProductReview,
    getRecentlyViewed: getRecentlyViewed,
    addRecentlyViewed: addRecentlyViewed
  };
})();
