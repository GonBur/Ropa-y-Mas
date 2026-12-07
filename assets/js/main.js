/* ==========================================================================
   ROPA Y MÁS — Controlador Principal UI, Navegación, PDP y Microinteracciones
   ========================================================================== */

function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 320);
  }, 3200);
}

function injectSharedChrome(activePage = "") {
  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="top-bar" role="region" aria-label="Mensajes promocionales">
        <p class="top-bar-message" id="topBarMessage">
          <span>✦</span> Descubre las últimas tendencias en moda femenina y masculina <span>✦</span>
        </p>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <div style="display:flex; align-items:center; gap:0.65rem;">
            <button type="button" class="icon-btn mobile-menu-btn" id="openMobileMenuBtn" aria-label="Abrir menú principal" aria-expanded="false">
              <i class="fa-solid fa-bars" style="font-size:1.2rem;"></i>
            </button>
            <a href="index.html" class="brand-logo" aria-label="ROPA Y MÁS - Inicio">
              <span class="brand-logo__main">ROPA <span class="brand-logo__amp">&amp;</span> MÁS</span>
              <span class="brand-logo__sub">ATELIER &amp; MODA PERÚ</span>
            </a>
          </div>

          <nav class="main-nav" aria-label="Navegación principal">
            <a href="index.html" class="${activePage === 'inicio' ? 'active' : ''}">Inicio</a>
            <a href="mujer.html" class="${activePage === 'mujer' ? 'active' : ''}">Mujer</a>
            <a href="hombre.html" class="${activePage === 'hombre' ? 'active' : ''}">Hombre</a>
            <a href="nuevas-colecciones.html" class="${activePage === 'nuevas' ? 'active' : ''}">Nuevas colecciones</a>
            <a href="ofertas.html" class="nav-badge-sale ${activePage === 'ofertas' ? 'active' : ''}">Ofertas</a>
            <a href="nosotros.html" class="${activePage === 'nosotros' ? 'active' : ''}">Nosotros</a>
            <a href="contacto.html" class="${activePage === 'contacto' ? 'active' : ''}">Contacto</a>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="toggleSearchBtn" aria-label="Buscar prendas">
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <button type="button" class="icon-btn" id="openFavoritesBtn" aria-label="Ver favoritos">
              <i class="fa-regular fa-heart"></i>
              <span class="badge-count js-fav-count">0</span>
            </button>
            <button type="button" class="icon-btn" id="openCartBtn" aria-label="Abrir carrito de compras">
              <i class="fa-solid fa-bag-shopping"></i>
              <span class="badge-count js-cart-count">0</span>
            </button>
            <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="icon-btn wa-header" aria-label="Contactar por WhatsApp">
              <i class="fa-brands fa-whatsapp" style="font-size:1.25rem;"></i>
            </a>
          </div>
        </div>
      </header>

      <!-- Buscador desplegable -->
      <div class="search-bar-overlay" id="searchBarOverlay" aria-hidden="true">
        <div class="container">
          <form class="search-form-wrap" id="headerSearchForm" action="productos.html" method="get">
            <label for="headerSearchInput" class="sr-only">Buscar por nombre o categoría</label>
            <input type="search" id="headerSearchInput" name="q" class="search-input" placeholder="Buscar blusas, camisas, vestidos, pantalones, accesorios..." autocomplete="off">
            <button type="submit" class="btn btn-primary btn-sm">Buscar</button>
            <button type="button" class="icon-btn" id="closeSearchBtn" aria-label="Cerrar buscador">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </form>
          <div class="search-instant-results" id="searchInstantResults"></div>
        </div>
      </div>

      <!-- Drawer Menú Móvil -->
      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="drawer-backdrop" id="closeMobileBackdrop"></div>
        <div class="drawer-panel">
          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:1rem; border-bottom:1px solid var(--color-border);">
              <span class="brand-logo">
                <span class="brand-logo__main">ROPA <span class="brand-logo__amp">&amp;</span> MÁS</span>
                <span class="brand-logo__sub">MODA PREMIUM</span>
              </span>
              <button type="button" class="icon-btn" id="closeMobileMenuBtn" aria-label="Cerrar menú">
                <i class="fa-solid fa-xmark" style="font-size:1.2rem;"></i>
              </button>
            </div>
            <ul class="mobile-nav-list">
              <li><a href="index.html">Inicio</a></li>
              <li><a href="mujer.html">Mujer</a></li>
              <li><a href="hombre.html">Hombre</a></li>
              <li><a href="nuevas-colecciones.html">Nuevas colecciones</a></li>
              <li><a href="ofertas.html">Ofertas</a></li>
              <li><a href="productos.html">Catálogo completo</a></li>
              <li><a href="nosotros.html">Nosotros</a></li>
              <li><a href="contacto.html">Contacto</a></li>
            </ul>
          </div>
          <div style="padding-top:1.5rem;">
            <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-block">
              <i class="fa-brands fa-whatsapp"></i> WhatsApp ${STORE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      <!-- Drawer Carrito -->
      <aside class="side-drawer" id="cartDrawer" aria-label="Carrito de compras" aria-hidden="true">
        <div class="side-drawer__backdrop" id="closeCartBackdrop"></div>
        <div class="side-drawer__panel">
          <div class="side-drawer__header">
            <h2>Tu Carrito</h2>
            <button type="button" class="icon-btn" id="closeCartBtn" aria-label="Cerrar carrito">
              <i class="fa-solid fa-xmark" style="font-size:1.2rem;"></i>
            </button>
          </div>
          <div class="side-drawer__body" id="cartDrawerBody"></div>
          <div class="side-drawer__footer" id="cartDrawerFooter"></div>
        </div>
      </aside>

      <!-- Drawer Favoritos -->
      <aside class="side-drawer" id="favoritesDrawer" aria-label="Lista de favoritos" aria-hidden="true">
        <div class="side-drawer__backdrop" id="closeFavBackdrop"></div>
        <div class="side-drawer__panel">
          <div class="side-drawer__header">
            <h2>Mis Favoritos</h2>
            <button type="button" class="icon-btn" id="closeFavBtn" aria-label="Cerrar favoritos">
              <i class="fa-solid fa-xmark" style="font-size:1.2rem;"></i>
            </button>
          </div>
          <div class="side-drawer__body" id="favoritesDrawerBody"></div>
        </div>
      </aside>

      <!-- Botón Flotante WhatsApp -->
      <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent('¡Hola! Quisiera información sobre las prendas de Ropa y Más.')}"
         target="_blank"
         rel="noopener noreferrer"
         class="whatsapp-float"
         aria-label="Chatear con Ropa y Más por WhatsApp">
        <i class="fa-brands fa-whatsapp" style="font-size:1.85rem;"></i>
      </a>
    `;
  }

  const footerPlaceholder = document.getElementById("shared-footer");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <a href="index.html" class="brand-logo brand-logo--light">
                <span class="brand-logo__main">ROPA <span class="brand-logo__amp">&amp;</span> MÁS</span>
                <span class="brand-logo__sub">ATELIER &amp; MODA PERÚ</span>
              </a>
              <p style="margin-top:1rem; font-size:0.88rem; line-height:1.7;">
                Moda contemporánea para mujeres y hombres en Perú. Prendas seleccionadas con diseño sofisticado, atención personalizada y pedidos directos por WhatsApp.
              </p>
              <div class="social-links" aria-label="Redes sociales de Ropa y Más">
                <a href="${STORE_CONFIG.socialLinks.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Ropa y Más" title="Facebook oficial">
                  <i class="fa-brands fa-facebook-f"></i>
                </a>
                <a href="${STORE_CONFIG.socialLinks.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Ropa y Más" title="Instagram oficial">
                  <i class="fa-brands fa-instagram"></i>
                </a>
                <a href="${STORE_CONFIG.socialLinks.tiktok}" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Ropa y Más" title="TikTok oficial">
                  <i class="fa-brands fa-tiktok"></i>
                </a>
              </div>
            </div>

            <div class="footer-col">
              <h3>Tienda</h3>
              <ul class="footer-links">
                <li><a href="mujer.html">Moda para Mujer</a></li>
                <li><a href="hombre.html">Moda para Hombre</a></li>
                <li><a href="nuevas-colecciones.html">Nuevas Colecciones</a></li>
                <li><a href="ofertas.html">Ofertas Especiales</a></li>
                <li><a href="productos.html">Catálogo General</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Atención y Ayuda</h3>
              <ul class="footer-links">
                <li><a href="guia-de-tallas.html">Guía de Tallas</a></li>
                <li><a href="envios.html">Información de Envíos</a></li>
                <li><a href="preguntas-frecuentes.html">Preguntas Frecuentes</a></li>
                <li><a href="cambios-y-devoluciones.html">Cambios y Devoluciones</a></li>
                <li><a href="nosotros.html">Sobre Nosotros</a></li>
                <li><a href="contacto.html">Contacto</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Pedidos y Legal</h3>
              <ul class="footer-links">
                <li>
                  <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" style="color:var(--color-gold); font-weight:600;">
                    <i class="fa-brands fa-whatsapp"></i> WhatsApp: ${STORE_CONFIG.whatsappDisplay}
                  </a>
                </li>
                <li>Atención personalizada en todo el Perú</li>
                <li><a href="privacidad.html">Políticas de Privacidad</a></li>
                <li><a href="terminos.html">Términos y Condiciones</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} ROPA Y MÁS. Todos los derechos reservados.</p>
            <p>Precios expresados en Soles Peruanos (S/).</p>
          </div>
        </div>
      </footer>
    `;
  }
}

