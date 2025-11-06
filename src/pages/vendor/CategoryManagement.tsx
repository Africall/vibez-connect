import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, GripVertical, Layers, FolderTree } from 'lucide-react';
import { toast } from 'sonner';
import { VendorCategory, VendorSubcategory } from '@/types/database';
import { ErrorResponse } from '@/types/common';

interface CategoryManagementProps {
  vendorId: string;
  operationalCategory?: 'inventory' | 'service' | 'booking' | null;
}

// Classifications based on operational_category
const INVENTORY_CATEGORIES = [
  "Food & Drinks",
  "Groceries & Essentials",
  "Liquor Store",
  "Fashion & Clothing",
  "Electronics & Gadgets",
  "Pet Services",
  "Home & Garden",
  "Books & Stationery",
  "Baby & Kids",
  "Flowers & Gifts",
  "Agriculture & Farming"
] as const;

const SERVICE_CATEGORIES = [
  "Home Services",
  "Repairs & Maintenance",
  "Auto Services",
  "Utilities & Services",
  "Security Services",
  "Religious Services",
  "Creative Services",
  "Construction Services",
  "Waste & Recycling",
  "Professional Services",
  "Transport & Logistics"
] as const;

const BOOKING_CATEGORIES = [
  "Health & Wellness",
  "Beauty & Spa",
  "Fitness & Sports",
  "Education & Tutoring",
  "Events & Entertainment",
  "Accommodation",
  "Wedding Services",
  "Special Occasions"
] as const;

// 1. Full main categories (for fallback)
export const MAIN_CATEGORIES = [
  "Food & Drinks",
  "Groceries & Essentials",
  "Health & Wellness",
  "Beauty & Spa",
  "Auto Services",
  "Liquor Store",
  "Home Services",
  "Repairs & Maintenance",
  "Fashion & Clothing",
  "Electronics & Gadgets",
  "Fitness & Sports",
  "Education & Tutoring",
  "Events & Entertainment",
  "Professional Services",
  "Pet Services",
  "Home & Garden",
  "Books & Stationery",
  "Baby & Kids",
  "Transport & Logistics",
  "Accommodation",
  "Flowers & Gifts",
  "Utilities & Services",
  "Security Services",
  "Religious Services",
  "Creative Services",
  "Construction Services",
  "Agriculture & Farming",
  "Waste & Recycling",
  "Wedding Services",
  "Special Occasions",
] as const;


