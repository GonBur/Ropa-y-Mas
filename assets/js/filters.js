/* ==========================================================================
   ROPA Y MÁS — Motor de Filtros, Búsqueda y Ordenamiento del Catálogo
   ========================================================================== */

function renderProductCard(product) {
  const discount = getDiscountPercentage(product.price, product.oldPrice);
  const favActive = isFavorite(product.id);
  const colorDots = product.colors.map(c => {
    const hex = COLOR_MAP[c] || "#cccccc";
    return `<span class="color-dot" style="background-color:${hex};" title="${escapeHTML(c)}"></span>`;
  }).join("");

  return `
    <article class="product-card reveal visible" data-product-id="${escapeHTML(product.id)}">
      <div class="product-card__media">
        <div class="product-badges">
          ${product.isNew ? '<span class="badge-pill badge-new">Nuevo</span>' : ''}
          ${discount > 0 ? `<span class="badge-pill badge-sale">-${discount}%</span>` : ''}
          ${product.isBestseller ? '<span class="badge-pill badge-bestseller">Más vendido</span>' : ''}
        </div>
        <button type="button"
                class="fav-toggle-btn ${favActive ? 'active' : ''}"
                data-fav-id="${escapeHTML(product.id)}"
                onclick="toggleFavorite('${escapeHTML(product.id)}')"
                aria-label="Guardar ${escapeHTML(product.name)} en favoritos"
                aria-pressed="${favActive ? 'true' : 'false'}">
          <i class="${favActive ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i>
        </button>
        <a href="producto.html?id=${encodeURIComponent(product.id)}">
          <img src="${escapeHTML(product.images[0])}"
               alt="${escapeHTML(product.name)} - ${escapeHTML(product.category)} Ropa y Más"
               loading="lazy">
        </a>
      </div>
      <div class="product-card__body">
        <span class="product-card__meta">${product.department === 'mujer' ? 'Mujer' : 'Hombre'} · ${escapeHTML(product.category)}</span>
        <h3 class="product-card__title">
          <a href="producto.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
        </h3>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
        <div class="product-variants-preview">
          <span>Tallas: ${escapeHTML(product.sizes.join(", "))}</span>
          <span class="color-dots" aria-label="Colores disponibles">${colorDots}</span>
        </div>
        <div class="product-card__actions">
          <a href="producto.html?id=${encodeURIComponent(product.id)}" class="btn btn-outline btn-sm">Ver producto</a>
          <button type="button"
                  class="btn btn-primary btn-sm"
                  onclick="quickBuyWhatsApp('${escapeHTML(product.id)}')">
            Comprar
          </button>
        </div>
      </div>
    </article>
  `;
}

function quickBuyWhatsApp(productId) {
  const product = getProductById(productId);
  if (!product) return;
  if (product.sizes.length === 1 && product.colors.length === 1) {
    sendSingleProductWhatsApp({
      product,
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1
    });
  } else {
    window.location.href = `producto.html?id=${encodeURIComponent(product.id)}&select=1`;
  }
}

