/**
 * Categories Master Data
 * Scalable architecture: easily add Hoodies, Sweatshirts, Pants, etc.
 * Categories with active: false will automatically display with "Coming Soon" badges.
 */

window.DEFAULT_STORE_CATEGORIES = [
  {
    "id": "t-shirts",
    "name": "T-Shirts",
    "slug": "t-shirts",
    "description": "T-shirts oversized haut de gamme, coton peigné 240 à 300 GSM.",
    "image": "assets/images/categories/category-tshirts.jpg",
    "active": true,
    "itemCount": 8
  },
  {
    "id": "hoodies",
    "name": "Hoodies",
    "slug": "hoodies",
    "description": "Sweats à capuche lourds 320 GSM, coupe boxy et finitions premium.",
    "image": "assets/images/products/hoodies/flag-colorblock-hoodie/navy-front.png",
    "active": true,
    "itemCount": 2
  },
  {
    "id": "sweatshirts",
    "name": "Sweatshirts",
    "slug": "sweatshirts",
    "description": "Half-Zip & Crewnecks minimalistes en molleton gratté premium 320 GSM.",
    "image": "assets/images/products/sweatshirts/half-zip-heritage-sweatshirt/navy-front.png",
    "active": true,
    "itemCount": 2
  },
  {
    "id": "pants",
    "name": "Pantalons & Cargos",
    "slug": "pants",
    "description": "Pantalons amples en sergé de coton et cargos fonctionnels.",
    "image": "assets/images/categories/category-pants.jpg",
    "active": false,
    "itemCount": 0
  },
  {
    "id": "shorts",
    "name": "Shorts",
    "slug": "shorts",
    "description": "Shorts de survêtement épais et coupes décontractées.",
    "image": "assets/images/lookbook/lookbook-female.jpg",
    "active": false,
    "itemCount": 0
  },
  {
    "id": "accessories",
    "name": "Accessoires",
    "slug": "accessories",
    "description": "Casquettes, bonnets et tote bags en toile épaisse.",
    "image": "assets/images/categories/category-accessories.jpeg",
    "active": false,
    "itemCount": 0
  }
];

// Initialize STORE_CATEGORIES from localStorage if modified by Admin Dashboard
(function() {
  const defaults = window.DEFAULT_STORE_CATEGORIES || [];
  try {
    const saved = localStorage.getItem("atelier_categories_v1");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const reconciled = parsed.map(cat => {
          const def = defaults.find(d => d.id === cat.id);
          if (def && def.active && !cat.active) {
            return { ...cat, active: true, itemCount: def.itemCount, image: def.image, description: def.description };
          }
          if (def && def.itemCount !== undefined && cat.itemCount < def.itemCount) {
            return { ...cat, itemCount: def.itemCount };
          }
          return cat;
        });
        localStorage.setItem("atelier_categories_v1", JSON.stringify(reconciled));
        window.STORE_CATEGORIES = reconciled;
        return;
      }
    }
  } catch (e) {
    console.warn("Could not load categories from localStorage:", e);
  }
  window.STORE_CATEGORIES = defaults;
})();
