export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  salePrice?: number;
  image: string;
  hoverImage?: string;
  slug: string;
  category?: string;
  gender?: "men" | "women" | "kids";
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Oversized Cotton T-Shirt",
    brand: "BALENCIAGA",
    price: 8500000,
    salePrice: 5950000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.09.34 PM.jpeg",
    slug: "balenciaga-oversized-cotton-tshirt",
    category: "T-Shirts",
    gender: "men",
    isNew: true,
  },
  {
    id: 2,
    name: "Logo Print Hoodie",
    brand: "GUCCI",
    price: 15000000,
    salePrice: 10500000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.10.47 PM.jpeg",
    slug: "gucci-logo-print-hoodie",
    category: "Hoodies",
    gender: "men",
  },
  {
    id: 3,
    name: "Leather Sneakers",
    brand: "PRADA",
    price: 12000000,
    salePrice: 8400000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.11.28 PM.jpeg",
    slug: "prada-leather-sneakers",
    category: "Shoes",
    gender: "men",
    isNew: true,
  },
  {
    id: 4,
    name: "Wool Blend Coat",
    brand: "BURBERRY",
    price: 35000000,
    salePrice: 24500000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.14.00 PM.jpeg",
    slug: "burberry-wool-blend-coat",
    category: "Coats",
    gender: "women",
  },
  {
    id: 5,
    name: "Leather Tote Bag",
    brand: "LOUIS VUITTON",
    price: 25000000,
    salePrice: 20000000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.16.12 PM.jpeg",
    slug: "louis-vuitton-leather-tote-bag",
    category: "Bags",
    gender: "women",
    isNew: true,
  },
  {
    id: 6,
    name: "Silk Blouse",
    brand: "HERMÈS",
    price: 18000000,
    salePrice: 12600000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.17.06 PM.jpeg",
    slug: "hermes-silk-blouse",
    category: "Tops",
    gender: "women",
  },
  {
    id: 7,
    name: "Denim Jacket",
    brand: "VERSACE",
    price: 18000000,
    salePrice: 12600000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.17.48 PM.jpeg",
    slug: "versace-denim-jacket",
    category: "Jackets",
    gender: "men",
  },
  {
    id: 8,
    name: "Canvas Tote Bag",
    brand: "FENDI",
    price: 22000000,
    salePrice: 15400000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.22.27 PM.jpeg",
    slug: "fendi-canvas-tote-bag",
    category: "Bags",
    gender: "women",
  },
  {
    id: 9,
    name: "Cashmere Sweater",
    brand: "LORO PIANA",
    price: 28000000,
    salePrice: 19600000,
    image: "/image/image.png",
    slug: "loro-piana-cashmere-sweater",
    category: "Knitwear",
    gender: "women",
    isNew: true,
  },
  {
    id: 10,
    name: "Slim Fit Trousers",
    brand: "DIOR",
    price: 14000000,
    salePrice: 9800000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.09.34 PM.jpeg",
    slug: "dior-slim-fit-trousers",
    category: "Trousers",
    gender: "men",
  },
  {
    id: 11,
    name: "Leather Loafers",
    brand: "BOTTEGA VENETA",
    price: 16000000,
    salePrice: 11200000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.10.47 PM.jpeg",
    slug: "bottega-veneta-leather-loafers",
    category: "Shoes",
    gender: "men",
  },
  {
    id: 12,
    name: "Printed Shirt",
    brand: "DOLCE & GABBANA",
    price: 11000000,
    salePrice: 7700000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.11.28 PM.jpeg",
    slug: "dolce-gabbana-printed-shirt",
    category: "Shirts",
    gender: "men",
    isNew: true,
  },
  {
    id: 13,
    name: "Kids Cotton T-Shirt",
    brand: "GUCCI",
    price: 4500000,
    salePrice: 3150000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.14.00 PM.jpeg",
    slug: "gucci-kids-cotton-tshirt",
    category: "T-Shirts",
    gender: "kids",
  },
  {
    id: 14,
    name: "Kids Sneakers",
    brand: "BALENCIAGA",
    price: 6000000,
    salePrice: 4200000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.16.12 PM.jpeg",
    slug: "balenciaga-kids-sneakers",
    category: "Shoes",
    gender: "kids",
    isNew: true,
  },
  {
    id: 15,
    name: "Floral Dress",
    brand: "VALENTINO",
    price: 32000000,
    salePrice: 22400000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.17.06 PM.jpeg",
    slug: "valentino-floral-dress",
    category: "Dresses",
    gender: "women",
  },
  {
    id: 16,
    name: "Leather Crossbody Bag",
    brand: "CELINE",
    price: 28000000,
    salePrice: 19600000,
    image: "/image/WhatsApp Image 2026-01-11 at 11.22.27 PM.jpeg",
    slug: "celine-leather-crossbody-bag",
    category: "Bags",
    gender: "women",
    isNew: true,
  },
];

export const categories = [
  { id: "clothing", name: "Clothing", count: 1250 },
  { id: "shoes", name: "Shoes", count: 890 },
  { id: "bags", name: "Bags", count: 456 },
];

export const designers = [
  { id: "gucci", name: "Gucci", count: 156 },
  { id: "prada", name: "Prada", count: 134 },
  { id: "balenciaga", name: "Balenciaga", count: 98 },
  { id: "versace", name: "Versace", count: 87 },
  { id: "fendi", name: "Fendi", count: 76 },
  { id: "dior", name: "Dior", count: 65 },
  { id: "louis-vuitton", name: "Louis Vuitton", count: 54 },
  { id: "burberry", name: "Burberry", count: 43 },
  { id: "hermes", name: "Hermès", count: 38 },
  { id: "bottega-veneta", name: "Bottega Veneta", count: 32 },
  { id: "valentino", name: "Valentino", count: 28 },
  { id: "celine", name: "Celine", count: 25 },
  { id: "loro-piana", name: "Loro Piana", count: 22 },
  { id: "dolce-gabbana", name: "Dolce & Gabbana", count: 20 },
];

// Helper functions to filter products
export const getProductsByGender = (gender: "men" | "women" | "kids") => {
  return products.filter((product) => product.gender === gender);
};

export const getProductsByCategory = (category: string) => {
  return products.filter((product) => 
    product.category?.toLowerCase().includes(category.toLowerCase())
  );
};

export const getNewProducts = () => {
  return products.filter((product) => product.isNew);
};

export const getSaleProducts = () => {
  return products.filter((product) => product.salePrice);
};

export const getProductBySlug = (slug: string) => {
  return products.find((product) => product.slug === slug);
};
