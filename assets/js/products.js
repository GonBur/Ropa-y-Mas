/* ==========================================================================
   ROPA Y MÁS — Base de Datos del Catálogo de Productos
   Moneda: Soles Peruanos (S/)
   Nota: Imágenes editoriales únicas por producto (editable por el administrador)
   ========================================================================== */

const STORE_CONFIG = {
  brandName: "ROPA Y MÁS",
  whatsappNumber: "51977555420",
  whatsappDisplay: "+51 977 555 420",
  currency: "S/",
  country: "Perú",
  socialLinks: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/"
  }
};

const CATEGORIES_MUJER = [
  "Blusas",
  "Polos y camisetas",
  "Vestidos",
  "Pantalones",
  "Jeans",
  "Faldas",
  "Casacas y chaquetas",
  "Ropa deportiva",
  "Conjuntos",
  "Accesorios"
];

const CATEGORIES_HOMBRE = [
  "Polos",
  "Camisas",
  "Pantalones",
  "Jeans",
  "Shorts",
  "Casacas",
  "Ropa deportiva",
  "Conjuntos",
  "Accesorios"
];

const COLOR_MAP = {
  "Negro": "#141414",
  "Blanco Marfil": "#f7f4ee",
  "Beige": "#d8cbb8",
  "Champagne": "#c5a059",
  "Azul Marino": "#1d2d44",
  "Verde Oliva": "#4a5d4e",
  "Terracota": "#9e533e",
  "Gris Grafito": "#4a4a4a",
  "Celeste": "#8cb3d9",
  "Denim Azul": "#3b5978",
  "Vino": "#63222b",
  "Camel": "#b5895a"
};