function initCatalogPage({ lockedDepartment = null, defaultOnlyNew = false, defaultOnlyOffers = false } = {}) {
  const gridEl = document.getElementById("catalogProductsGrid");
  if (!gridEl) return;

  const urlParams = new URLSearchParams(window.location.search);
  const state = {
    search: urlParams.get("q") || "",
    department: lockedDepartment || urlParams.get("dept") || "all",
    category: urlParams.get("cat") || "all",
    maxPrice: parseFloat(urlParams.get("maxPrice")) || 300,
    size: "all",
    color: "all",
    onlyStock: false,
    onlyNew: defaultOnlyNew || urlParams.get("new") === "1",
    onlyOffers: defaultOnlyOffers || urlParams.get("offer") === "1",
    sort: "featured"
  };

  const searchInput = document.getElementById("filterSearch");
  const deptSelect = document.getElementById("filterDepartment");
  const catSelect = document.getElementById("filterCategory");
  const priceRange = document.getElementById("filterMaxPrice");
  const priceLabel = document.getElementById("filterPriceLabel");
  const colorSelect = document.getElementById("filterColor");
  const stockCheck = document.getElementById("filterInStock");
  const newCheck = document.getElementById("filterOnlyNew");
  const offerCheck = document.getElementById("filterOnlyOffers");
  const sortSelect = document.getElementById("catalogSort");
  const countEl = document.getElementById("catalogResultsCount");
  const resetBtn = document.getElementById("resetFiltersBtn");

  function populateCategoryOptions() {
    if (!catSelect) return;
    let cats = [];
    if (state.department === "mujer") {
      cats = CATEGORIES_MUJER;
    } else if (state.department === "hombre") {
      cats = CATEGORIES_HOMBRE;
    } else {
      cats = Array.from(new Set([...CATEGORIES_MUJER, ...CATEGORIES_HOMBRE]));
    }
    const currentCat = state.category;
    catSelect.innerHTML = `<option value="all">Todas las categorías</option>` +
      cats.map(c => `<option value="${escapeHTML(c)}" ${c === currentCat ? 'selected' : ''}>${escapeHTML(c)}</option>`).join("");
  }

  if (searchInput) searchInput.value = state.search;
  if (deptSelect) {
    deptSelect.value = state.department;
    if (lockedDepartment) deptSelect.disabled = true;
  }
  populateCategoryOptions();
  if (priceRange) priceRange.value = state.maxPrice;
  if (priceLabel) priceLabel.textContent = formatPrice(state.maxPrice);
  if (newCheck) newCheck.checked = state.onlyNew;
  if (offerCheck) offerCheck.checked = state.onlyOffers;

  function applyFilters() {
    let filtered = PRODUCTS.filter(p => {
      if (state.department !== "all" && p.department !== state.department) return false;
      if (state.category !== "all" && p.category.toLowerCase() !== state.category.toLowerCase()) return false;
      if (p.price > state.maxPrice) return false;
      if (state.size !== "all" && !p.sizes.includes(state.size)) return false;
      if (state.color !== "all" && !p.colors.includes(state.color)) return false;
      if (state.onlyStock && !p.inStock) return false;
      if (state.onlyNew && !p.isNew) return false;
      if (state.onlyOffers && !p.isOffer) return false;
      if (state.search.trim() !== "") {
        const q = state.search.trim().toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        const matchDept = p.department.toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchDept) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sort === "newest") {
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (state.sort === "bestseller") {
      filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'producto encontrado' : 'productos encontrados'}`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding: 3.5rem 1.5rem; background:var(--color-white); border:1px solid var(--color-border); border-radius:var(--radius-md);">
          <h3 style="font-family:var(--font-serif); font-size:1.6rem; margin-bottom:0.5rem;">No encontramos prendas con esos filtros</h3>
          <p style="color:var(--color-text-muted); margin-bottom:1.25rem;">Prueba ampliando el rango de precio o restableciendo los filtros activos.</p>
          <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('resetFiltersBtn')?.click()">Limpiar filtros</button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered.map(renderProductCard).join("");
  }

  searchInput?.addEventListener("input", e => { state.search = e.target.value; applyFilters(); });
  deptSelect?.addEventListener("change", e => {
    state.department = e.target.value;
    state.category = "all";
    populateCategoryOptions();
    applyFilters();
  });
  catSelect?.addEventListener("change", e => { state.category = e.target.value; applyFilters(); });
  priceRange?.addEventListener("input", e => {
    state.maxPrice = parseFloat(e.target.value);
    if (priceLabel) priceLabel.textContent = formatPrice(state.maxPrice);
    applyFilters();
  });
  colorSelect?.addEventListener("change", e => { state.color = e.target.value; applyFilters(); });
  stockCheck?.addEventListener("change", e => { state.onlyStock = e.target.checked; applyFilters(); });
  newCheck?.addEventListener("change", e => { state.onlyNew = e.target.checked; applyFilters(); });
  offerCheck?.addEventListener("change", e => { state.onlyOffers = e.target.checked; applyFilters(); });
  sortSelect?.addEventListener("change", e => { state.sort = e.target.value; applyFilters(); });

  document.querySelectorAll("[data-filter-size]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter-size]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.size = btn.getAttribute("data-filter-size");
      applyFilters();
    });
  });

  resetBtn?.addEventListener("click", () => {
    state.search = "";
    if (!lockedDepartment) state.department = "all";
    state.category = "all";
    state.maxPrice = 300;
    state.size = "all";
    state.color = "all";
    state.onlyStock = false;
    state.onlyNew = defaultOnlyNew;
    state.onlyOffers = defaultOnlyOffers;
    state.sort = "featured";

    if (searchInput) searchInput.value = "";
    if (deptSelect && !lockedDepartment) deptSelect.value = "all";
    populateCategoryOptions();
    if (priceRange) priceRange.value = 300;
    if (priceLabel) priceLabel.textContent = formatPrice(300);
    if (colorSelect) colorSelect.value = "all";
    if (stockCheck) stockCheck.checked = false;
    if (newCheck) newCheck.checked = defaultOnlyNew;
    if (offerCheck) offerCheck.checked = defaultOnlyOffers;
    if (sortSelect) sortSelect.value = "featured";
    document.querySelectorAll("[data-filter-size]").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-filter-size") === "all");
    });
    applyFilters();
  });

  applyFilters();
}
