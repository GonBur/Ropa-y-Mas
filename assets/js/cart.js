/* ==========================================================================
   ROPA Y MÁS — Carrito de Compras Persistente (LocalStorage)
   ========================================================================== */

const CART_STORAGE_KEY = "ropaymas_cart_v1";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartUI();
}

function addToCart({ productId, size, color, quantity = 1 }) {
  const product = getProductById(productId);
  if (!product) return false;

  if (!size || !color) {
    showToast("Selecciona una talla y un color para agregar al carrito.");
    return false;
  }

  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const cart = getCart();
  const key = `${productId}__${size}__${color}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      key,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.images[0],
      size,
      color,
      quantity: qty
    });
  }

  saveCart(cart);
  showToast(`Agregado al carrito: ${product.name} (${size}, ${color})`);
  return true;
}

function updateCartQuantity(key, delta) {
  const cart = getCart();
  const idx = cart.findIndex(item => item.key === key);
  if (idx === -1) return;

  cart[idx].quantity += delta;
  if (cart[idx].quantity <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function removeFromCart(key) {
  const cart = getCart().filter(item => item.key !== key);
  saveCart(cart);
  showToast("Producto eliminado del carrito.");
}

function updateCartUI() {
  const cart = getCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  document.querySelectorAll(".js-cart-count").forEach(el => {
    el.textContent = totalItems;
  });

  const bodyEl = document.getElementById("cartDrawerBody");
  const footerEl = document.getElementById("cartDrawerFooter");
  if (!bodyEl || !footerEl) return;

  if (cart.length === 0) {
    bodyEl.innerHTML = `
      <div style="text-align:center; padding: 3rem 1rem; color: var(--color-text-muted);">
        <i class="fa-solid fa-bag-shopping" style="font-size:2.3rem; color:var(--color-gold); margin-bottom:0.8rem;"></i>
        <p style="font-weight:600; color:var(--color-black);">Tu bolsa de compras está vacía</p>
        <p style="font-size:0.88rem; margin-top:0.35rem;">Explora nuestras colecciones para mujer y hombre y añade tus prendas favoritas.</p>
        <a href="productos.html" class="btn btn-primary btn-sm" style="margin-top:1.2rem;">Ver catálogo</a>
      </div>
    `;
    footerEl.innerHTML = "";
    return;
  }

  bodyEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <a href="producto.html?id=${encodeURIComponent(item.productId)}">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">
      </a>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:0.5rem;">
          <a href="producto.html?id=${encodeURIComponent(item.productId)}" style="font-family:var(--font-serif); font-size:1.08rem; font-weight:600;">
            ${escapeHTML(item.name)}
          </a>
          <button type="button" onclick="removeFromCart('${escapeHTML(item.key)}')" aria-label="Eliminar producto" style="color:var(--color-text-muted); font-size:0.9rem;">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
        <p style="font-size:0.78rem; color:var(--color-text-muted); margin:0.15rem 0;">
          Talla: <strong>${escapeHTML(item.size)}</strong> · Color: <strong>${escapeHTML(item.color)}</strong>
        </p>
        <div style="display:flex; align-items:center; justify-content:space-between; margin-top:0.55rem;">
          <div class="qty-control" style="transform:scale(0.88); transform-origin:left;">
            <button type="button" onclick="updateCartQuantity('${escapeHTML(item.key)}', -1)" aria-label="Disminuir cantidad">−</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="updateCartQuantity('${escapeHTML(item.key)}', 1)" aria-label="Aumentar cantidad">+</button>
          </div>
          <span style="font-weight:700;">${formatPrice(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  `).join("");

  footerEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; font-size:0.9rem; margin-bottom:0.3rem;">
      <span>Subtotal (${totalItems} ${totalItems === 1 ? 'prenda' : 'prendas'}):</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:1.08rem; font-weight:700; margin-bottom:0.75rem;">
      <span>Total estimado:</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div class="cart-customer-fields">
      <p style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--color-text-muted);">
        Datos opcionales para tu envío
      </p>
      <input type="text" id="cartCustName" placeholder="Tu nombre completo" aria-label="Tu nombre completo">
      <input type="text" id="cartCustCity" placeholder="Ciudad / Distrito (ej. Lima, Trujillo, Piura)" aria-label="Ciudad o distrito">
      <input type="text" id="cartCustAddress" placeholder="Dirección o referencia de entrega" aria-label="Dirección de entrega">
    </div>
    <button type="button" id="checkoutWhatsAppBtn" class="btn btn-whatsapp btn-block">
      <i class="fa-brands fa-whatsapp" style="font-size:1.15rem;"></i>
      FINALIZAR COMPRA POR WHATSAPP
    </button>
    <p style="font-size:0.72rem; color:var(--color-text-muted); text-align:center; margin-top:0.5rem;">
      Serás redirigido a WhatsApp para confirmar stock y coordinar envío con un asesor.
    </p>
  `;

  const checkoutBtn = document.getElementById("checkoutWhatsAppBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      sendCartWhatsApp(getCart(), {
        name: document.getElementById("cartCustName")?.value || "",
        city: document.getElementById("cartCustCity")?.value || "",
        address: document.getElementById("cartCustAddress")?.value || ""
      });
    });
  }
}
