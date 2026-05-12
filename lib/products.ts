export type Product = {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  price: number;
  sku: string;
  category: string;
};

export const products: Product[] = [
  {
    id: "CTH-WHT-001",
    name: "Signature Pink Cotton Tee",
    shortDesc: "Essential everyday pink tee.",
    fullDesc: "Crafted from 100% combed organic cotton, this classic tee offers a breathable, relaxed fit. Pre-shrunk and exceptionally durable, it serves as the perfect minimalist base layer.",
    price: 28.00,
    sku: "CTH-WHT-001",
    category: "Women's Basics"
  },
  {
    id: "CTH-DRS-002",
    name: "Midnight Navy Wrap Dress",
    shortDesc: "Flattering mid-length wrap dress.",
    fullDesc: "Made from flowy, lightweight chiffon, this dress features a universally flattering wrap silhouette, an adjustable waist tie, and a subtle V-neckline. Perfect for office wear or evening dinners.",
    price: 72.00,
    sku: "CTH-DRS-002",
    category: "Women's Dresses"
  },
  {
    id: "CTH-DNM-003",
    name: "Classic Straight-Leg Denim",
    shortDesc: "Vintage wash structured jeans.",
    fullDesc: "Premium high-waisted jeans offering comfortable stretch while retaining their shape. Designed with classic five-pocket styling and a timeless vintage blue wash.",
    price: 85.00,
    sku: "CTH-DNM-003",
    category: "Bottoms"
  },
  {
    id: "CTH-SHR-004",
    name: "Men's Crisp Oxford Shirt",
    shortDesc: "Versatile long-sleeve Oxford.",
    fullDesc: "Expertly tailored for a smart-casual aesthetic. Features a classic button-down collar, a single chest pocket, and a specialized wrinkle-resistant finish for effortless care.",
    price: 60.00,
    sku: "CTH-SHR-004",
    category: "Men's Wear"
  },
  {
    id: "CTH-KNT-005",
    name: "Chunky Knit Cardigan",
    shortDesc: "Oversized cozy wool-blend sweater.",
    fullDesc: "Wrap yourself in ultimate comfort with our signature oversized cardigan. Features deep side pockets, a heavy gauge knit, and durable tortoiseshell buttons.",
    price: 95.00,
    sku: "CTH-KNT-005",
    category: "Outerwear"
  },
  {
    id: "CTH-ACC-006",
    name: "Sleek Leather Waist Belt",
    shortDesc: "Black leather belt with gold hardware.",
    fullDesc: "A minimalist, genuine leather belt designed to cinch your waist or secure your favorite denim. Finished with a brushed-gold rectangular buckle for a touch of elegance.",
    price: 35.00,
    sku: "CTH-ACC-006",
    category: "Accessories"
  },
  {
    id: "CTH-ATH-007",
    name: "Premium Athleisure Joggers",
    shortDesc: "Tapered, ultra-soft sweatpants.",
    fullDesc: "Designed for both active days and lounging. These joggers feature an elastic drawstring waist, deep pockets, and a modern tapered ankle.",
    price: 50.00,
    sku: "CTH-ATH-007",
    category: "Activewear"
  },
  {
    id: "CTH-TOP-008",
    name: "Mulberry Silk Camisole",
    shortDesc: "Elegant V-neck silk top.",
    fullDesc: "Add luxury to your daily rotation with this 100% pure mulberry silk cami. Features delicate adjustable spaghetti straps and a gentle, flattering drape.",
    price: 45.00,
    sku: "CTH-TOP-008",
    category: "Women's Tops"
  },
  {
    id: "CTH-BAG-009",
    name: "Canvas Weekend Getaway Tote",
    shortDesc: "Durable, spacious travel bag.",
    fullDesc: "Your reliable weekend companion. This heavy-duty canvas tote features reinforced shoulder straps, a water-resistant interior lining, and ample space for essentials.",
    price: 65.00,
    sku: "CTH-BAG-009",
    category: "Accessories"
  },
  {
    id: "CTH-OUT-010",
    name: "Tailored Linen Summer Blazer",
    shortDesc: "Breathable, lightweight blazer.",
    fullDesc: "An unlined, highly breathable blazer crafted from pure linen. Features a modern tailored fit, classic notch lapels, and double back vents for comfort.",
    price: 120.00,
    sku: "CTH-OUT-010",
    category: "Outerwear"
  },
  {
    id: "CTH-SKT-011",
    name: "Ribbed Knit Midi Skirt",
    shortDesc: "Form-fitting stretch midi skirt.",
    fullDesc: "A versatile, high-waisted ribbed skirt that hugs your curves comfortably. Side slit detail allows for easy movement and a modern aesthetic.",
    price: 48.00,
    sku: "CTH-SKT-011",
    category: "Bottoms"
  },
  {
    id: "CTH-CHN-012",
    name: "Men's Essential Chinos",
    shortDesc: "Slim-fit stretch cotton trousers.",
    fullDesc: "The ultimate everyday pant for the modern man. Made with a hint of elastane for stretch, featuring a flat front and a clean, slim silhouette.",
    price: 55.00,
    sku: "CTH-CHN-012",
    category: "Men's Wear"
  },
  {
    id: "CTH-ACC-013",
    name: "Blush Pink Beanie",
    shortDesc: "Soft knit winter hat.",
    fullDesc: "Keep warm in style with this ribbed knit beanie in our signature Attan Asia pink. Made from a hypoallergenic acrylic blend that won't itch.",
    price: 22.00,
    sku: "CTH-ACC-013",
    category: "Accessories"
  },
  {
    id: "CTH-OUT-014",
    name: "Oversized Denim Jacket",
    shortDesc: "Vintage-inspired trucker jacket.",
    fullDesc: "A timeless wardrobe staple. This durable denim jacket features an oversized fit perfect for layering, branded metallic buttons, and dual chest pockets.",
    price: 90.00,
    sku: "CTH-OUT-014",
    category: "Outerwear"
  },
  {
    id: "CTH-DRS-015",
    name: "Satin Slip Dress",
    shortDesc: "Elegant cowl-neck evening dress.",
    fullDesc: "Channel effortless glamour in this sleek satin slip dress. Features a delicate cowl neckline and a bias cut that drapes beautifully across the body.",
    price: 88.00,
    sku: "CTH-DRS-015",
    category: "Women's Dresses"
  }
];