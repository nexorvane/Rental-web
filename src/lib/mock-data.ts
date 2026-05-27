export type Listing = {
  id: string;
  title: string;
  category: string;
  pricePerDay: number;
  location: string;
  available: boolean;
  rating: number;
  reviews: number;
  image: string;
  owner: { name: string; joined: string; rating: number };
  description: string;
};

export const categories = [
  { name: "Electronics", count: 1284, icon: "Laptop" },
  { name: "Furniture", count: 642, icon: "Sofa" },
  { name: "Vehicles", count: 318, icon: "Car" },
  { name: "Tools", count: 905, icon: "Wrench" },
  { name: "Event Items", count: 472, icon: "PartyPopper" },
  { name: "Clothing", count: 256, icon: "Shirt" },
];

export const listings: Listing[] = [
  // ── ELECTRONICS ──────────────────────────────────────────────────────────
  {
    id: "1",
    title: "Sony A7 IV Mirrorless Camera",
    category: "Electronics",
    pricePerDay: 45,
    location: "Manhattan, NY",
    available: true,
    rating: 4.9,
    reviews: 128,
    image:
      "https://images.unsplash.com/photo-1616423642751-2371a3962635?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Alex Morgan", joined: "2022", rating: 4.95 },
    description:
      "Full-frame mirrorless camera with 33MP sensor, ideal for professional photo and video. Includes 24-70mm lens, two batteries, and 128GB SD card.",
  },
  {
    id: "2",
    title: "DJI Mavic 3 Pro Drone",
    category: "Electronics",
    pricePerDay: 60,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.8,
    reviews: 74,
    image:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Alex Morgan", joined: "2022", rating: 4.95 },
    description:
      "Flagship tri-camera drone system with 4K HDR video capture. Includes DJI RC controller and 3 intelligent batteries.",
  },
  {
    id: "3",
    title: 'Apple MacBook Pro 16" M3',
    category: "Electronics",
    pricePerDay: 70,
    location: "Queens, NY",
    available: false,
    rating: 5.0,
    reviews: 92,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Sarah Jenkins", joined: "2021", rating: 4.9 },
    description:
      "MacBook Pro 16-inch with M3 Max chip, 36GB RAM, and 1TB SSD. Ultimate performance for coding, design, or video editing.",
  },
  {
    id: "4",
    title: "Anker Nebula 4K Projector",
    category: "Electronics",
    pricePerDay: 35,
    location: "Manhattan, NY",
    available: true,
    rating: 4.7,
    reviews: 19,
    image:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Sarah Jenkins", joined: "2021", rating: 4.9 },
    description:
      "Smart portable projector with 4K UHD resolution, built-in Android TV, and premium audio drivers.",
  },
  {
    id: "5",
    title: "Sony WH-1000XM5 Headphones",
    category: "Electronics",
    pricePerDay: 15,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.9,
    reviews: 104,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Nora B.", joined: "2024", rating: 4.8 },
    description:
      "Industry-leading noise cancelling wireless headphones. Exceptional sound quality and 30-hour battery life.",
  },

  // ── FURNITURE ─────────────────────────────────────────────────────────────
  {
    id: "6",
    title: "Mid-Century Walnut Sofa",
    category: "Furniture",
    pricePerDay: 28,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.6,
    reviews: 64,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Priya Shah", joined: "2023", rating: 4.8 },
    description:
      "Solid walnut frame sofa with premium linen cushions. Perfect for staging, events, or commercial shoots.",
  },
  {
    id: "7",
    title: "Minimalist Oak Dining Table Set",
    category: "Furniture",
    pricePerDay: 40,
    location: "Manhattan, NY",
    available: true,
    rating: 4.8,
    reviews: 26,
    image:
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Priya Shah", joined: "2023", rating: 4.8 },
    description:
      "Solid white oak dining table with four matching chairs. Clean Scandinavian design lines, ideal for staging.",
  },
  {
    id: "8",
    title: "Ergonomic Herman Miller Aeron Chair",
    category: "Furniture",
    pricePerDay: 18,
    location: "Queens, NY",
    available: true,
    rating: 4.9,
    reviews: 147,
    image:
      "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80",
    owner: { name: "OfficeRent LLC", joined: "2020", rating: 4.7 },
    description:
      "Fully adjustable Herman Miller Aeron with PostureFit SL support and 8Z Pellicle mesh. Ideal for workspaces.",
  },
  {
    id: "9",
    title: "Vintage Leather Lounge Chair & Ottoman",
    category: "Furniture",
    pricePerDay: 35,
    location: "Manhattan, NY",
    available: false,
    rating: 4.7,
    reviews: 38,
    image:
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Nora B.", joined: "2024", rating: 4.8 },
    description:
      "Mid-century style top-grain leather lounge chair and matching ottoman. Adds immediate premium character to any space.",
  },
  {
    id: "10",
    title: "Industrial Steel & Wood Bookshelf",
    category: "Furniture",
    pricePerDay: 12,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.5,
    reviews: 14,
    image:
      "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Priya Shah", joined: "2023", rating: 4.8 },
    description:
      "5-tier bookshelf with high-strength carbon steel frame and natural wood planks. Perfect styling accessory.",
  },

  // ── VEHICLES ──────────────────────────────────────────────────────────────
  {
    id: "11",
    title: "Tesla Model 3 — Long Range",
    category: "Vehicles",
    pricePerDay: 89,
    location: "Manhattan, NY",
    available: true,
    rating: 4.9,
    reviews: 212,
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Daniel Reyes", joined: "2021", rating: 4.9 },
    description:
      "Long Range Tesla Model 3, autopilot included. Clean, fully charged, pickup or delivery available.",
  },
  {
    id: "12",
    title: "Jeep Wrangler Unlimited",
    category: "Vehicles",
    pricePerDay: 95,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.7,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Daniel Reyes", joined: "2021", rating: 4.9 },
    description:
      "4-door off-road SUV, removable hard top. Perfect for weekend getaways and scenic road trips.",
  },
  {
    id: "13",
    title: "BMW 3 Series Sedan",
    category: "Vehicles",
    pricePerDay: 80,
    location: "Queens, NY",
    available: true,
    rating: 4.8,
    reviews: 47,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Luxury Rides Co.", joined: "2022", rating: 4.8 },
    description:
      "Sporty, comfortable executive sedan. Full leather interior, modern navigation, and premium sound system.",
  },
  {
    id: "14",
    title: "Vespa Primavera 150 Scooter",
    category: "Vehicles",
    pricePerDay: 45,
    location: "Manhattan, NY",
    available: true,
    rating: 4.6,
    reviews: 32,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Jordan K.", joined: "2023", rating: 4.85 },
    description:
      "Classic Italian urban scooter. Easy to park, incredible fuel efficiency, includes two helmets.",
  },
  {
    id: "15",
    title: "Rad Power E-Bike (Utility)",
    category: "Vehicles",
    pricePerDay: 25,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.8,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77894?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Jordan K.", joined: "2023", rating: 4.85 },
    description:
      "Heavy-duty electric utility bike with front/rear racks, integrated headlights, and high-capacity battery.",
  },

  // ── TOOLS ─────────────────────────────────────────────────────────────────
  {
    id: "16",
    title: "DeWalt Cordless Drill Set",
    category: "Tools",
    pricePerDay: 12,
    location: "Queens, NY",
    available: true,
    rating: 4.9,
    reviews: 41,
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Marcus Lee", joined: "2022", rating: 4.7 },
    description:
      "20V MAX cordless drill and driver set with full masonry/wood bit kit, two batteries, and hard carrying case.",
  },
  {
    id: "17",
    title: "Bosch Professional Rotary Hammer",
    category: "Tools",
    pricePerDay: 20,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.7,
    reviews: 29,
    image:
      "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Marcus Lee", joined: "2022", rating: 4.7 },
    description:
      "Heavy-duty SDS-Plus rotary hammer drill for concrete, masonry, and chiseling applications.",
  },
  {
    id: "18",
    title: "Honda 2200W Portable Generator",
    category: "Tools",
    pricePerDay: 45,
    location: "Manhattan, NY",
    available: true,
    rating: 4.9,
    reviews: 67,
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Marcus Lee", joined: "2022", rating: 4.7 },
    description:
      "EU2200i super quiet portable inverter generator. Ideal for outdoor events, construction, and backup power.",
  },
  {
    id: "19",
    title: "Simpson 3200 PSI Pressure Washer",
    category: "Tools",
    pricePerDay: 30,
    location: "Queens, NY",
    available: false,
    rating: 4.6,
    reviews: 18,
    image:
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Queens Rental Depot", joined: "2023", rating: 4.65 },
    description:
      "Gas-powered pressure washer with OEM residential pump. Perfect for siding, driveways, and decks.",
  },
  {
    id: "20",
    title: "Makita 10-Inch Compound Miter Saw",
    category: "Tools",
    pricePerDay: 25,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.8,
    reviews: 22,
    image:
      "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Marcus Lee", joined: "2022", rating: 4.7 },
    description:
      "Dual-sliding compound miter saw with laser guide. Delivers precise crosscuts and miter cuts for woodworking.",
  },

  // ── EVENT ITEMS ───────────────────────────────────────────────────────────
  {
    id: "21",
    title: "Premium Wedding Photo Booth Kit",
    category: "Event Items",
    pricePerDay: 120,
    location: "Manhattan, NY",
    available: true,
    rating: 5.0,
    reviews: 44,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Eventify Co.", joined: "2020", rating: 4.9 },
    description:
      "Ring light photo booth with iPad stand, customizable print templates, and fun backdrop set included.",
  },
  {
    id: "22",
    title: "Professional JBL PA Sound System",
    category: "Event Items",
    pricePerDay: 75,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.8,
    reviews: 51,
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Eventify Co.", joined: "2020", rating: 4.9 },
    description:
      "Two JBL powered speakers, speaker stands, microphone, 8-channel mixer, and all audio cables.",
  },
  {
    id: "23",
    title: "Pop-up Canopy Tent 10x20",
    category: "Event Items",
    pricePerDay: 40,
    location: "Queens, NY",
    available: true,
    rating: 4.5,
    reviews: 13,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Queens Rental Depot", joined: "2023", rating: 4.65 },
    description:
      "Commercial grade folding tent. Water-resistant cover, powder-coated steel frame, and removable sidewalls.",
  },
  {
    id: "24",
    title: "Commercial Grade Chocolate Fountain",
    category: "Event Items",
    pricePerDay: 35,
    location: "Manhattan, NY",
    available: true,
    rating: 4.6,
    reviews: 17,
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Eventify Co.", joined: "2020", rating: 4.9 },
    description:
      "3-tier stainless steel chocolate fondue fountain. Runs quietly, perfect for weddings and corporate events.",
  },
  {
    id: "25",
    title: "Warm White Festoon String Lights (100ft)",
    category: "Event Items",
    pricePerDay: 15,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.9,
    reviews: 40,
    image:
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Nora B.", joined: "2024", rating: 4.8 },
    description:
      "Heavy duty outdoor string lights with S14 warm white LED bulbs and weather-resistant wire casing.",
  },

  // ── CLOTHING ──────────────────────────────────────────────────────────────
  {
    id: "26",
    title: "Designer Three-Piece Tweed Suit",
    category: "Clothing",
    pricePerDay: 75,
    location: "Manhattan, NY",
    available: true,
    rating: 5.0,
    reviews: 11,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Dapper Rentals", joined: "2022", rating: 4.9 },
    description:
      "Handcrafted wool-blend three-piece suit. Dark gray herringbone weave, tailored slim fit. Jacket 40R, pants 32W.",
  },
  {
    id: "27",
    title: "Elegant Silk Evening Gown",
    category: "Clothing",
    pricePerDay: 85,
    location: "Manhattan, NY",
    available: true,
    rating: 4.9,
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Couture Closet", joined: "2023", rating: 4.85 },
    description:
      "Floor-length pure mulberry silk evening gown in navy blue. Features an open back and delicate wrap shoulders.",
  },
  {
    id: "28",
    title: "Classic Burberry Trench Coat",
    category: "Clothing",
    pricePerDay: 40,
    location: "Brooklyn, NY",
    available: true,
    rating: 4.8,
    reviews: 35,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Dapper Rentals", joined: "2022", rating: 4.9 },
    description:
      "Double-breasted gabardine trench coat in signature honey shade. Water-resistant with iconic checked lining.",
  },
  {
    id: "29",
    title: "Vintage Chanel Quilted Handbag",
    category: "Clothing",
    pricePerDay: 65,
    location: "Queens, NY",
    available: false,
    rating: 4.7,
    reviews: 29,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Couture Closet", joined: "2023", rating: 4.85 },
    description:
      "Classic quilted caviar leather flap bag in black with gold hardware. Gently curated, pristine condition.",
  },
  {
    id: "30",
    title: "Premium Tuxedo Set with Accessories",
    category: "Clothing",
    pricePerDay: 90,
    location: "Manhattan, NY",
    available: true,
    rating: 4.9,
    reviews: 42,
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80",
    owner: { name: "Dapper Rentals", joined: "2022", rating: 4.9 },
    description:
      "Complete formal tuxedo set: satin-trimmed jacket, trousers, white dress shirt, bow tie, and cufflinks.",
  },
];

export const popularTags = [
  "Camera",
  "Drone",
  "Sofa",
  "Projector",
  "Tesla",
  "Drill",
  "Tent",
  "Speaker",
  "Suit",
  "Vespa",
];
