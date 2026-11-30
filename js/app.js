import { MOVIES } from "./movies.js";
import { renderPosterSVG, renderBarcodeSVG } from "./artwork.js";

/* ==========================================================================
   State & Persistence
   ========================================================================== */
const STORAGE_CART = "roxy_dvd_cart_v1";
const STORAGE_WATCHLIST = "roxy_dvd_watchlist_v1";

const PROMO_CODES = {
  RETRO10: { rate: 0.1, label: "PROMO RETRO10 (10%)" },
  ROXY99: { rate: 0.15, label: "PROMO ROXY99 (15%)" }
};

const state = {
  search: "",
  genre: "all",
  decade: "all",
  edition: "all",
  sort: "catalog",
  view: "grid", // "grid" | "spines"
  featuredIndex: 0,
  modalMovieId: null,
  modalQty: 1,
  modalFlipped: false,
  promoCode: null,
  cart: loadJSON(STORAGE_CART, []),
  watchlist: loadJSON(STORAGE_WATCHLIST, []),
  // Interactive CRT DVD Deck state
  deckIndex: 0,
  deckPlaying: true,
  deckSeconds: 4462, // 01:14:22
  rouletteMovieId: null
};

const FEATURED_MOVIES = MOVIES.filter((m) => m.featured);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function getMovieById(id) {
  return MOVIES.find((m) => m.id === id);
}

/* ==========================================================================
   DOM References
   ========================================================================== */