function initGlobalInteractions() {
  // Mensajes rotativos en barra superior
  const messages = [
    "Descubre las últimas tendencias en moda femenina y masculina",
    "Renueva tu estilo con Ropa y Más · Envíos a todo el Perú",
    "Moda para todos los momentos · Pedidos directos por WhatsApp"
  ];
  let msgIdx = 0;
  const topBarMsgEl = document.getElementById("topBarMessage");
  if (topBarMsgEl) {
    setInterval(() => {
      msgIdx = (msgIdx + 1) % messages.length;
      topBarMsgEl.style.opacity = "0";
      setTimeout(() => {
        topBarMsgEl.innerHTML = `<span>✦</span> ${messages[msgIdx]} <span>✦</span>`;
        topBarMsgEl.style.opacity = "1";
      }, 280);
    }, 4200);
  }

  // Header sticky shadow
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
  }, { passive: true });

  // Menú Móvil
  const mobileDrawer = document.getElementById("mobileDrawer");
  const openMobileBtn = document.getElementById("openMobileMenuBtn");
  const closeMobile = () => {
    mobileDrawer?.classList.remove("open");
    mobileDrawer?.setAttribute("aria-hidden", "true");
    openMobileBtn?.setAttribute("aria-expanded", "false");
  };
  openMobileBtn?.addEventListener("click", () => {
    mobileDrawer?.classList.add("open");
    mobileDrawer?.setAttribute("aria-hidden", "false");
    openMobileBtn?.setAttribute("aria-expanded", "true");
  });
  document.getElementById("closeMobileMenuBtn")?.addEventListener("click", closeMobile);
  document.getElementById("closeMobileBackdrop")?.addEventListener("click", closeMobile);

  // Carrito Drawer
  const cartDrawer = document.getElementById("cartDrawer");
  window.openCartDrawer = () => {
    updateCartUI();
    cartDrawer?.classList.add("open");
    cartDrawer?.setAttribute("aria-hidden", "false");
  };
  const closeCartDrawer = () => {
    cartDrawer?.classList.remove("open");
    cartDrawer?.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openCartBtn")?.addEventListener("click", window.openCartDrawer);
  document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("closeCartBackdrop")?.addEventListener("click", closeCartDrawer);

  // Favoritos Drawer
  const favDrawer = document.getElementById("favoritesDrawer");
  const openFavDrawer = () => {
    updateFavoritesUI();
    favDrawer?.classList.add("open");
    favDrawer?.setAttribute("aria-hidden", "false");
  };
  const closeFavDrawer = () => {
    favDrawer?.classList.remove("open");
    favDrawer?.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openFavoritesBtn")?.addEventListener("click", openFavDrawer);
  document.getElementById("closeFavBtn")?.addEventListener("click", closeFavDrawer);
  document.getElementById("closeFavBackdrop")?.addEventListener("click", closeFavDrawer);

  // Buscador Overlay + Búsqueda Instantánea
  const searchOverlay = document.getElementById("searchBarOverlay");
  const searchInput = document.getElementById("headerSearchInput");
  const instantBox = document.getElementById("searchInstantResults");

  document.getElementById("toggleSearchBtn")?.addEventListener("click", () => {
    const isOpen = searchOverlay?.classList.toggle("open");
    searchOverlay?.setAttribute("aria-hidden", isOpen ? "false" : "true");
    if (isOpen) searchInput?.focus();
  });

  document.getElementById("closeSearchBtn")?.addEventListener("click", () => {
    searchOverlay?.classList.remove("open");
    searchOverlay?.setAttribute("aria-hidden", "true");
  });

  searchInput?.addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    if (!instantBox) return;
    if (q.length < 2) {
      instantBox.innerHTML = "";
      return;
    }
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 4);

    if (matches.length === 0) {
      instantBox.innerHTML = `<p style="font-size:0.84rem; color:var(--color-text-muted);">Sin coincidencias rápidas para "${escapeHTML(q)}".</p>`;
      return;
    }

    instantBox.innerHTML = matches.map(p => `
      <a href="producto.html?id=${encodeURIComponent(p.id)}" class="search-mini-card">
        <img src="${escapeHTML(p.images[0])}" alt="${escapeHTML(p.name)}">
        <div>
          <p style="font-size:0.84rem; font-weight:600; line-height:1.2;">${escapeHTML(p.name)}</p>
          <p style="font-size:0.75rem; color:var(--color-text-muted);">${escapeHTML(p.category)} · ${formatPrice(p.price)}</p>
        </div>
      </a>
    `).join("");
  });

  // Tecla ESC cierra modales/drawers
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeMobile();
      closeCartDrawer();
      closeFavDrawer();
      searchOverlay?.classList.remove("open");
      document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    }
  });

  // IntersectionObserver para animaciones al desplazarse
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("visible"));
  }

  // Inicializar contadores
  updateCartUI();
  updateFavoritesUI();
}

