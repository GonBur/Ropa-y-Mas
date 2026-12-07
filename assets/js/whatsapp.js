/* ==========================================================================
   ROPA Y MÁS — Integración Profesional con WhatsApp
   Número oficial: +51 977555420 | https://wa.me/51977555420
   ========================================================================== */

function buildWhatsAppURL(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
}

function openGeneralWhatsApp() {
  const msg = "¡Hola! Visité la tienda online Ropa y Más y me gustaría recibir asesoría sobre sus prendas.";
  window.open(buildWhatsAppURL(msg), "_blank", "noopener,noreferrer");
}

function sendSingleProductWhatsApp({ product, size, color, quantity }) {
  if (!product) return;
  if (!size || !color) {
    showToast("Por favor selecciona talla y color antes de pedir por WhatsApp.");
    return;
  }
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const productUrl = `${window.location.origin}${window.location.pathname.replace(/[^/]*$/, '')}producto.html?id=${encodeURIComponent(product.id)}`;

  const message = [
    "¡Hola! Quiero realizar un pedido en Ropa y Más.",
    `Producto: ${product.name}.`,
    `Categoría: ${product.category} (${product.department === 'mujer' ? 'Mujer' : 'Hombre'}).`,
    `Precio: ${formatPrice(product.price)}.`,
    `Talla: ${size}.`,
    `Color: ${color}.`,
    `Cantidad: ${qty}.`,
    `Enlace del producto: ${productUrl}`,
    "¿Podrían confirmarme la disponibilidad y las opciones de envío?"
  ].join("\n");

  window.open(buildWhatsAppURL(message), "_blank", "noopener,noreferrer");
}

function sendCartWhatsApp(cartItems, customerData = {}) {
  if (!cartItems || cartItems.length === 0) {
    showToast("Tu carrito está vacío. Agrega prendas para continuar.");
    return;
  }

  let subtotal = 0;
  const lines = [
    "¡Hola! Quiero realizar el siguiente pedido en Ropa y Más:",
    ""
  ];

  cartItems.forEach((item, idx) => {
    const lineTotal = item.price * item.quantity;
    subtotal += lineTotal;
    lines.push(
      `${idx + 1}. ${item.name} | Talla: ${item.size} | Color: ${item.color} | Cant: ${item.quantity} | ${formatPrice(lineTotal)}`
    );
  });

  lines.push("");
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);
  lines.push(`Total estimado: ${formatPrice(subtotal)} (costo de envío por confirmar según destino)`);

  const name = (customerData.name || "").trim();
  const city = (customerData.city || "").trim();
  const address = (customerData.address || "").trim();

  if (name || city || address) {
    lines.push("");
    lines.push("Datos de entrega:");
    if (name) lines.push(`- Nombre: ${name}`);
    if (city) lines.push(`- Ciudad / Distrito: ${city}`);
    if (address) lines.push(`- Dirección: ${address}`);
  }

  lines.push("");
  lines.push("¿Podrían confirmarme la disponibilidad de las prendas y el costo de envío?");

  window.open(buildWhatsAppURL(lines.join("\n")), "_blank", "noopener,noreferrer");
}