const el = {
  // Header
  cartCount: document.getElementById("cart-count"),
  watchlistCount: document.getElementById("watchlist-count"),
  openCartBtn: document.getElementById("open-cart-btn"),
  openWatchlistBtn: document.getElementById("open-watchlist-btn"),
  openRouletteBtn: document.getElementById("open-roulette-btn"),

  // Hero Showcase
  heroStage: document.getElementById("hero-dvd-stage"),
  heroCat: document.getElementById("hero-featured-cat"),
  heroTitle: document.getElementById("hero-movie-title"),
  heroSub: document.getElementById("hero-movie-sub"),
  heroPrice: document.getElementById("hero-movie-price"),
  heroNote: document.getElementById("hero-staff-note"),
  heroAddBtn: document.getElementById("hero-add-btn"),
  heroInspectBtn: document.getElementById("hero-inspect-btn"),
  heroPrevBtn: document.getElementById("hero-prev-btn"),
  heroNextBtn: document.getElementById("hero-next-btn"),
  heroDots: document.getElementById("hero-dots"),
  heroSpinBtn: document.getElementById("hero-spin-btn"),

  // Ticket Banner
  bannerBundleStatus: document.getElementById("banner-bundle-status"),
  bannerBundleFill: document.getElementById("banner-bundle-fill"),
  bannerCopyCode: document.getElementById("banner-copy-code"),

  // Controls & Grid
  visibleCount: document.getElementById("visible-count"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  decadeFilter: document.getElementById("decade-filter"),
  editionFilter: document.getElementById("edition-filter"),
  sortSelect: document.getElementById("sort-select"),
  viewGridBtn: document.getElementById("view-grid-btn"),
  viewSpinesBtn: document.getElementById("view-spines-btn"),
  genrePills: document.getElementById("genre-pills"),
  movieGrid: document.getElementById("movie-grid"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),

  // Interactive CRT DVD Deck
  crtOsdState: document.getElementById("crt-osd-state"),
  crtMovieName: document.getElementById("crt-movie-name"),
  crtMovieSpecs: document.getElementById("crt-movie-specs"),
  crtTimecode: document.getElementById("crt-timecode"),
  deckVfdReadout: document.getElementById("deck-vfd-readout"),
  deckPrevBtn: document.getElementById("deck-prev-btn"),
  deckPlayBtn: document.getElementById("deck-play-btn"),
  deckNextBtn: document.getElementById("deck-next-btn"),
  deckInspectBtn: document.getElementById("deck-inspect-btn"),

  // Inspector Modal
  movieModal: document.getElementById("movie-modal"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  modalFlipCard: document.getElementById("modal-flip-card"),
  modalFrontFace: document.getElementById("modal-front-face"),
  modalBackFace: document.getElementById("modal-back-face"),
  flipCaseBtn: document.getElementById("flip-case-btn"),
  flipCaseLabel: document.getElementById("flip-case-label"),
  modalBadges: document.getElementById("modal-badges"),
  modalTitle: document.getElementById("modal-title"),
  modalByline: document.getElementById("modal-byline"),
  modalPrice: document.getElementById("modal-price"),
  modalOriginalPrice: document.getElementById("modal-original-price"),
  modalStock: document.getElementById("modal-stock"),
  modalSynopsis: document.getElementById("modal-synopsis"),
  modalStaffNote: document.getElementById("modal-staff-note"),
  modalSpecsGrid: document.getElementById("modal-specs-grid"),
  modalBonusesList: document.getElementById("modal-bonuses-list"),
  modalQtyMinus: document.getElementById("modal-qty-minus"),
  modalQtyVal: document.getElementById("modal-qty-val"),
  modalQtyPlus: document.getElementById("modal-qty-plus"),
  modalAddToCart: document.getElementById("modal-add-to-cart"),
  modalWatchlistBtn: document.getElementById("modal-watchlist-btn"),
  modalWatchLabel: document.getElementById("modal-watch-label"),

  // Staff Spin Roulette Modal
  rouletteModal: document.getElementById("roulette-modal"),
  closeRouletteBtn: document.getElementById("close-roulette-btn"),
  rouletteTitle: document.getElementById("roulette-title"),
  rouletteSub: document.getElementById("roulette-sub"),
  rouletteSpinTrigger: document.getElementById("roulette-spin-trigger"),
  rouletteInspectTrigger: document.getElementById("roulette-inspect-trigger"),

  // Cart / Receipt Drawer
  cartBackdrop: document.getElementById("cart-drawer-backdrop"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  receiptPerks: document.getElementById("receipt-perks"),
  receiptBundleMsg: document.getElementById("receipt-bundle-msg"),
  receiptShipMsg: document.getElementById("receipt-ship-msg"),
  cartItemsView: document.getElementById("cart-items-view"),
  cartItemsList: document.getElementById("cart-items-list"),
  cartEmptyState: document.getElementById("cart-empty-state"),
  cartTotalsArea: document.getElementById("cart-totals-area"),
  cartBrowseBtn: document.getElementById("cart-browse-btn"),
  promoForm: document.getElementById("promo-form"),
  promoInput: document.getElementById("promo-input"),
  promoFeedback: document.getElementById("promo-feedback"),
  sumSubtotal: document.getElementById("sum-subtotal"),
  sumBundleRow: document.getElementById("sum-bundle-row"),
  sumBundle: document.getElementById("sum-bundle"),
  sumPromoRow: document.getElementById("sum-promo-row"),
  sumPromoLabel: document.getElementById("sum-promo-label"),
  sumPromo: document.getElementById("sum-promo"),
  sumShipping: document.getElementById("sum-shipping"),
  sumTotal: document.getElementById("sum-total"),
  proceedCheckoutBtn: document.getElementById("proceed-checkout-btn"),

  // Checkout & Success inside Receipt
  checkoutFormView: document.getElementById("checkout-form-view"),
  backToBagBtn: document.getElementById("back-to-bag-btn"),
  checkoutTotalDisplay: document.getElementById("checkout-total-display"),
  checkoutSuccessView: document.getElementById("checkout-success-view"),
  confirmOrderNo: document.getElementById("confirm-order-no"),
  confirmNote: document.getElementById("confirm-note"),
  confirmItemsSummary: document.getElementById("confirm-items-summary"),
  confirmTotalPaid: document.getElementById("confirm-total-paid"),
  confirmDoneBtn: document.getElementById("confirm-done-btn"),

  // Watchlist Drawer
  watchlistBackdrop: document.getElementById("watchlist-drawer-backdrop"),
  closeWatchlistBtn: document.getElementById("close-watchlist-btn"),
  watchlistItems: document.getElementById("watchlist-items"),

  // Toast
  toastRegion: document.getElementById("toast-region")
};

/* ==========================================================================
   Reusable Physical Amaray DVD Keep-Case Markup
   ========================================================================== */
function buildDVDCaseHTML(movie, uid) {
  const shortEdition = movie.discs > 1 ? `${movie.discs}-DISC SET` : "WIDESCREEN";
  return `
    <div class="dvd-case-unit">
      <div class="optical-disc" aria-hidden="true"></div>
      <div class="amaray-case">
        <div class="dvd-header-strip">
          <span class="dvd-logo-badge">DVD</span>
          <span class="dvd-strip-edition">${shortEdition}</span>
        </div>
        <div class="dvd-artwork-wrap">
          ${renderPosterSVG(movie, uid)}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Hero Featured Spotlight
   ========================================================================== */
function renderHeroShowcase() {
  const movie = FEATURED_MOVIES[state.featuredIndex] || MOVIES[0];
  el.heroCat.textContent = `VAULT SPOTLIGHT · ${movie.catalogNo}`;
  el.heroTitle.textContent = movie.title;
  el.heroSub.textContent = `${movie.year} · ${movie.director} · ${movie.edition}`;
  el.heroPrice.textContent = formatMoney(movie.price);
  el.heroNote.textContent = `"${movie.staffNote}"`;

  el.heroStage.innerHTML = buildDVDCaseHTML(movie, "hero");
  el.heroStage.querySelector(".dvd-case-unit").addEventListener("click", () => openMovieModal(movie.id));

  el.heroDots.innerHTML = FEATURED_MOVIES.map((m, idx) => `
    <button
      type="button"
      class="showcase-dot ${idx === state.featuredIndex ? "is-active" : ""}"
      aria-label="Spotlight ${m.title}"
      aria-selected="${idx === state.featuredIndex}"
      data-slide="${idx}"
    ></button>
  `).join("");
}

/* ==========================================================================
   Filtering, Sorting & Rendering the 20-Movie Collection
   ========================================================================== */
function getFilteredMovies() {
  const q = state.search.trim().toLowerCase();

  const filtered = MOVIES.filter((m) => {
    if (state.genre !== "all" && m.genreGroup !== state.genre) return false;
    if (state.decade !== "all" && m.decade !== state.decade) return false;

    if (state.edition === "collectors" && m.editionCategory !== "collectors") return false;
    if (state.edition === "multi-disc" && m.discs < 2) return false;
    if (state.edition === "directors-cut" && m.editionCategory !== "directors-cut") return false;

    if (q) {
      const haystack = [
        m.title,
        m.director,
        String(m.year),
        m.genre,
        m.edition,
        m.catalogNo,
        ...m.cast
      ].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case "year-asc":
      sorted.sort((a, b) => a.year - b.year);
      break;
    case "year-desc":
      sorted.sort((a, b) => b.year - a.year);
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      sorted.sort((a, b) => parseFloat(b.imdbScore) - parseFloat(a.imdbScore));
      break;
    default:
      // catalog order preserved
      break;
  }

  return sorted;
}

function renderCollection() {
  const list = getFilteredMovies();
  el.visibleCount.textContent = String(list.length);
  el.clearSearchBtn.hidden = state.search.trim().length === 0;

  if (list.length === 0) {
    el.movieGrid.innerHTML = "";
    el.movieGrid.classList.remove("is-spines");
    el.emptyState.hidden = false;
    return;
  }

  el.emptyState.hidden = true;

  if (state.view === "spines") {
    el.movieGrid.classList.add("is-spines");
    renderSpineRackView(list);
  } else {
    el.movieGrid.classList.remove("is-spines");
    renderCaseGridView(list);
  }
}

function renderCaseGridView(list) {
  el.movieGrid.innerHTML = list.map((movie) => {
    const isSaved = state.watchlist.includes(movie.id);
    const hasSale = movie.originalPrice !== null;

    return `
      <article class="movie-card" data-movie-id="${movie.id}">
        <div class="card-top-meta">
          <span class="card-cat-no">${movie.catalogNo} · ${movie.year}</span>
          <button
            type="button"
            class="card-watch-toggle ${isSaved ? "is-saved" : ""}"
            data-action="watchlist"
            data-id="${movie.id}"
            aria-label="${isSaved ? "Remove from watchlist" : "Save to watchlist"}"
            title="${isSaved ? "Saved in Watchlist" : "Save to Watchlist"}"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

        <button type="button" class="card-case-trigger" data-action="inspect" data-id="${movie.id}" aria-label="Inspect ${movie.title} DVD case">
          ${buildDVDCaseHTML(movie, "grid")}
        </button>

        <div class="card-info">
          <div class="card-badges">
            <span class="micro-badge is-teal">${movie.discs > 1 ? `${movie.discs}-Disc` : "1-Disc"}</span>
            <span class="micro-badge">★ ${movie.imdbScore}</span>
            <span class="micro-badge">${movie.rating}</span>
            ${hasSale ? `<span class="micro-badge is-sale">Vault Deal</span>` : ""}
          </div>

          <h3 class="card-title">
            <button type="button" class="card-title-btn" data-action="inspect" data-id="${movie.id}">${movie.title}</button>
          </h3>
          <p class="card-director">${movie.director} · ${movie.runtime}</p>

          <div class="card-footer-row">
            <div class="price-cluster">
              <span class="card-price">${formatMoney(movie.price)}</span>
              ${hasSale ? `<span class="card-old-price">${formatMoney(movie.originalPrice)}</span>` : ""}
            </div>
            <div class="card-actions">
              <button type="button" class="card-inspect-btn" data-action="inspect" data-id="${movie.id}" title="Flip &amp; Inspect Case">Specs</button>
              <button type="button" class="card-add-btn" data-action="add" data-id="${movie.id}">+ Bag</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderSpineRackView(list) {
  // Split into wooden shelves of up to 10 spines per row
  const shelves = [];
  for (let i = 0; i < list.length; i += 10) {
    shelves.push(list.slice(i, i + 10));
  }

  el.movieGrid.innerHTML = `
    <p class="spine-rack-hint">Hover a DVD spine to pull it off the walnut shelf · Click any spine to flip &amp; inspect</p>
    ${shelves.map((row) => `
      <div class="spine-shelf-row">
        ${row.map((movie) => `
          <button
            type="button"
            class="dvd-spine-item"
            data-action="inspect"
            data-id="${movie.id}"
            style="background: ${movie.spineColor}; color: ${movie.spineTextColor}; border-top: 4px solid ${movie.accentColor};"
            aria-label="Pull ${movie.title} (${movie.year}) DVD from shelf"
          >
            <span class="spine-price-tag">${formatMoney(movie.price)}</span>
            <span class="spine-dvd-mark">DVD</span>
            <span class="spine-vertical-title">${movie.shortTitle}</span>
            <span class="spine-bottom-meta">${movie.year}<br>${movie.catalogNo.replace("RX-", "#")}</span>
          </button>
        `).join("")}
      </div>
    `).join("")}
  `;
}

/* ==========================================================================
   DVD Case Inspector Modal (with 3D Front ↔ Back Cover Flip)
   ========================================================================== */
function openMovieModal(movieId) {
  const movie = getMovieById(movieId);
  if (!movie) return;

  state.modalMovieId = movie.id;
  state.modalQty = 1;
  state.modalFlipped = false;

  el.modalFlipCard.classList.remove("is-flipped");
  el.flipCaseLabel.textContent = "Flip to Back Cover & Specs";

  // Front Case
  el.modalFrontFace.innerHTML = buildDVDCaseHTML(movie, "modal");

  // Back Cover Authentic Jacket
  el.modalBackFace.innerHTML = `
    <div class="dvd-back-jacket">
      <div class="dvd-back-inner">
        <div class="back-top-tag">
          <span>${movie.catalogNo} · ${movie.sku}</span>
          <span>${movie.region}</span>
        </div>
        <p class="back-synopsis">${movie.synopsis}</p>
        <div class="back-features-box">
          <strong>SPECIAL COLLECTOR'S FEATURES</strong>
          <ul>
            ${movie.bonusFeatures.slice(0, 2).map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <div class="back-tech-table">
          <div class="back-tech-cell"><span>VIDEO</span>${movie.aspectRatio.split(" ")[0]} WIDESCREEN</div>
          <div class="back-tech-cell"><span>AUDIO</span>${movie.audio.split("/")[0].trim()}</div>
          <div class="back-tech-cell"><span>RUNTIME</span>${movie.runtime} · COLOR</div>
          <div class="back-tech-cell"><span>DISCS</span>${movie.discs} DVD-${movie.discs > 1 ? "9 SET" : "9"}</div>
        </div>
        <div class="back-bottom-row">
          <div class="mpaa-box">
            <strong>${movie.rating}</strong>
            <span>MPAA</span>
          </div>
          ${renderBarcodeSVG(movie.barcode)}
        </div>
      </div>
    </div>
  `;

  // Details Column
  el.modalBadges.innerHTML = `
    <span class="micro-badge is-teal">${movie.catalogNo}</span>
    <span class="micro-badge">${movie.edition}</span>
    <span class="micro-badge">IMDb ★ ${movie.imdbScore}</span>
    <span class="micro-badge">${movie.rating}</span>
  `;

  el.modalTitle.textContent = `${movie.title} (${movie.year})`;
  el.modalByline.textContent = `Directed by ${movie.director} · Starring ${movie.cast.join(", ")}`;
  el.modalPrice.textContent = formatMoney(movie.price);

  if (movie.originalPrice) {
    el.modalOriginalPrice.textContent = formatMoney(movie.originalPrice);
    el.modalOriginalPrice.hidden = false;
  } else {
    el.modalOriginalPrice.hidden = true;
  }

  el.modalStock.textContent = `IN VAULT · ${movie.stock} LEFT`;
  el.modalSynopsis.textContent = movie.synopsis;
  el.modalStaffNote.textContent = movie.staffNote;

  el.modalSpecsGrid.innerHTML = `
    <div class="spec-chip"><span class="spec-chip-label">Aspect Ratio</span><span class="spec-chip-value">${movie.aspectRatio}</span></div>
    <div class="spec-chip"><span class="spec-chip-label">Audio Track</span><span class="spec-chip-value">${movie.audio}</span></div>
    <div class="spec-chip"><span class="spec-chip-label">Region &amp; Format</span><span class="spec-chip-value">${movie.region} · ${movie.discs} Disc${movie.discs > 1 ? "s" : ""}</span></div>
    <div class="spec-chip"><span class="spec-chip-label">Vault Condition</span><span class="spec-chip-value">${movie.condition}</span></div>
  `;

  el.modalBonusesList.innerHTML = movie.bonusFeatures.map((item) => `<li>${item}</li>`).join("");

  el.modalQtyVal.textContent = "1";
  syncModalWatchlistButton();

  el.movieModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeMovieModal() {
  el.movieModal.hidden = true;
  document.body.style.overflow = "";
}

function syncModalWatchlistButton() {
  if (!state.modalMovieId) return;
  const saved = state.watchlist.includes(state.modalMovieId);
  el.modalWatchlistBtn.classList.toggle("is-saved", saved);
  el.modalWatchLabel.textContent = saved ? "Saved" : "Save";
}

/* ==========================================================================
   Cart / Retro Thermal Receipt & Checkout Logic
   ========================================================================== */
function getCartTotals() {
  let itemCount = 0;
  let subtotal = 0;

  for (const entry of state.cart) {
    const movie = getMovieById(entry.id);
    if (!movie) continue;
    itemCount += entry.qty;
    subtotal += movie.price * entry.qty;
  }

  const bundleDiscount = itemCount >= 3 ? subtotal * 0.15 : 0;
  const afterBundle = subtotal - bundleDiscount;
  const promoObj = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  const promoDiscount = promoObj ? afterBundle * promoObj.rate : 0;
  const discountedSubtotal = Math.max(0, afterBundle - promoDiscount);
  const shipping = itemCount === 0 ? 0 : discountedSubtotal >= 50 ? 0 : 4.99;
  const total = discountedSubtotal + shipping;

  return { itemCount, subtotal, bundleDiscount, promoDiscount, promoObj, shipping, total };
}

function addToCart(movieId, qty = 1) {
  const movie = getMovieById(movieId);
  if (!movie) return;

  const existing = state.cart.find((item) => item.id === movieId);
  if (existing) {
    existing.qty = Math.min(movie.stock, existing.qty + qty);
  } else {
    state.cart.push({ id: movieId, qty: Math.min(movie.stock, qty) });
  }

  saveJSON(STORAGE_CART, state.cart);
  renderCartState();
  showToast(`Added "${movie.title}" (${movie.year}) to your bag`);
}

function updateCartQty(movieId, delta) {
  const entry = state.cart.find((item) => item.id === movieId);
  const movie = getMovieById(movieId);
  if (!entry || !movie) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    state.cart = state.cart.filter((item) => item.id !== movieId);
  } else if (entry.qty > movie.stock) {
    entry.qty = movie.stock;
  }

  saveJSON(STORAGE_CART, state.cart);
  renderCartState();
}

function removeFromCart(movieId) {
  state.cart = state.cart.filter((item) => item.id !== movieId);
  saveJSON(STORAGE_CART, state.cart);
  renderCartState();
}

function renderCartState() {
  const totals = getCartTotals();

  // Header Badge
  el.cartCount.textContent = String(totals.itemCount);

  // Ticket-Stub Bundle Banner Meter
  const pct = Math.min(100, Math.round((totals.itemCount / 3) * 100));
  el.bannerBundleFill.style.width = `${pct}%`;
  if (totals.itemCount >= 3) {
    el.bannerBundleStatus.textContent = `★ 15% CRATE-DIGGER DISCOUNT UNLOCKED (${totals.itemCount} DVDs)`;
  } else {
    el.bannerBundleStatus.textContent = `${totals.itemCount} / 3 DVDs in bag (${3 - totals.itemCount} more for 15% off)`;
  }

  // Receipt Perks Banner
  if (totals.itemCount >= 3) {
    el.receiptBundleMsg.textContent = "✓ 3+ DVD BUNDLE UNLOCKED — 15% OFF APPLIED!";
    el.receiptBundleMsg.classList.add("is-unlocked");
  } else {
    const need = 3 - totals.itemCount;
    el.receiptBundleMsg.textContent = `Add ${need} more DVD${need > 1 ? "s" : ""} for automatic 15% Crate Discount`;
    el.receiptBundleMsg.classList.remove("is-unlocked");
  }

  if (totals.itemCount > 0 && totals.shipping === 0) {
    el.receiptShipMsg.textContent = "✓ FREE INSURED MEDIA MAIL UNLOCKED!";
    el.receiptShipMsg.classList.add("is-unlocked");
  } else {
    const remain = Math.max(0, 50 - (totals.subtotal - totals.bundleDiscount - totals.promoDiscount));
    el.receiptShipMsg.textContent = `Add ${formatMoney(remain)} more for Free Insured Shipping`;
    el.receiptShipMsg.classList.remove("is-unlocked");
  }

  // Receipt Item List
  if (totals.itemCount === 0) {
    el.cartItemsList.innerHTML = "";
    el.cartEmptyState.hidden = false;
    el.cartTotalsArea.hidden = true;
  } else {
    el.cartEmptyState.hidden = true;
    el.cartTotalsArea.hidden = false;

    el.cartItemsList.innerHTML = state.cart.map((entry) => {
      const m = getMovieById(entry.id);
      if (!m) return "";
      return `
        <div class="receipt-item">
          <div class="receipt-thumb">${renderPosterSVG(m, `rc-${entry.id}`)}</div>
          <div>
            <div class="receipt-item-title">${m.title} (${m.year})</div>
            <div class="receipt-item-sku">${m.sku} · ${m.discs}D</div>
            <div class="receipt-qty-bar">
              <button type="button" class="r-qty-btn" data-cart-op="dec" data-id="${m.id}" aria-label="Decrease quantity">−</button>
              <span>${entry.qty}</span>
              <button type="button" class="r-qty-btn" data-cart-op="inc" data-id="${m.id}" aria-label="Increase quantity">+</button>
              <button type="button" class="r-remove-btn" data-cart-op="rem" data-id="${m.id}">REMOVE</button>
            </div>
          </div>
          <div class="receipt-item-price">${formatMoney(m.price * entry.qty)}</div>
        </div>
      `;
    }).join("");
  }

  // Totals Summary
  el.sumSubtotal.textContent = formatMoney(totals.subtotal);

  if (totals.bundleDiscount > 0) {
    el.sumBundleRow.hidden = false;
    el.sumBundle.textContent = `-${formatMoney(totals.bundleDiscount)}`;
  } else {
    el.sumBundleRow.hidden = true;
  }

  if (totals.promoDiscount > 0 && totals.promoObj) {
    el.sumPromoRow.hidden = false;
    el.sumPromoLabel.textContent = totals.promoObj.label;
    el.sumPromo.textContent = `-${formatMoney(totals.promoDiscount)}`;
  } else {
    el.sumPromoRow.hidden = true;
  }

  el.sumShipping.textContent = totals.shipping === 0 && totals.itemCount > 0 ? "FREE" : formatMoney(totals.shipping);
  el.sumTotal.textContent = formatMoney(totals.total);
  el.checkoutTotalDisplay.textContent = formatMoney(totals.total);
}

function openCartDrawer() {
  showCartStep("bag");
  renderCartState();
  el.cartBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  el.cartBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function showCartStep(step) {
  el.receiptPerks.hidden = step === "success";
  el.cartItemsView.hidden = step !== "bag";
  el.checkoutFormView.hidden = step !== "checkout";
  el.checkoutSuccessView.hidden = step !== "success";
}

/* ==========================================================================
   Watchlist Logic
   ========================================================================== */
function toggleWatchlist(movieId) {
  const movie = getMovieById(movieId);
  if (!movie) return;

  const exists = state.watchlist.includes(movieId);
  if (exists) {
    state.watchlist = state.watchlist.filter((id) => id !== movieId);
    showToast(`Removed "${movie.title}" from Watchlist`);
  } else {
    state.watchlist.push(movieId);
    showToast(`Saved "${movie.title}" to your Watchlist Crate`);
  }

  saveJSON(STORAGE_WATCHLIST, state.watchlist);
  renderWatchlist();
  renderCollection();
  syncModalWatchlistButton();
}

function renderWatchlist() {
  el.watchlistCount.textContent = String(state.watchlist.length);

  if (state.watchlist.length === 0) {
    el.watchlistItems.innerHTML = `
      <div class="empty-state" style="padding: 2.2rem 1rem;">
        <h3>Your Watchlist Crate is empty</h3>
        <p>Bookmark any DVD from the 20-film vault to keep track of classics you want to own next.</p>
      </div>
    `;
    return;
  }

  el.watchlistItems.innerHTML = state.watchlist.map((id) => {
    const m = getMovieById(id);
    if (!m) return "";
    return `
      <div class="watchlist-item">
        <div class="watchlist-thumb">${renderPosterSVG(m, `wl-${id}`)}</div>
        <div>
          <h4>${m.title} (${m.year})</h4>
          <p>${m.edition} · ${formatMoney(m.price)}</p>
          <div class="watchlist-item-actions">
            <button type="button" class="card-add-btn" data-wl-op="move" data-id="${m.id}">Move to Bag</button>
            <button type="button" class="card-inspect-btn" data-wl-op="inspect" data-id="${m.id}">Inspect</button>
            <button type="button" class="card-inspect-btn" data-wl-op="remove" data-id="${m.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function openWatchlistDrawer() {
  renderWatchlist();
  el.watchlistBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeWatchlistDrawer() {
  el.watchlistBackdrop.hidden = true;
  document.body.style.overflow = "";
}

/* ==========================================================================
   Interactive CRT Monitor & Retro DVD Player Deck
   ========================================================================== */
function formatTimecode(totalSeconds) {
  const h = String(Math.floor(totalSeconds / 3600) % 10).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function renderDeckState() {
  const movie = MOVIES[state.deckIndex] || MOVIES[0];
  const discNum = String(state.deckIndex + 1).padStart(2, "0");
  const tc = formatTimecode(state.deckSeconds);

  el.crtOsdState.textContent = state.deckPlaying ? "▶ PLAY" : "⏸ PAUSE";
  el.crtMovieName.textContent = `${movie.shortTitle} (${movie.year})`;
  el.crtMovieSpecs.textContent = `CH ${discNum} · ${movie.aspectRatio.split(" ")[0]} · ${movie.region.toUpperCase()}`;
  el.crtTimecode.textContent = tc;
  el.deckVfdReadout.textContent = `DISC ${discNum} · ${tc}`;
  el.deckPlayBtn.classList.toggle("is-lit", state.deckPlaying);
  el.deckPlayBtn.textContent = state.deckPlaying ? "⏸ PAUSE" : "▶ PLAY";
}

function startDeckClock() {
  setInterval(() => {
    if (!state.deckPlaying) return;
    state.deckSeconds += 1;
    const discNum = String(state.deckIndex + 1).padStart(2, "0");
    const tc = formatTimecode(state.deckSeconds);
    el.crtTimecode.textContent = tc;
    el.deckVfdReadout.textContent = `DISC ${discNum} · ${tc}`;
  }, 1000);
}

/* ==========================================================================
   Staff Spin Randomizer Modal
   ========================================================================== */
let spinTimer = null;

function openRouletteModal() {
  el.rouletteModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeRouletteModal() {
  if (spinTimer) clearInterval(spinTimer);
  el.rouletteModal.hidden = true;
  document.body.style.overflow = "";
}

function runRouletteSpin() {
  if (spinTimer) clearInterval(spinTimer);
  el.rouletteSpinTrigger.disabled = true;
  el.rouletteInspectTrigger.hidden = true;

  let ticks = 0;
  const maxTicks = 18;
  spinTimer = setInterval(() => {
    const pick = MOVIES[Math.floor(Math.random() * MOVIES.length)];
    el.rouletteTitle.textContent = `${pick.title} (${pick.year})`;
    el.rouletteSub.textContent = `${pick.director} · ${pick.genre} · ${formatMoney(pick.price)}`;
    ticks += 1;

    if (ticks >= maxTicks) {
      clearInterval(spinTimer);
      spinTimer = null;
      state.rouletteMovieId = pick.id;
      el.rouletteSub.textContent = `CLERK PICK: ${pick.edition} · ${formatMoney(pick.price)}`;
      el.rouletteSpinTrigger.disabled = false;
      el.rouletteSpinTrigger.textContent = "Spin Again";
      el.rouletteInspectTrigger.hidden = false;
    }
  }, 75);
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${message}</span>`;
  el.toastRegion.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function bindEvents() {
  // Hero Spotlight Carousel
  el.heroPrevBtn.addEventListener("click", () => {
    state.featuredIndex = (state.featuredIndex - 1 + FEATURED_MOVIES.length) % FEATURED_MOVIES.length;
    renderHeroShowcase();
  });

  el.heroNextBtn.addEventListener("click", () => {
    state.featuredIndex = (state.featuredIndex + 1) % FEATURED_MOVIES.length;
    renderHeroShowcase();
  });

  el.heroDots.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (!dot) return;
    state.featuredIndex = Number(dot.dataset.slide);
    renderHeroShowcase();
  });

  el.heroAddBtn.addEventListener("click", () => {
    const m = FEATURED_MOVIES[state.featuredIndex];
    if (m) addToCart(m.id, 1);
  });

  el.heroInspectBtn.addEventListener("click", () => {
    const m = FEATURED_MOVIES[state.featuredIndex];
    if (m) openMovieModal(m.id);
  });

  // Ticket Banner Copy Promo
  el.bannerCopyCode.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("RETRO10").catch(() => {});
    }
    state.promoCode = "RETRO10";
    el.promoInput.value = "RETRO10";
    el.promoFeedback.textContent = "Code RETRO10 applied (10% off)!";
    el.promoFeedback.classList.remove("is-error");
    renderCartState();
    showToast("Promo code RETRO10 copied & pre-applied to your bag!");
  });

  // Search, Filters & Sort
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCollection();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    renderCollection();
    el.searchInput.focus();
  });

  el.decadeFilter.addEventListener("change", (e) => {
    state.decade = e.target.value;
    renderCollection();
  });

  el.editionFilter.addEventListener("change", (e) => {
    state.edition = e.target.value;
    renderCollection();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCollection();
  });

  // Genre Pills
  el.genrePills.addEventListener("click", (e) => {
    const pill = e.target.closest(".genre-pill");
    if (!pill) return;
    setGenreFilter(pill.dataset.genre);
  });

  // Footer Aisle Quick Links
  document.querySelectorAll("[data-footer-genre]").forEach((link) => {
    link.addEventListener("click", () => {
      setGenreFilter(link.dataset.footerGenre);
    });
  });

  // View Toggle (Cases Grid vs Spine Rack)
  [el.viewGridBtn, el.viewSpinesBtn].forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      el.viewGridBtn.classList.toggle("is-active", state.view === "grid");
      el.viewGridBtn.setAttribute("aria-pressed", String(state.view === "grid"));
      el.viewSpinesBtn.classList.toggle("is-active", state.view === "spines");
      el.viewSpinesBtn.setAttribute("aria-pressed", String(state.view === "spines"));
      renderCollection();
    });
  });

  // Reset Filters
  el.resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.genre = "all";
    state.decade = "all";
    state.edition = "all";
    state.sort = "catalog";
    el.searchInput.value = "";
    el.decadeFilter.value = "all";
    el.editionFilter.value = "all";
    el.sortSelect.value = "catalog";
    setGenreFilter("all");
  });

  // Movie Grid Delegated Clicks (Inspect / Add to Bag / Watchlist)
  el.movieGrid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === "inspect") openMovieModal(id);
    if (action === "add") addToCart(id, 1);
    if (action === "watchlist") toggleWatchlist(id);
  });

  // Modal Controls
  el.closeModalBtn.addEventListener("click", closeMovieModal);
  el.movieModal.addEventListener("click", (e) => {
    if (e.target === el.movieModal) closeMovieModal();
  });

  el.flipCaseBtn.addEventListener("click", () => {
    state.modalFlipped = !state.modalFlipped;
    el.modalFlipCard.classList.toggle("is-flipped", state.modalFlipped);
    el.flipCaseLabel.textContent = state.modalFlipped
      ? "Flip to Front Cover Art"
      : "Flip to Back Cover & Specs";
  });

  el.modalQtyMinus.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      el.modalQtyVal.textContent = String(state.modalQty);
    }
  });

  el.modalQtyPlus.addEventListener("click", () => {
    const m = getMovieById(state.modalMovieId);
    if (m && state.modalQty < m.stock) {
      state.modalQty += 1;
      el.modalQtyVal.textContent = String(state.modalQty);
    }
  });

  el.modalAddToCart.addEventListener("click", () => {
    if (state.modalMovieId) {
      addToCart(state.modalMovieId, state.modalQty);
    }
  });

  el.modalWatchlistBtn.addEventListener("click", () => {
    if (state.modalMovieId) toggleWatchlist(state.modalMovieId);
  });

  // Cart / Receipt Drawer Controls
  el.openCartBtn.addEventListener("click", openCartDrawer);
  el.closeCartBtn.addEventListener("click", closeCartDrawer);
  el.cartBrowseBtn.addEventListener("click", closeCartDrawer);
  el.cartBackdrop.addEventListener("click", (e) => {
    if (e.target === el.cartBackdrop) closeCartDrawer();
  });

  el.cartItemsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-op]");
    if (!btn) return;
    const { cartOp, id } = btn.dataset;
    if (cartOp === "inc") updateCartQty(id, 1);
    if (cartOp === "dec") updateCartQty(id, -1);
    if (cartOp === "rem") removeFromCart(id);
  });

  el.promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = el.promoInput.value.trim().toUpperCase();
    if (!code) {
      state.promoCode = null;
      el.promoFeedback.textContent = "";
      renderCartState();
      return;
    }
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      el.promoFeedback.textContent = `Applied ${PROMO_CODES[code].label}!`;
      el.promoFeedback.classList.remove("is-error");
      renderCartState();
    } else {
      el.promoFeedback.textContent = `Code "${code}" not recognized. Try RETRO10.`;
      el.promoFeedback.classList.add("is-error");
    }
  });

  el.proceedCheckoutBtn.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    showCartStep("checkout");
  });

  el.backToBagBtn.addEventListener("click", () => showCartStep("bag"));

  el.checkoutFormView.addEventListener("submit", (e) => {
    e.preventDefault();
    const totals = getCartTotals();
    const name = document.getElementById("co-name").value.trim() || "Valued Collector";
    const city = document.getElementById("co-city").value.trim() || "Your City";
    const orderNo = `RX-${Math.floor(10000 + Math.random() * 89999)}`;

    el.confirmOrderNo.textContent = `ORDER #${orderNo}`;
    el.confirmNote.textContent = `Reserved for ${name} · Ships via Insured Media Mail to ${city} within 24 hours.`;
    el.confirmItemsSummary.innerHTML = state.cart.map((entry) => {
      const m = getMovieById(entry.id);
      if (!m) return "";
      return `
        <div class="confirm-item-line">
          <span>${entry.qty}x ${m.title}</span>
          <span>${formatMoney(m.price * entry.qty)}</span>
        </div>
      `;
    }).join("");
    el.confirmTotalPaid.textContent = formatMoney(totals.total);

    // Clear cart after checkout
    state.cart = [];
    state.promoCode = null;
    el.promoInput.value = "";
    el.promoFeedback.textContent = "";
    saveJSON(STORAGE_CART, state.cart);
    renderCartState();

    showCartStep("success");
    showToast(`Order #${orderNo} confirmed! Thank you for collecting physical media.`);
  });

  el.confirmDoneBtn.addEventListener("click", () => {
    closeCartDrawer();
    showCartStep("bag");
  });

  // Watchlist Drawer Controls
  el.openWatchlistBtn.addEventListener("click", openWatchlistDrawer);
  el.closeWatchlistBtn.addEventListener("click", closeWatchlistDrawer);
  el.watchlistBackdrop.addEventListener("click", (e) => {
    if (e.target === el.watchlistBackdrop) closeWatchlistDrawer();
  });

  el.watchlistItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-wl-op]");
    if (!btn) return;
    const { wlOp, id } = btn.dataset;
    if (wlOp === "move") {
      addToCart(id, 1);
      toggleWatchlist(id);
    } else if (wlOp === "inspect") {
      closeWatchlistDrawer();
      openMovieModal(id);
    } else if (wlOp === "remove") {
      toggleWatchlist(id);
    }
  });

  // Interactive CRT DVD Deck
  el.deckPrevBtn.addEventListener("click", () => {
    state.deckIndex = (state.deckIndex - 1 + MOVIES.length) % MOVIES.length;
    state.deckSeconds = 320 + state.deckIndex * 187;
    renderDeckState();
  });

  el.deckNextBtn.addEventListener("click", () => {
    state.deckIndex = (state.deckIndex + 1) % MOVIES.length;
    state.deckSeconds = 320 + state.deckIndex * 187;
    renderDeckState();
  });

  el.deckPlayBtn.addEventListener("click", () => {
    state.deckPlaying = !state.deckPlaying;
    renderDeckState();
  });

  el.deckInspectBtn.addEventListener("click", () => {
    const m = MOVIES[state.deckIndex];
    if (m) openMovieModal(m.id);
  });

  // Staff Spin Randomizer
  [el.openRouletteBtn, el.heroSpinBtn].forEach((btn) => {
    btn.addEventListener("click", () => {
      openRouletteModal();
      runRouletteSpin();
    });
  });

  el.closeRouletteBtn.addEventListener("click", closeRouletteModal);
  el.rouletteModal.addEventListener("click", (e) => {
    if (e.target === el.rouletteModal) closeRouletteModal();
  });
  el.rouletteSpinTrigger.addEventListener("click", runRouletteSpin);
  el.rouletteInspectTrigger.addEventListener("click", () => {
    if (state.rouletteMovieId) {
      const targetId = state.rouletteMovieId;
      closeRouletteModal();
      openMovieModal(targetId);
    }
  });

  // Global Escape Key Handler
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el.movieModal.hidden) closeMovieModal();
    if (!el.rouletteModal.hidden) closeRouletteModal();
    if (!el.cartBackdrop.hidden) closeCartDrawer();
    if (!el.watchlistBackdrop.hidden) closeWatchlistDrawer();
  });
}

function setGenreFilter(genre) {
  state.genre = genre;
  el.genrePills.querySelectorAll(".genre-pill").forEach((p) => {
    const active = p.dataset.genre === genre;
    p.classList.toggle("is-active", active);
    p.setAttribute("aria-selected", String(active));
  });
  renderCollection();
}

/* ==========================================================================
   Boot Application
   ========================================================================== */
function init() {
  renderHeroShowcase();
  renderCollection();
  renderCartState();
  renderWatchlist();
  renderDeckState();
  startDeckClock();
  bindEvents();
}

init();
