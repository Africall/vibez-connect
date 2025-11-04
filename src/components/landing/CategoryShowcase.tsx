import { Link } from "react-router-dom";
import { UtensilsCrossed, ShoppingBag, Sparkles, Car, Wine, Heart, Pill, Home, Wrench, Leaf, Briefcase, GraduationCap, Calendar, Users, Building, Truck, MapPin, Gift, Zap, Shield, Church, Palette, Hammer, Tractor, Recycle, HeartHandshake, PartyPopper } from "lucide-react";
import { Card } from "@/components/ui/card";
import { MAIN_CATEGORIES, SUBCATEGORY_OPTIONS } from "@/pages/vendor/CategoryManagement";

export const CategoryShowcase = () => {
  const getIconForCategory = (categoryName: string) => {
    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
      "Food & Drinks": UtensilsCrossed,
      "Groceries & Essentials": ShoppingBag,
      "Health & Wellness": Pill,
      "Beauty & Spa": Sparkles,
      "Auto Services": Car,
      "Liquor Store": Wine,
      "Home Services": Home,
      "Repairs & Maintenance": Wrench,
      "Fashion & Clothing": Heart,
      "Electronics & Gadgets": Zap,
      "Fitness & Sports": Heart,
      "Education & Tutoring": GraduationCap,
      "Events & Entertainment": Calendar,
      "Professional Services": Briefcase,
      "Pet Services": Heart,
      "Home & Garden": Leaf,
      "Books & Stationery": GraduationCap,
      "Baby & Kids": Heart,
      "Transport & Logistics": Truck,
      "Accommodation": Building,
      "Flowers & Gifts": Gift,
      "Utilities & Services": Zap,
      "Security Services": Shield,
      "Religious Services": Church,
      "Creative Services": Palette,
      "Construction Services": Hammer,
      "Agriculture & Farming": Tractor,
      "Waste & Recycling": Recycle,
      "Wedding Services": HeartHandshake,
      "Special Occasions": PartyPopper,
    };
    return iconMap[categoryName] || ShoppingBag;
  };

  const getExamplesForCategory = (categoryName: string) => {
    const subcategories = SUBCATEGORY_OPTIONS[categoryName] || [];
    if (subcategories.length >= 3) {
      return subcategories.slice(0, 3).join(", ");
    } else if (subcategories.length > 0) {
      return subcategories.join(", ");
    }
    return "Various services";
  };

  const categories = MAIN_CATEGORIES.slice(0, 9).map((categoryName, index) => {
    const IconComponent = getIconForCategory(categoryName);
    // Special handling for Food & Drinks - use old hardcoded examples
    const examples = categoryName === "Food & Drinks"
      ? "Quick Bites, Fast Food, Beverages, Traditional Kenyan Food"
      : getExamplesForCategory(categoryName);

    return {
      icon: IconComponent,
      name: categoryName,
      examples: examples,
      vendors: Math.floor(Math.random() * 50) + 10, // Random vendor count for demo
      size: index < 2 ? "large" : "medium",
      color: [
        "from-orange-500/20 to-red-500/20",
        "from-blue-500/20 to-cyan-500/20",
        "from-green-500/20 to-emerald-500/20",
        "from-pink-500/20 to-purple-500/20",
        "from-slate-500/20 to-gray-500/20",
        "from-amber-500/20 to-yellow-500/20",
        "from-teal-500/20 to-green-500/20",
        "from-red-500/20 to-pink-500/20",
        "from-indigo-500/20 to-blue-500/20",
      ][index % 9],
      link: `/categories/${categoryName.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`,
    };
  });

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Everything You Need in Your Building's Marketplace
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16">
          From vendors inside your apartment to nearby businesses serving your community
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <Link key={category.name} to={category.link}>
              <Card
                className={`
                  group relative overflow-hidden cursor-pointer 
                  border-2 border-border hover:border-primary/50
                  transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                  ${category.size === "large" ? "md:col-span-2 lg:col-span-1" : ""}
                `}
                style={{
                  animation: `slide-up 0.5s ease-out ${index * 0.05}s both`,
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <category.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{category.vendors}</div>
                      <div className="text-xs text-muted-foreground">vendors</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.examples}</p>
                  </div>

                  <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore →
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-primary font-semibold text-lg hover:underline">
            See All 30+ Categories →
          </button>
        </div>
      </div>
    </section>
  );
};