// Common subcategories for each main category
// 2. Subcategories per main category
export const SUBCATEGORY_OPTIONS: Record<string, string[]> = {
  "Food & Drinks": [
    "Githeri",
    "Fast Food",
    "Fresh Juice",
    "Restaurants",
    "Cafes & Coffee Shops",
    "Bakery & Pastries",
    "Traditional Food",
    "International Cuisine",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Japanese",
    "Lebanese",
    "Ethiopian",
    "Nigerian",
    "Pizza & Pasta",
    "Burgers & Sandwiches",
    "Chicken & Wings",
    "Seafood",
    "Vegetarian & Vegan",
    "Healthy Food & Salads",
    "Breakfast & Brunch",
    "Street Food",
    "BBQ & Grills",
    "Desserts & Ice Cream",
    "Juice Bar & Smoothies",
    "Tea & Coffee",
    "Alcoholic Beverages (Restaurant Only)",
    "Meal Prep & Catering",
  ],

  "Groceries & Essentials": [
    "Supermarkets",
    "Mini Marts",
    "Fresh Produce",
    "Fruits",
    "Vegetables",
    "Herbs & Spices",
    "Meat & Poultry",
    "Fish & Seafood",
    "Dairy & Eggs",
    "Bread & Bakery",
    "Cereals & Breakfast",
    "Canned & Packaged Foods",
    "Snacks & Confectionery",
    "Beverages & Drinks",
    "Cooking Ingredients",
    "Oils & Sauces",
    "Frozen Foods",
    "Organic & Health Foods",
    "Baby Food & Formula",
    "Pet Food & Supplies",
    "Household Cleaning",
    "Paper Products & Toiletries",
  ],

  "Health & Wellness": [
    "Pharmacies & Drugstores",
    "Medical Consultation",
    "General Practitioner",
    "Specialist Doctors",
    "Telemedicine",
    "Laboratory & Diagnostics",
    "Blood Tests",
    "X-Ray & Imaging",
    "COVID-19 Testing",
    "Hospitals & Clinics",
    "Dental Services",
    "Optical & Eye Care",
    "Physiotherapy",
    "Mental Health Services",
    "Counseling",
    "Therapy",
    "Psychiatry",
    "Nutrition & Dietetics",
    "Alternative Medicine",
    "Acupuncture",
    "Homeopathy",
    "Herbal Medicine",
    "Medical Equipment & Supplies",
    "First Aid Services",
    "Health Checkup Packages",
    "Vaccination Services",
    "Maternity Services",
  ],

  "Beauty & Spa": [
    "Hair Salons",
    "Haircuts & Styling",
    "Hair Coloring",
    "Hair Treatment",
    "Braiding & Extensions",
    "Dreadlocks",
    "Barber Services",
    "Nail Salons",
    "Manicure",
    "Pedicure",
    "Nail Art",
    "Gel & Acrylic Nails",
    "Spa Services",
    "Massage",
    "Facials",
    "Body Treatments",
    "Sauna & Steam",
    "Makeup Services",
    "Bridal Makeup",
    "Event Makeup",
    "Makeup Lessons",
    "Skin Care",
    "Facial Treatments",
    "Skin Analysis",
    "Anti-Aging",
    "Waxing & Threading",
    "Eyelash & Eyebrow Services",
    "Tattoo & Piercing",
    "Beauty Products & Cosmetics",
    "Men's Grooming",
    "Bridal Beauty Packages",
  ],

  "Auto Services": [
    "Car Wash & Detailing",
    "Exterior Wash",
    "Interior Cleaning",
    "Full Detailing",
    "Waxing & Polishing",
    "Auto Repair & Maintenance",
    "General Repairs",
    "Engine Services",
    "Brake Services",
    "Transmission Services",
    "Suspension & Steering",
    "Tire Services",
    "Tire Sales",
    "Tire Fitting",
    "Wheel Alignment",
    "Balancing",
    "Battery Services",
    "Battery Sales",
    "Battery Installation",
    "Jump Start",
    "Oil Change & Lubrication",
    "Auto Electrical",
    "Air Conditioning Services",
    "Car Parts & Accessories",
    "Vehicle Inspection",
    "Towing Services",
    "Windscreen Repair & Replacement",
    "Auto Body & Paint",
    "Car Rental",
  ],

  "Liquor Store": [
    "Beer",
    "Local Beer",
    "Imported Beer",
    "Craft Beer",
    "Wine",
    "Red Wine",
    "White Wine",
    "Rosé Wine",
    "Sparkling Wine",
    "Spirits",
    "Whiskey",
    "Vodka",
    "Gin",
    "Rum",
    "Tequila",
    "Brandy",
    "Cognac",
    "Liqueurs & Cocktails",
    "Champagne",
    "Traditional Drinks",
    "Mixers & Sodas",
    "Bar Accessories",
    "Ice & Garnishes",
    "Party Packages",
    "Gift Sets",
  ],

  "Home Services": [
    "Cleaning Services",
    "House Cleaning",
    "Deep Cleaning",
    "Move In/Out Cleaning",
    "Window Cleaning",
    "Carpet Cleaning",
    "Upholstery Cleaning",
    "Pest Control",
    "Laundry Services",
    "Wash & Fold",
    "Dry Cleaning",
    "Ironing",
    "Shoe Cleaning",
    "Plumbing Services",
    "Pipe Repairs",
    "Leak Fixing",
    "Drainage Services",
    "Water Heater Installation",
    "Bathroom Fitting",
    "Electrical Services",
    "Wiring & Installation",
    "Electrical Repairs",
    "Solar Installation",
    "Generator Services",
    "Carpentry & Furniture",
    "Furniture Assembly",
    "Custom Furniture",
    "Repairs",
    "Painting & Decoration",
    "Gardening & Landscaping",
    "Lawn Mowing",
    "Garden Design",
    "Tree Trimming",
    "Appliance Repair",
    "Handyman Services",
    "Security Systems Installation",
    "Satellite & TV Installation",
    "Home Renovation",
    "Moving & Relocation Services",
    "Fumigation Services",
  ],

  "Repairs & Maintenance": [
    "Electronics Repair",
    "Phone Repair",
    "Laptop Repair",
    "Tablet Repair",
    "Computer Repair",
    "Appliance Repair",
    "Washing Machine",
    "Refrigerator",
    "Microwave",
    "Oven",
    "Air Conditioner",
    "Furniture Repair",
    "Shoe Repair",
    "Watch Repair",
    "Jewelry Repair",
    "Bag & Luggage Repair",
    "Lock & Key Services",
    "Bicycle Repair",
    "Musical Instrument Repair",
    "Sports Equipment Repair",
    "Home Equipment Repair",
  ],

  "Fashion & Clothing": [
    "Men's Clothing",
    "Casual Wear",
    "Formal Wear",
    "Sportswear",
    "Underwear & Socks",
    "Suits & Blazers",
    "Women's Clothing",
    "Dresses",
    "Tops & Blouses",
    "Pants & Skirts",
    "Activewear",
    "Lingerie",
    "Plus Size",
    "Children's Clothing",
    "Boys",
    "Girls",
    "Baby Clothes",
    "Shoes & Footwear",
    "Men's Shoes",
    "Women's Shoes",
    "Children's Shoes",
    "Sports Shoes",
    "Sandals & Slippers",
    "Accessories",
    "Bags & Handbags",
    "Belts",
    "Hats & Caps",
    "Scarves",
    "Jewelry",
    "Watches",
    "Traditional Wear",
    "Wedding & Bridal",
    "Uniforms",
    "Fabrics & Textiles",
    "Tailoring & Alterations",
  ],

  "Electronics & Gadgets": [
    "Mobile Phones & Accessories",
    "Smartphones",
    "Feature Phones",
    "Phone Cases",
    "Screen Protectors",
    "Chargers & Cables",
    "Power Banks",
    "Computers & Laptops",
    "Desktop Computers",
    "Laptops",
    "Tablets",
    "Computer Accessories",
    "Audio & Video",
    "Headphones & Earphones",
    "Speakers",
    "Microphones",
    "Cameras",
    "Projectors",
    "Home Electronics",
    "TVs",
    "Home Theater Systems",
    "DVD Players",
    "Gaming Consoles",
    "Small Electronics",
    "Smartwatches",
    "Fitness Trackers",
    "E-Readers",
    "Networking Equipment",
    "Routers",
    "Modems",
    "WiFi Extenders",
    "Office Electronics",
    "Printers",
    "Scanners",
    "Photocopiers",
    "Solar & Power Solutions",
  ],

  "Groceries": [
    // keep for backward compatibility with old code
    "Supermarkets",
    "Mini Marts",
    "Fresh Produce",
    "Fruits",
    "Vegetables",
    "Herbs & Spices",
    "Meat & Poultry",
    "Fish & Seafood",
    "Dairy & Eggs",
    "Bread & Bakery",
    "Cereals & Breakfast",
    "Canned & Packaged Foods",
    "Snacks & Confectionery",
    "Beverages & Drinks",
    "Cooking Ingredients",
    "Oils & Sauces",
    "Frozen Foods",
    "Organic & Health Foods",
    "Baby Food & Formula",
    "Pet Food & Supplies",
    "Household Cleaning",
    "Paper Products & Toiletries",
  ],

  "Fitness & Sports": [
    "Gyms & Fitness Centers",
    "Personal Training",
    "Yoga Classes",
    "Pilates",
    "Zumba & Dance",
    "CrossFit",
    "Martial Arts",
    "Karate",
    "Taekwondo",
    "Boxing",
    "Kickboxing",
    "Swimming Pools & Lessons",
    "Sports Coaching",
    "Football",
    "Basketball",
    "Tennis",
    "Badminton",
    "Volleyball",
    "Sports Equipment Sales",
    "Nutrition & Supplements",
    "Massage & Recovery",
    "Sports Medicine",
  ],

  "Education & Tutoring": [
    "Private Tutoring",
    "Primary School",
    "Secondary School",
    "College/University",
    "Subject-Specific Tutoring",
    "Mathematics",
    "Science",
    "Languages",
    "Computer Science",
    "Music Lessons",
    "Piano",
    "Guitar",
    "Drums",
    "Violin",
    "Voice Training",
    "Art & Craft Classes",
    "Dance Classes",
    "Driving School",
    "Language Classes",
    "English",
    "French",
    "Spanish",
    "Swahili",
    "German",
    "Chinese",
    "Computer Training",
    "Basic Computer Skills",
    "Programming",
    "Graphic Design",
    "Digital Marketing",
    "Professional Development",
    "Exam Preparation",
    "KCPE",
    "KCSE",
    "SAT/ACT",
    "IELTS/TOEFL",
    "Daycare & Preschool",
  ],

  "Events & Entertainment": [
    "Event Planning",
    "Wedding Planning",
    "Birthday Parties",
    "Corporate Events",
    "Baby Showers",
    "Graduations",
    "Catering Services",
    "Photography & Videography",
    "Wedding Photography",
    "Event Photography",
    "Studio Photography",
    "Video Production",
    "Entertainment",
    "DJs",
    "Live Bands",
    "MCs & Hosts",
    "Comedians",
    "Dancers",
    "Magicians",
    "Venue Rental",
    "Event Halls",
    "Gardens",
    "Conference Rooms",
    "Decoration & Styling",
    "Party Supplies",
    "Balloons",
    "Banners",
    "Party Favors",
    "Rentals",
    "Chairs & Tables",
    "Tents & Canopies",
    "Sound Systems",
    "Lighting",
    "Generators",
    "Bouncing Castles",
  ],

  "Professional Services": [
    "Legal Services",
    "Lawyers",
    "Notary Services",
    "Legal Consultation",
    "Accounting & Finance",
    "Bookkeeping",
    "Tax Services",
    "Auditing",
    "Financial Planning",
    "Real Estate Services",
    "Property Sales",
    "Rentals",
    "Property Management",
    "Valuation",
    "Insurance Services",
    "Marketing & Advertising",
    "Digital Marketing",
    "Social Media Management",
    "Graphic Design",
    "Content Creation",
    "IT Services",
    "Software Development",
    "Website Design",
    "IT Support",
    "Network Setup",
    "Consulting Services",
    "Business Consulting",
    "HR Consulting",
    "Management Consulting",
    "Architecture & Engineering",
    "Printing Services",
    "Business Cards",
    "Flyers & Brochures",
    "Banners",
    "T-Shirt Printing",
    "Translation Services",
    "Photography Studios",
    "Video Production",
  ],

  "Pet Services": [
    "Pet Shops",
    "Dogs",
    "Cats",
    "Birds",
    "Fish",
    "Small Pets",
    "Pet Food & Supplies",
    "Dog Food",
    "Cat Food",
    "Bird Food",
    "Fish Food",
    "Pet Accessories",
    "Veterinary Services",
    "Checkups",
    "Vaccinations",
    "Surgery",
    "Emergency Care",
    "Pet Grooming",
    "Bathing",
    "Haircuts",
    "Nail Trimming",
    "Pet Training",
    "Obedience Training",
    "Behavior Training",
    "Pet Sitting & Boarding",
    "Dog Walking",
    "Pet Photography",
  ],

  "Home & Garden": [
    "Furniture Stores",
    "Living Room",
    "Bedroom",
    "Dining Room",
    "Office Furniture",
    "Outdoor Furniture",
    "Home Decor",
    "Curtains & Blinds",
    "Rugs & Carpets",
    "Wall Art",
    "Lighting",
    "Mirrors",
    "Kitchenware",
    "Cookware",
    "Utensils",
    "Small Appliances",
    "Bedding & Linens",
    "Hardware Stores",
    "Tools",
    "Building Materials",
    "Paint & Supplies",
    "Garden Supplies",
    "Plants & Seeds",
    "Soil & Fertilizers",
    "Garden Tools",
    "Pots & Planters",
    "Outdoor & Patio",
  ],

  "Books & Stationery": [
    "Books",
    "Fiction",
    "Non-Fiction",
    "Academic Books",
    "Children's Books",
    "Comics & Magazines",
    "School Supplies",
    "Notebooks",
    "Pens & Pencils",
    "Backpacks",
    "Calculators",
    "Office Supplies",
    "Paper Products",
    "Filing & Storage",
    "Desk Accessories",
    "Art Supplies",
    "Drawing Materials",
    "Paints & Brushes",
    "Craft Supplies",
    "Cards & Gift Wrap",
  ],

  "Baby & Kids": [
    "Baby Clothing",
    "Newborn",
    "Infant",
    "Toddler",
    "Baby Care Products",
    "Diapers",
    "Wipes",
    "Bath Products",
    "Lotions & Creams",
    "Baby Food & Formula",
    "Baby Gear",
    "Strollers",
    "Car Seats",
    "Baby Carriers",
    "Cribs & Beds",
    "Toys & Games",
    "Educational Toys",
    "Action Figures",
    "Dolls",
    "Board Games",
    "Outdoor Toys",
    "Kids Furniture",
    "Baby Photography",
    "Birthday Party Services",
  ],

  "Transport & Logistics": [
    "Taxi & Ride Hailing",
    "Motorcycle Taxi (Boda Boda)",
    "Car Rental",
    "Self-Drive",
    "With Driver",
    "Moving & Relocation",
    "Courier Services",
    "Same Day Delivery",
    "Express Delivery",
    "International Shipping",
    "Freight & Cargo",
    "Truck Rental",
    "Airport Transfer",
    "Chauffeur Services",
    "Bus & Van Hire",
  ],

  "Accommodation": [
    "Hotels",
    "Budget Hotels",
    "Mid-Range Hotels",
    "Luxury Hotels",
    "Guest Houses",
    "Airbnb & Short-Term Rentals",
    "Serviced Apartments",
    "Hostels",
    "Lodges & Camps",
    "Bed & Breakfast",
  ],

  "Flowers & Gifts": [
    "Flower Shops",
    "Fresh Flowers",
    "Bouquets",
    "Arrangements",
    "Plants",
    "Gift Shops",
    "Birthday Gifts",
    "Wedding Gifts",
    "Corporate Gifts",
    "Personalized Gifts",
    "Balloon Decoration",
    "Gift Baskets",
    "Greeting Cards",
  ],

  "Utilities & Services": [
    "Mobile Money Services",
    "M-Pesa",
    "Airtel Money",
    "Bill Payment Services",
    "Airtime & Data Bundles",
    "Water Delivery",
    "Gas Delivery",
    "LPG",
    "Cooking Gas",
    "Generator Services",
    "Solar Installation",
    "Satellite TV Services",
  ],

  "Security Services": [
    "Security Guards",
    "CCTV Installation",
    "Alarm Systems",
    "Access Control Systems",
    "Security Consultation",
    "Bodyguard Services",
    "K9 Security",
  ],

  "Religious Services": [
    "Churches",
    "Mosques",
    "Temples",
    "Prayer Services",
    "Religious Education",
    "Counseling Services",
  ],

  "Creative Services": [
    "Graphic Design",
    "Web Design",
    "Video Editing",
    "Animation",
    "Content Writing",
    "Voice Over Services",
    "Illustration",
    "3D Design",
  ],

  "Construction Services": [
    "General Contractors",
    "Masonry",
    "Roofing",
    "Flooring",
    "Tiling",
    "Painting",
    "Welding & Fabrication",
    "Demolition Services",
  ],

  "Agriculture & Farming": [
    "Fresh Farm Produce",
    "Seeds & Seedlings",
    "Fertilizers & Pesticides",
    "Farm Equipment",
    "Livestock & Poultry",
    "Agricultural Consultation",
    "Irrigation Services",
  ],

  "Waste & Recycling": [
    "Garbage Collection",
    "Recycling Services",
    "Waste Disposal",
    "Septic Tank Services",
    "E-Waste Collection",
  ],

  "Wedding Services": [
    "Wedding Planning",
    "Bridal Shops",
    "Wedding Dresses",
    "Bridesmaid Dresses",
    "Accessories",
    "Men's Formalwear",
    "Wedding Cakes",
    "Wedding Catering",
    "Wedding Photography & Video",
    "Wedding Venues",
    "Wedding Decoration",
    "Wedding Flowers",
    "Wedding Entertainment",
    "Wedding Transportation",
    "Honeymoon Planning",
    "Wedding Invitations",
  ],

  "Special Occasions": [
    "Birthday Parties",
    "Anniversary Celebrations",
    "Baby Showers",
    "Graduation Parties",
    "Retirement Parties",
    "Themed Parties",
    "Corporate Events",
    "Team Building",
  ],
};


