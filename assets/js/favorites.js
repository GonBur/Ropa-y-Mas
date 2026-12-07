/* ==========================================================================
   ROPA Y MÁS — Gestión de Favoritos (LocalStorage)
   ========================================================================== */

const FAVORITES_STORAGE_KEY = "ropaymas_favorites_v1";

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list));
  updateFavoritesUI();
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

function toggleFavorite(productId) {
  const favs = getFavorites();
  const idx = favs.indexOf(productId);
  const product = getProductById(productId);
  if (idx > -1) {
    favs.splice(idx, 1);
    showToast(`Eliminado de favoritos: ${product ? product.name : 'Prenda'}`);
  } else {
    favs.push(productId);
    showToast(`Guardado en favoritos: ${product ? product.name : 'Prenda'}`);
  }
  saveFavorites(favs);
  syncFavoriteButtons();
}

function syncFavoriteButtons() {
  const favs = getFavorites();
  document.querySelectorAll("[data-fav-id]").forEach(btn => {
    const id = btn.getAttribute("data-fav-id");
    const active = favs.includes(id);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.innerHTML = active
      ? '<i class="fa-solid fa-heart" aria-hidden="true"></i>'
      : '<i class="fa-regular fa-heart" aria-hidden="true"></i>';
  });
}

function updateFavoritesUI() {
  const favs = getFavorites();
  document.querySelectorAll(".js-fav-count").forEach(el => {
    el.textContent = favs.length;
  });

  const container = document.getElementById("favoritesDrawerBody");
  if (!container) return;

  if (favs.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 3rem 1rem; color: var(--color-text-muted);">
        <i class="fa-regular fa-heart" style="font-size:2.2rem; color:var(--color-gold); margin-bottom:0.8rem;"></i>
        <p style="font-weight:600; color:var(--color-black);">Aún no tienes favoritos guardados</p>
        <p style="font-size:0.88rem; margin-top:0.35rem;">Guarda tus prendas preferidas haciendo clic en el corazón de cada producto.</p>
      </div>
    `;
    return;
  }

  const itemsHtml = favs.map(id => {
    const p = getProductById(id);
    if (!p) return "";
    return `
      <div class="cart-item">
        <a href="producto.html?id=${encodeURIComponent(p.id)}">
          <img src="${escapeHTML(p.images[0])}" alt="${escapeHTML(p.name)}" loading="lazy">
        </a>
        <div style="flex:1;">
          <p style="font-size:0.72rem; text-transform:uppercase; color:var(--color-text-muted);">${escapeHTML(p.category)}</p>
          <a href="producto.html?id=${encodeURIComponent(p.id)}" style="font-family:var(--font-serif); font-size:1.1rem; font-weight:600; display:block;">
            ${escapeHTML(p.name)}
          </a>
          <p style="font-weight:700; margin:0.25rem 0 0.55rem;">${formatPrice(p.price)}</p>
          <div style="display:flex; gap:0.5rem;">
            <a href="producto.html?id=${encodeURIComponent(p.id)}" class="btn btn-primary btn-sm">Elegir talla</a>
            <button type="button" class="btn btn-outline btn-sm" onclick="toggleFavorite('${escapeHTML(p.id)}')" aria-label="Quitar de favoritos">
              Quitar
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = itemsHtml;
}