// Renderizado de secciones en Home
function initHomePage() {
  const mujerGrid = document.getElementById("homeMujerGrid");
  const hombreGrid = document.getElementById("homeHombreGrid");
  const newGrid = document.getElementById("homeNewGrid");
  const bestGrid = document.getElementById("homeBestsellersGrid");
  const offersGrid = document.getElementById("homeOffersGrid");

  if (mujerGrid) {
    mujerGrid.innerHTML = PRODUCTS.filter(p => p.department === "mujer").slice(0, 4).map(renderProductCard).join("");
  }
  if (hombreGrid) {
    hombreGrid.innerHTML = PRODUCTS.filter(p => p.department === "hombre").slice(0, 4).map(renderProductCard).join("");
  }
  if (newGrid) {
    newGrid.innerHTML = PRODUCTS.filter(p => p.isNew).slice(0, 4).map(renderProductCard).join("");
  }
  if (bestGrid) {
    bestGrid.innerHTML = PRODUCTS.filter(p => p.isBestseller).slice(0, 4).map(renderProductCard).join("");
  }
  if (offersGrid) {
    offersGrid.innerHTML = PRODUCTS.filter(p => p.isOffer).slice(0, 4).map(renderProductCard).join("");
  }

  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm?.addEventListener("submit", e => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector("input[type='email']");
    if (emailInput && emailInput.value.trim()) {
      showToast("¡Gracias por suscribirte a las novedades de Ropa y Más!");
      emailInput.value = "";
    }
  });
}

