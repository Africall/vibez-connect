export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  rating: number;
  ordersThisWeek: number;
  isNew?: boolean;
  isPopular?: boolean;
  customizations?: {
    spiceLevels?: string[];
    proteins?: { name: string; price: number }[];
    sides?: { name: string; price: number }[];
  };
}

export interface Vendor {
  id: string;
  name: string;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  distance: string;
  deliveryTime: string;
  deliveryFee: number;
  isVerified: boolean;
  isLive: boolean;
  openHours: string;
  categories: string[];
  images: string[];
  menu: MenuItem[];
  certifications: string[];
  yearsInBusiness?: number;
  inEstate?: boolean;
}

export const vendors: Vendor[] = [
  {
    id: "traditional-stews",
    name: "Traditional Stews & Preparations",
    tagline: "Authentic Kenyan Home Cooking",
    description:
      "Authentic Kenyan food cooked with traditional methods passed down through generations. We source fresh ingredients daily from local farmers.",
    rating: 4.9,
    reviewCount: 234,
    distance: "200m",
    deliveryTime: "5-7 min",
    deliveryFee: 50,
    isVerified: true,
    isLive: true,
    openHours: "Mon-Sun, 7am-9pm",
    categories: ["Traditional", "Kenyan", "Home Cooking"],
    images: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    ],
    certifications: ["Hygiene Certified", "Food Safety Verified", "Top Rated Vendor 2024"],
    yearsInBusiness: 8,
    inEstate: true,
    menu: [
      {
        id: "githeri",
        name: "Githeri & Yellow Beans",
        description:
          "Traditional Kenyan mix of maize and beans, slow-cooked with love. Served with choice of stew.",
        price: 150,
        category: "Main Dishes",
        rating: 4.9,
        ordersThisWeek: 89,
        isPopular: true,
        customizations: {
          spiceLevels: ["Mild", "Medium", "Hot", "Extra Hot"],
          proteins: [
            { name: "Beef Stew", price: 80 },
            { name: "Chicken Stew", price: 100 },
            { name: "Fried Fish", price: 120 },
            { name: "Boiled Egg", price: 25 },
          ],
          sides: [
            { name: "Extra Sukuma Wiki", price: 30 },
            { name: "Avocado Slices", price: 40 },
            { name: "2 Chapati", price: 60 },
            { name: "Kachumbari Salad", price: 30 },
          ],
        },
      },
      {
        id: "njahe",
        name: "Njahe (Pigeon Peas)",
        description: "Slow-cooked pigeon peas with coconut milk. Served with soft chapati.",
        price: 180,
        category: "Main Dishes",
        rating: 4.8,
        ordersThisWeek: 67,
      },
      {
        id: "mukimo",
        name: "Mukimo & Beef Stew",
        description: "Mashed green peas, potatoes & maize. With tender beef stew.",
        price: 200,
        category: "Main Dishes",
        rating: 5.0,
        ordersThisWeek: 34,
        isNew: true,
      },
      {
        id: "irio",
        name: "Irio & Nyama Choma",
        description: "Green peas & corn mash with perfectly grilled goat meat.",
        price: 250,
        category: "Main Dishes",
        rating: 4.9,
        ordersThisWeek: 45,
      },
      {
        id: "ugali",
        name: "Ugali, Sukuma & Stew",
        description: "Classic combo. Maize meal, braised kale, your choice: beef, chicken, or fish stew.",
        price: 180,
        category: "Main Dishes",
        rating: 4.7,
        ordersThisWeek: 56,
      },
      {
        id: "feast",
        name: "Traditional Feast",
        description:
          "Perfect for hearty appetite: Githeri, Maharagwe, Nyama Fry, 2 Chapati, Sukuma Wiki",
        price: 350,
        category: "Combo Meals",
        rating: 4.9,
        ordersThisWeek: 28,
      },
      {
        id: "passion",
        name: "Fresh Passion Juice",
        description: "Made to order, no added sugar. 300ml or 500ml",
        price: 100,
        category: "Beverages",
        rating: 4.8,
        ordersThisWeek: 92,
      },
      {
        id: "mango",
        name: "Mango-Pineapple Blend",
        description: "Tropical refreshment",
        price: 120,
        category: "Beverages",
        rating: 4.7,
        ordersThisWeek: 67,
      },
    ],
  },
];

export const getVendorById = (id: string) => vendors.find((v) => v.id === id);