export default function CategoryManagement({ vendorId, operationalCategory }: CategoryManagementProps) {
  const [categories, setCategories] = useState<VendorCategory[]>([]);
  const [subcategories, setSubcategories] = useState<VendorSubcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [subcategoryDialogOpen, setSubcategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<VendorCategory | null>(null);
  const [editingSubcategory, setEditingSubcategory] = useState<VendorSubcategory | null>(null);
  const [selectedCategoryForSub, setSelectedCategoryForSub] = useState<string | null>(null);
  const [fetchedOperationalCategory, setFetchedOperationalCategory] = useState<'inventory' | 'service' | 'booking' | null>(null);

  const [categoryForm, setCategoryForm] = useState({
    name: '',
  });

  const [subcategoryForm, setSubcategoryForm] = useState({
    name: '',
  });
  
  const [selectedParentCategory, setSelectedParentCategory] = useState<string>('');

  const fetchCategoriesAndSubcategories = useCallback(async () => {
    try {
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('vendor_categories')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('display_order', { ascending: true });

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData || []);

      const { data: subcategoriesData, error: subcategoriesError } = await supabase
        .from('vendor_subcategories')
        .select('*')
        .eq('vendor_id', vendorId)
        .order('display_order', { ascending: true });

      if (subcategoriesError) throw subcategoriesError;
      setSubcategories(subcategoriesData || []);
    } catch (error) {
      const err = error as ErrorResponse;
      console.error('Error fetching categories and subcategories:', err);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  }, [vendorId]);

  const fetchVendorProfile = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('vendor_profiles')
        .select('operational_category')
        .eq('id', vendorId)
        .single();

      if (error) throw error;

      setFetchedOperationalCategory(data?.operational_category || null);
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      console.error('Error fetching vendor profile:', err);
      toast.error('Failed to load vendor profile');
      setLoading(false);
    }
  }, [vendorId, fetchCategoriesAndSubcategories]);

  useEffect(() => {
    if (vendorId) {
      fetchVendorProfile();
    }
  }, [vendorId, fetchVendorProfile]);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const slug = generateSlug(categoryForm.name);
      const displayOrder = editingCategory?.display_order ?? categories.length + 1;

      const categoryData = {
        vendor_id: vendorId,
        name: categoryForm.name,
        slug,
        description: null,
        icon: null,
        display_order: displayOrder,
        is_active: true,
      };

      if (editingCategory) {
        const { error } = await supabase
          .from('vendor_categories')
          .update(categoryData)
          .eq('id', editingCategory.id);

        if (error) throw error;
        toast.success('Category updated successfully');
      } else {
        const { error } = await supabase
          .from('vendor_categories')
          .insert([categoryData]);

        if (error) throw error;
        toast.success('Category created successfully');
      }

      setCategoryDialogOpen(false);
      resetCategoryForm();
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      toast.error('Failed to save category', {
        description: err.message,
      });
    }
  };

  const handleSubcategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCategoryForSub) {
      toast.error('Please select a category');
      return;
    }

    try {
      const slug = generateSlug(subcategoryForm.name);
      const categorySubcategories = subcategories.filter(s => s.category_id === selectedCategoryForSub);
      const displayOrder = editingSubcategory?.display_order ?? categorySubcategories.length + 1;

      const subcategoryData = {
        vendor_id: vendorId,
        category_id: selectedCategoryForSub,
        name: subcategoryForm.name,
        slug,
        description: null,
        display_order: displayOrder,
        is_active: true,
      };

      if (editingSubcategory) {
        const { error } = await supabase
          .from('vendor_subcategories')
          .update(subcategoryData)
          .eq('id', editingSubcategory.id);

        if (error) throw error;
        toast.success('Subcategory updated successfully');
      } else {
        const { error } = await supabase
          .from('vendor_subcategories')
          .insert([subcategoryData]);

        if (error) throw error;
        toast.success('Subcategory created successfully');
      }

      setSubcategoryDialogOpen(false);
      resetSubcategoryForm();
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      toast.error('Failed to save subcategory', {
        description: err.message,
      });
    }
  };

  const toggleCategoryStatus = async (category: VendorCategory) => {
    try {
      const { error } = await supabase
        .from('vendor_categories')
        .update({ is_active: !category.is_active })
        .eq('id', category.id);

      if (error) throw error;
      toast.success(`Category ${!category.is_active ? 'activated' : 'deactivated'}`);
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      console.error('Failed to update category:', err);
      toast.error('Failed to update category');
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('Are you sure? This will also delete all products in this category.')) return;

    try {
      const { error } = await supabase
        .from('vendor_categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Category deleted');
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      console.error('Failed to delete category:', err);
      toast.error('Failed to delete category');
    }
  };

  const deleteSubcategory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this subcategory?')) return;

    try {
      const { error } = await supabase
        .from('vendor_subcategories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Subcategory deleted');
      fetchCategoriesAndSubcategories();
    } catch (error) {
      const err = error as ErrorResponse;
      console.error('Failed to delete subcategory:', err);
      toast.error('Failed to delete subcategory');
    }
  };

  const openEditCategoryDialog = (category: VendorCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
    });
    setCategoryDialogOpen(true);
  };

  const openEditSubcategoryDialog = (subcategory: VendorSubcategory) => {
    setEditingSubcategory(subcategory);
    setSelectedCategoryForSub(subcategory.category_id);
    setSubcategoryForm({
      name: subcategory.name,
    });
    setSubcategoryDialogOpen(true);
  };

  const openAddSubcategoryDialog = (categoryId: string) => {
    setSelectedCategoryForSub(categoryId);
    const selectedCat = categories.find(c => c.id === categoryId);
    setSelectedParentCategory(selectedCat?.name || '');
    setSubcategoryDialogOpen(true);
  };

  const resetCategoryForm = () => {
    setEditingCategory(null);
    setCategoryForm({ name: '' });
  };

  const resetSubcategoryForm = () => {
    setEditingSubcategory(null);
    setSelectedCategoryForSub(null);
    setSelectedParentCategory('');
    setSubcategoryForm({ name: '' });
  };
  
  const getAvailableCategories = () => {
    // Use fetchedOperationalCategory from database, fallback to prop
    const opCategory = fetchedOperationalCategory || operationalCategory;
    
    if (opCategory === 'inventory') {
      return INVENTORY_CATEGORIES;
    } else if (opCategory === 'service') {
      return SERVICE_CATEGORIES;
    } else if (opCategory === 'booking') {
      return BOOKING_CATEGORIES;
    } else {
      return MAIN_CATEGORIES; // fallback for all categories
    }
  };

  const getSubcategoryOptions = () => {
    if (!selectedParentCategory) return [];
    return SUBCATEGORY_OPTIONS[selectedParentCategory] || [];
  };

  if (loading) {
    return <div className="text-center py-8">Loading categories...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Layers className="h-6 w-6" />
            Category Management
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Set up your product categories before adding products
          </p>
        </div>
        <Button onClick={() => setCategoryDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>

      {categories.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Layers className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Categories Yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first product category to organize your offerings.
              <br />
              Select from categories like "Food & Drinks", "Beauty & Spa", etc.
            </p>
            <Button onClick={() => setCategoryDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Category
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {categories.map((category) => {
            const categorySubs = subcategories.filter(s => s.category_id === category.id);
            return (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <GripVertical className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {category.name}
                          <Badge variant={category.is_active ? 'default' : 'secondary'}>
                            {category.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </CardTitle>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openAddSubcategoryDialog(category.id)}
                      >
                        <FolderTree className="h-4 w-4 mr-1" />
                        Add Subcategory
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditCategoryDialog(category)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleCategoryStatus(category)}
                      >
                        {category.is_active ? 'Disable' : 'Enable'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteCategory(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {categorySubs.length > 0 && (
                  <CardContent>
                    <p className="text-sm font-medium mb-2">Subcategories:</p>
                    <div className="flex flex-wrap gap-2">
                      {categorySubs.map((sub) => (
                        <Badge
                          key={sub.id}
                          variant="outline"
                          className="flex items-center gap-2 py-1 px-3"
                        >
                          {sub.name}
                          <button
                            onClick={() => openEditSubcategoryDialog(sub)}
                            className="hover:text-primary"
                          >
                            <Edit className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => deleteSubcategory(sub.id)}
                            className="hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Category Dialog */}
      <Dialog open={categoryDialogOpen} onOpenChange={(open) => {
        setCategoryDialogOpen(open);
        if (!open) resetCategoryForm();
      }}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? 'Edit Category' : 'Select Your Business Category'}
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              Choose the category that best represents your business. This is how customers will find you.
            </p>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Available Categories</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {(() => {
                  const categoryImages: Record<string, string> = {
                    'Food & Drinks': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
                    'Shopping': 'https://images.unsplash.com/photo-1543423924-b9f161af87e4?w=400&h=300&fit=crop',
                    'Groceries & Essentials': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop',
                    'Health & Wellness': 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop',
                    'Beauty & Spa': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
                    'Home Services': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop',
                    'Transport & Car': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop',
                    'Living Essentials': 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
                    'Special Occasions': 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=300&fit=crop',
                    'Liquor Store': 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&h=300&fit=crop',
                    'Auto Services': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
                    'Repairs & Maintenance': 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
                    'Fashion & Clothing': 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
                  };

                  return getAvailableCategories().map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryForm({ name: cat })}
                      className={`relative overflow-hidden rounded-lg border-2 transition-all hover:scale-105 ${
                        categoryForm.name === cat 
                          ? 'border-primary ring-2 ring-primary' 
                          : 'border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      {/* Splash Image */}
                      <div className="relative h-24 overflow-hidden">
                        <img
                          src={categoryImages[cat] || 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop'}
                          alt={cat}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      </div>
                      
                      {/* Category Name */}
                      <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
                        <p className="text-xs font-semibold text-center leading-tight">{cat}</p>
                      </div>

                      {/* Selected Checkmark */}
                      {categoryForm.name === cat && (
                        <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ));
                })()}
              </div>
              {!categoryForm.name && (
                <p className="text-xs text-muted-foreground mt-2">
                  Click on a category card above to select it
                </p>
              )}
              {categoryForm.name && (
                <p className="text-xs text-primary font-medium mt-2">
                  Selected: {categoryForm.name}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={!categoryForm.name}>
              {editingCategory ? 'Update Category' : 'Add This Category'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Subcategory Dialog */}
      <Dialog open={subcategoryDialogOpen} onOpenChange={(open) => {
        setSubcategoryDialogOpen(open);
        if (!open) resetSubcategoryForm();
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSubcategory ? 'Edit Subcategory' : 'Add New Subcategory'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubcategorySubmit} className="space-y-4">
            {!editingSubcategory && (
              <div className="space-y-2">
                <Label htmlFor="sub-category">Parent Category *</Label>
                <select
                  id="sub-category"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={selectedCategoryForSub || ''}
                  onChange={(e) => {
                    setSelectedCategoryForSub(e.target.value);
                    const selectedCat = categories.find(c => c.id === e.target.value);
                    setSelectedParentCategory(selectedCat?.name || '');
                    setSubcategoryForm({ name: '' });
                  }}
                  required
                >
                  <option value="">Select parent category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            {selectedCategoryForSub && (
              <div className="space-y-2">
                <Label htmlFor="sub-name">Subcategory *</Label>
                <select
                  id="sub-name"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={subcategoryForm.name}
                  onChange={(e) => setSubcategoryForm({ name: e.target.value })}
                  required
                >
                  <option value="">Select subcategory</option>
                  {getSubcategoryOptions().map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-muted-foreground">
                  Select from common subcategory options
                </p>
              </div>
            )}
            <Button type="submit" className="w-full">
              {editingSubcategory ? 'Update Subcategory' : 'Create Subcategory'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