// Inicializar Ficha Individual de Producto (PDP)
function initProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || PRODUCTS[0].id;
  const product = getProductById(productId) || PRODUCTS[0];

  // Actualizar título SEO dinámico y JSON-LD
  document.title = `${product.name} | ROPA Y MÁS Perú`;
  const breadcrumbName = document.getElementById("pdpBreadcrumbName");
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  const ldScript = document.getElementById("productSchemaLd");
  if (ldScript) {
    ldScript.textContent = JSON.stringify({
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "image": product.images,
      "description": product.description,
      "brand": { "@type": "Brand", "name": "ROPA Y MÁS" },
      "category": product.category,
      "offers": {
        "@type": "Offer",
        "priceCurrency": "PEN",
        "price": product.price.toFixed(2),
        "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
      }
    });
  }

  let selectedSize = product.sizes.length === 1 ? product.sizes[0] : "";
  let selectedColor = product.colors.length === 1 ? product.colors[0] : "";
  let quantity = 1;

  const discount = getDiscountPercentage(product.price, product.oldPrice);
  const favActive = isFavorite(product.id);

  container.innerHTML = `
    <div class="pdp-grid">
      <div class="pdp-gallery">
        <div class="pdp-thumbs">
          ${product.images.map((img, i) => `
            <button type="button" class="pdp-thumb ${i === 0 ? 'active' : ''}" data-thumb-src="${escapeHTML(img)}" aria-label="Ver imagen ${i + 1}">
              <img src="${escapeHTML(img)}" alt="${escapeHTML(product.name)} vista ${i + 1}">
            </button>
          `).join("")}
        </div>
        <div class="pdp-main-img-wrap" id="pdpMainImgWrap" title="Haz clic para ampliar o reducir">
          <img id="pdpMainImg" src="${escapeHTML(product.images[0])}" alt="${escapeHTML(product.name)} - Ropa y Más">
        </div>
      </div>

      <div class="pdp-info">
        <div style="display:flex; gap:0.5rem; margin-bottom:0.65rem;">
          ${product.isNew ? '<span class="badge-pill badge-new">Nuevo ingreso</span>' : ''}
          ${discount > 0 ? `<span class="badge-pill badge-sale">-${discount}% Oferta</span>` : ''}
          ${product.isBestseller ? '<span class="badge-pill badge-bestseller">Más vendido</span>' : ''}
        </div>

        <p style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.14em; color:var(--color-text-muted); margin-bottom:0.35rem;">
          ${product.department === 'mujer' ? 'Moda Mujer' : 'Moda Hombre'} · ${escapeHTML(product.category)}
        </p>

        <h1>${escapeHTML(product.name)}</h1>

        <div class="product-price-row" style="margin:0.85rem 0 1.25rem;">
          <span class="price-current" style="font-size:1.55rem;">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old" style="font-size:1.05rem;">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>

        <p style="color:var(--color-text-muted); margin-bottom:1.5rem;">${escapeHTML(product.description)}</p>

        <!-- Selección de Color -->
        <div style="margin-bottom:1.35rem;">
          <span class="pdp-option-label">Color: <strong id="selectedColorText">${selectedColor || 'Selecciona un color'}</strong></span>
          <div style="display:flex; flex-wrap:wrap; gap:0.55rem;">
            ${product.colors.map(c => `
              <button type="button" class="color-selector-btn ${selectedColor === c ? 'active' : ''}" data-pdp-color="${escapeHTML(c)}">
                <span class="color-dot" style="background-color:${COLOR_MAP[c] || '#ccc'};"></span>
                ${escapeHTML(c)}
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Selección de Talla -->
        <div style="margin-bottom:1.35rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
            <span class="pdp-option-label" style="margin:0;">Talla: <strong id="selectedSizeText">${selectedSize || 'Selecciona una talla'}</strong></span>
            <button type="button" id="openSizeGuideModalBtn" style="font-size:0.8rem; text-decoration:underline; color:var(--color-gold-hover); font-weight:600;">
              <i class="fa-solid fa-ruler-horizontal"></i> Guía de tallas
            </button>
          </div>
          <div class="size-pills">
            ${product.sizes.map(s => `
              <button type="button" class="size-pill ${selectedSize === s ? 'active' : ''}" data-pdp-size="${escapeHTML(s)}" style="min-width:46px; height:40px;">
                ${escapeHTML(s)}
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Cantidad y Disponibilidad -->
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:1.5rem; margin-bottom:1.65rem;">
          <div>
            <span class="pdp-option-label">Cantidad</span>
            <div class="qty-control">
              <button type="button" id="pdpQtyMinus" aria-label="Reducir cantidad">−</button>
              <span id="pdpQtyValue">1</span>
              <button type="button" id="pdpQtyPlus" aria-label="Aumentar cantidad">+</button>
            </div>
          </div>
          <div>
            <span class="pdp-option-label">Disponibilidad</span>
            <span style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.88rem; font-weight:600; color:var(--color-success);">
              <i class="fa-solid fa-circle-check"></i> ${product.inStock ? 'Disponible para pedido' : 'Consultar reposición'}
            </span>
          </div>
        </div>

        <p id="pdpValidationError" style="color:var(--color-danger); font-size:0.85rem; font-weight:600; margin-bottom:0.85rem; display:none;">
          * Por favor selecciona talla y color antes de continuar.
        </p>

        <!-- Botones de Acción -->
        <div style="display:grid; gap:0.75rem; margin-bottom:1.75rem;">
          <button type="button" id="pdpAddToCartBtn" class="btn btn-primary btn-block">
            <i class="fa-solid fa-bag-shopping"></i> Agregar al carrito
          </button>
          <button type="button" id="pdpBuyWhatsAppBtn" class="btn btn-whatsapp btn-block">
            <i class="fa-brands fa-whatsapp" style="font-size:1.15rem;"></i> Comprar por WhatsApp
          </button>
          <button type="button" id="pdpFavBtn" class="btn btn-outline btn-block" data-fav-id="${escapeHTML(product.id)}">
            <i class="${favActive ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            ${favActive ? 'Guardado en favoritos' : 'Agregar a favoritos'}
          </button>
        </div>

        <!-- Detalles y Envíos -->
        <div style="border-top:1px solid var(--color-border); padding-top:1.25rem; font-size:0.9rem;">
          <h3 style="font-family:var(--font-serif); font-size:1.25rem; margin-bottom:0.5rem;">Características de la prenda</h3>
          <ul style="list-style:disc; padding-left:1.2rem; color:var(--color-text-muted); margin-bottom:1.1rem;">
            ${product.details.map(d => `<li>${escapeHTML(d)}</li>`).join("")}
          </ul>
          <div style="background:var(--color-ivory-alt); padding:0.9rem 1rem; border-radius:var(--radius-sm); border:1px solid var(--color-border);">
            <p style="font-weight:600; margin-bottom:0.2rem;"><i class="fa-solid fa-truck-fast" style="color:var(--color-gold-hover);"></i> Información de envíos en Perú</p>
            <p style="font-size:0.84rem; color:var(--color-text-muted);">
              Realizamos envíos a Lima Metropolitana y todas las provincias del Perú. El costo y tiempo estimado se confirman directamente por WhatsApp según tu ciudad. <a href="envios.html" style="text-decoration:underline; color:var(--color-black);">Ver detalles de envío</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  // Galería y Zoom
  const mainImgWrap = document.getElementById("pdpMainImgWrap");
  const mainImg = document.getElementById("pdpMainImg");
  document.querySelectorAll("[data-thumb-src]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-thumb-src]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (mainImg) mainImg.src = btn.getAttribute("data-thumb-src");
      mainImgWrap?.classList.remove("zoomed");
    });
  });

  mainImgWrap?.addEventListener("click", () => {
    mainImgWrap.classList.toggle("zoomed");
  });

  mainImgWrap?.addEventListener("mousemove", e => {
    if (!mainImgWrap.classList.contains("zoomed") || !mainImg) return;
    const rect = mainImgWrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mainImg.style.transformOrigin = `${x}% ${y}%`;
  });

  // Selectores de Color y Talla
  const validationEl = document.getElementById("pdpValidationError");
  document.querySelectorAll("[data-pdp-color]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pdp-color]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedColor = btn.getAttribute("data-pdp-color");
      document.getElementById("selectedColorText").textContent = selectedColor;
      if (validationEl) validationEl.style.display = "none";
    });
  });

  document.querySelectorAll("[data-pdp-size]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pdp-size]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.getAttribute("data-pdp-size");
      document.getElementById("selectedSizeText").textContent = selectedSize;
      if (validationEl) validationEl.style.display = "none";
    });
  });

  // Cantidad
  document.getElementById("pdpQtyMinus")?.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById("pdpQtyValue").textContent = quantity;
    }
  });
  document.getElementById("pdpQtyPlus")?.addEventListener("click", () => {
    quantity++;
    document.getElementById("pdpQtyValue").textContent = quantity;
  });

  function validateVariants() {
    if (!selectedSize || !selectedColor) {
      if (validationEl) validationEl.style.display = "block";
      showToast("Selecciona talla y color antes de continuar.");
      return false;
    }
    return true;
  }

  document.getElementById("pdpAddToCartBtn")?.addEventListener("click", () => {
    if (!validateVariants()) return;
    const ok = addToCart({ productId: product.id, size: selectedSize, color: selectedColor, quantity });
    if (ok && window.openCartDrawer) window.openCartDrawer();
  });

  document.getElementById("pdpBuyWhatsAppBtn")?.addEventListener("click", () => {
    if (!validateVariants()) return;
    sendSingleProductWhatsApp({ product, size: selectedSize, color: selectedColor, quantity });
  });

  document.getElementById("pdpFavBtn")?.addEventListener("click", () => {
    toggleFavorite(product.id);
    const active = isFavorite(product.id);
    const btn = document.getElementById("pdpFavBtn");
    if (btn) {
      btn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${active ? 'Guardado en favoritos' : 'Agregar a favoritos'}`;
    }
  });

  // Modal Guía de Tallas
  const sizeModal = document.getElementById("sizeGuideModal");
  document.getElementById("openSizeGuideModalBtn")?.addEventListener("click", () => sizeModal?.classList.add("open"));
  document.getElementById("closeSizeGuideModalBtn")?.addEventListener("click", () => sizeModal?.classList.remove("open"));

  // Productos Relacionados
  const relatedGrid = document.getElementById("relatedProductsGrid");
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.id !== product.id && p.department === product.department).slice(0, 4);
    relatedGrid.innerHTML = related.map(renderProductCard).join("");
  }
}