const PRODUCTS = [
  // ================= DEPARTAMENTO MUJER =================
  {
    id: "rm-m01",
    slug: "blusa-saten-drapeada-marfil",
    name: "Blusa Satén Drapeada Marfil",
    department: "mujer",
    category: "Blusas",
    price: 89.90,
    oldPrice: 119.90,
    isNew: true,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blanco Marfil", "Champagne", "Negro"],
    images: [
      "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Blusa confeccionada en satén fluido de caída suave con escote drapeado sutil y puños abotonados. Ideal para elevar looks de oficina o cenas elegantes.",
    details: ["Tejido satinado suave al tacto", "Corte regular con caída fluida", "Puños con botones nacarados", "Fácil planchado y alta durabilidad"]
  },
  {
    id: "rm-m02",
    slug: "polo-basico-algodon-pima-mujer",
    name: "Polo Esencial Algodón Pima",
    department: "mujer",
    category: "Polos y camisetas",
    price: 49.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: true,
    inStock: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blanco Marfil", "Negro", "Beige"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Polo de manga corta elaborado en algodón peruano de fibra larga con acabado peinado. Fresco, transpirable y de estructura impecable.",
    details: ["100% Algodón Pima peruano", "Cuello redondo reforzado", "Corte entallado cómodo", "No encoge ni pierde color tras el lavado"]
  },
  {
    id: "rm-m03",
    slug: "vestido-midi-plisado-champagne",
    name: "Vestido Midi Plisado Nocturno",
    department: "mujer",
    category: "Vestidos",
    price: 149.90,
    oldPrice: 189.90,
    isNew: true,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: ["Negro", "Champagne", "Vino"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Vestido midi con cintura definida y falda fluida de movimiento sofisticado. Una pieza versátil para eventos especiales y celebraciones.",
    details: ["Forro interior suave", "Cierre invisible posterior", "Cintura estilizada", "Largo midi bajo la rodilla"]
  },
  {
    id: "rm-m04",
    slug: "pantalon-sastre-tiro-alto-beige",
    name: "Pantalón Sastre Tiro Alto Palazzo",
    department: "mujer",
    category: "Pantalones",
    price: 119.90,
    oldPrice: null,
    isNew: false,
    isOffer: false,
    isBestseller: true,
    inStock: true,
    sizes: ["26", "28", "30", "32"],
    colors: ["Beige", "Negro", "Camel"],
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Pantalón sastre de tiro alto con pinzas frontales y pierna amplia que estiliza la silueta con máxima comodidad durante todo el día.",
    details: ["Tiro alto estilizador", "Pinzas frontales de sastrería", "Bolsillos laterales funcionales", "Tela ligera con excelente caída"]
  },
  {
    id: "rm-m05",
    slug: "jean-straight-fit-tiro-alto-mujer",
    name: "Jean Straight Fit Tiro Alto",
    department: "mujer",
    category: "Jeans",
    price: 109.90,
    oldPrice: 139.90,
    isNew: false,
    isOffer: true,
    isBestseller: false,
    inStock: true,
    sizes: ["26", "28", "30", "32"],
    colors: ["Denim Azul", "Negro"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Jean de corte recto clásico confeccionado en denim rígido con toque elastano para adaptarse sin perder su estructura atemporal.",
    details: ["Denim de 12 oz de alta resistencia", "Tiro alto clásico", "Cinco bolsillos funcionales", "Costuras reforzadas"]
  },
  {
    id: "rm-m06",
    slug: "falda-midi-satinada-editorial",
    name: "Falda Midi Satinada Corte Bias",
    department: "mujer",
    category: "Faldas",
    price: 84.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: false,
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Negro", "Verde Oliva"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1577900232427-18219b9166a0?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Falda midi cortada al bies con cintura elástica oculta que se adapta suavemente al cuerpo y aporta brillo discreto.",
    details: ["Corte al bies estilizador", "Pretina elástica oculta", "Acabado satinado mate", "Combina con blusas o polos básicos"]
  },
  {
    id: "rm-m07",
    slug: "blazer-estructurado-doble-botonadura",
    name: "Blazer Estructurado Doble Botonadura",
    department: "mujer",
    category: "Casacas y chaquetas",
    price: 169.90,
    oldPrice: 219.90,
    isNew: true,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: ["Negro", "Beige", "Blanco Marfil"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Blazer de hombros definidos y solapa muesca con botones metálicos tono champagne. La prenda clave para elevar cualquier atuendo.",
    details: ["Forro completo interior", "Hombreras ligeras estructuradas", "Botones tono dorado champagne", "Bolsillos con solapa"]
  },
  {
    id: "rm-m08",
    slug: "conjunto-deportivo-seamless-studio",
    name: "Set Deportivo Seamless Studio",
    department: "mujer",
    category: "Ropa deportiva",
    price: 114.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: false,
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Negro", "Beige", "Verde Oliva"],
    images: [
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Conjunto deportivo de top de soporte medio y legging de cintura alta con tejido transpirable de compresión suave.",
    details: ["Tejido elastizado de secado rápido", "Cintura alta antideslizante", "Costuras planas sin roce", "Opacidad garantizada"]
  },
  {
    id: "rm-m09",
    slug: "conjunto-lino-dos-piezas-verano",
    name: "Conjunto Lino Dos Piezas Riviera",
    department: "mujer",
    category: "Conjuntos",
    price: 159.90,
    oldPrice: 195.00,
    isNew: true,
    isOffer: true,
    isBestseller: false,
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: ["Blanco Marfil", "Beige", "Terracota"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Conjunto coordinado de top estructurado y pantalón fluido confeccionado en mezcla de lino fresco para días soleados y escapadas.",
    details: ["Mezcla natural de lino y algodón", "Incluye top y pantalón", "Transpirable y fresco", "Acabado artesanal"]
  },
  {
    id: "rm-m10",
    slug: "bolso-bandolera-minimal-champagne",
    name: "Bolso Bandolera Minimal Herraje Dorado",
    department: "mujer",
    category: "Accesorios",
    price: 94.90,
    oldPrice: null,
    isNew: false,
    isOffer: false,
    isBestseller: true,
    inStock: true,
    sizes: ["Única"],
    colors: ["Negro", "Beige", "Blanco Marfil"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Bolso estructurado de líneas limpias con correa ajustable y cierre metálico en acabado champagne.",
    details: ["Ecocuero texturizado premium", "Compartimento interior con cierre", "Correa desmontable y regulable", "Medidas: 23 x 16 x 8 cm"]
  },

  // ================= DEPARTAMENTO HOMBRE =================
  {
    id: "rm-h01",
    slug: "polo-pima-cuello-redondo-hombre",
    name: "Polo Algodón Pima Heavyweight",
    department: "hombre",
    category: "Polos",
    price: 59.90,
    oldPrice: 74.90,
    isNew: true,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Blanco Marfil", "Beige", "Verde Oliva"],
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Polo masculino de gramaje medio en algodón Pima peruano con caída estructurada y tacto ultra suave.",
    details: ["100% Algodón Pima de alto gramaje", "Cuello acanalado de alta recuperación", "Corte Regular Moderno", "Ideal para uso diario o bajo blazer"]
  },
  {
    id: "rm-h02",
    slug: "camisa-oxford-slim-fit-blanca",
    name: "Camisa Oxford Sastrería Moderna",
    department: "hombre",
    category: "Camisas",
    price: 99.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: true,
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco Marfil", "Celeste", "Negro", "Azul Marino"],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Camisa de manga larga en tejido Oxford de algodón transpirable con cuello estructurado y botones resistentes.",
    details: ["Tejido Oxford 100% algodón", "Corte Slim Fit equilibrado", "Puños ajustables con doble botón", "Versátil para eventos formales o smart casual"]
  },
  {
    id: "rm-h03",
    slug: "pantalon-chino-gabardina-camel",
    name: "Pantalón Chino Gabardina Stretch",
    department: "hombre",
    category: "Pantalones",
    price: 119.90,
    oldPrice: 145.00,
    isNew: false,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Camel", "Beige", "Azul Marino", "Negro"],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Pantalón chino confeccionado en gabardina peinada con elastano para libertad de movimiento y apariencia impecable.",
    details: ["98% Algodón, 2% Elastano", "Corte Tapered moderno", "Bolsillos traseros con ojal", "Acabado suave antiarrugas"]
  },
  {
    id: "rm-h04",
    slug: "jean-slim-tapered-denim-oscuro",
    name: "Jean Slim Tapered Denim Selvedge",
    department: "hombre",
    category: "Jeans",
    price: 124.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: false,
    inStock: true,
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Denim Azul", "Negro", "Gris Grafito"],
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Jean masculino de corte ligeramente ajustado hacia el tobillo en denim premium de lavado limpio y duradero.",
    details: ["Denim premium con elasticidad controlada", "Lavado enzimático sostenible", "Remaches metálicos reforzados", "Corte versátil"]
  },
  {
    id: "rm-h05",
    slug: "short-chino-lino-verano-hombre",
    name: "Short Chino Lino & Algodón",
    department: "hombre",
    category: "Shorts",
    price: 79.90,
    oldPrice: 99.90,
    isNew: false,
    isOffer: true,
    isBestseller: false,
    inStock: true,
    sizes: ["28", "30", "32", "34"],
    colors: ["Beige", "Azul Marino", "Blanco Marfil"],
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Short sastre casual de largo sobre la rodilla con cintura cómoda y tejido fresco ideal para climas cálidos.",
    details: ["Mezcla ligera de algodón y lino", "Cierre frontal con botón", "Bolsillos laterales profundos", "Corte limpio"]
  },
  {
    id: "rm-h06",
    slug: "casaca-bomber-gamuza-sintetica-negra",
    name: "Casaca Bomber Minimalista",
    department: "hombre",
    category: "Casacas",
    price: 179.90,
    oldPrice: 229.90,
    isNew: true,
    isOffer: true,
    isBestseller: true,
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Camel", "Verde Oliva"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Casaca bomber de silueta limpia con cierre metálico bidireccional, cuello tejido y forro interior satinado.",
    details: ["Acabado exterior repelente al viento", "Cierre metálico de alta resistencia", "Bolsillo interior de seguridad", "Cuello y puños elásticos"]
  },
  {
    id: "rm-h07",
    slug: "conjunto-deportivo-tech-fleece-hombre",
    name: "Conjunto Deportivo Tech Urban",
    department: "hombre",
    category: "Ropa deportiva",
    price: 149.90,
    oldPrice: null,
    isNew: true,
    isOffer: false,
    isBestseller: false,
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Gris Grafito", "Azul Marino"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Conjunto atlético de polera con cierre y jogger articulado en algodón French Terry de alto confort.",
    details: ["Algodón French Terry transpirable", "Jogger con pretina ajustable", "Bolsillos con cierre oculto", "Libertad total de movimiento"]
  },
  {
    id: "rm-h08",
    slug: "conjunto-sobrecamisa-pantalon-hombre",
    name: "Conjunto Sobrecamisa & Pantalón Urbano",
    department: "hombre",
    category: "Conjuntos",
    price: 189.90,
    oldPrice: 230.00,
    isNew: true,
    isOffer: true,
    isBestseller: false,
    inStock: true,
    sizes: ["S", "M", "L"],
    colors: ["Beige", "Negro", "Verde Oliva"],
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Set monocromático compuesto por sobrecamisa estructurada de bolsillos frontales y pantalón recto coordinado.",
    details: ["Sarga de algodón de peso medio", "Incluye sobrecamisa y pantalón", "Se puede usar en conjunto o por separado", "Estética contemporánea"]
  },
  {
    id: "rm-h09",
    slug: "reloj-cronografo-minimal-negro-oro",
    name: "Reloj Minimalista Caja Champagne",
    department: "hombre",
    category: "Accesorios",
    price: 139.90,
    oldPrice: null,
    isNew: false,
    isOffer: false,
    isBestseller: true,
    inStock: true,
    sizes: ["Única"],
    colors: ["Negro", "Camel"],
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=85"
    ],
    description: "Reloj de esfera limpia con caja metálica en tono champagne y correa de cuero genuino intercambiable.",
    details: ["Movimiento de cuarzo japonés", "Cristal mineral resistente", "Correa de cuero genuino", "Presentación en estuche de marca"]
  }
];

// Corrección estricta de imagen única para rm-h07 para evitar cualquier coincidencia con rm-m09
PRODUCTS.find(p => p.id === "rm-h07").images = [
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85"
];

function formatPrice(value) {
  return `${STORE_CONFIG.currency} ${Number(value).toFixed(2)}`;
}

function getDiscountPercentage(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

function escapeHTML(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
