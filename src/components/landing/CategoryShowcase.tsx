import { Link } from "react-router-dom";
import { UtensilsCrossed, ShoppingBag, Sparkles, Car, Wine, Heart, Pill, Home, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

export const CategoryShowcase = () => {
  const categories = [
    { 
      icon: UtensilsCrossed, 
      name: "Food & Drinks", 
      examples: "Githeri, Fast Food, Fresh Juice",
      vendors: 72,
      size: "large",
      color: "from-orange-500/20 to-red-500/20",
      link: "/food-drinks",
    },
    { 
      icon: ShoppingBag, 
      name: "Shopping", 
      examples: "Groceries, Electronics, Fashion",
      vendors: 45,
      size: "medium",
      color: "from-blue-500/20 to-cyan-500/20",
      link: "/shopping",
    },
    { 
      icon: Pill, 
      name: "Pharmacy", 
      examples: "Medicine, Supplements, First Aid",
      vendors: 18,
      size: "medium",
      color: "from-green-500/20 to-emerald-500/20",
      link: "/health",
    },
    { 
      icon: Sparkles, 
      name: "Beauty & Spa", 
      examples: "Hair, Nails, Massage",
      vendors: 34,
      size: "medium",
      color: "from-pink-500/20 to-purple-500/20",
      link: "/beauty",
    },
    { 
      icon: Car, 
      name: "Auto Services", 
      examples: "Car Wash, Mechanics, Parts",
      vendors: 28,
      size: "medium",
      color: "from-slate-500/20 to-gray-500/20",
      link: "/transport",
    },
    { 
      icon: Wine, 
      name: "Liquor Store", 
      examples: "Beer, Wine, Spirits",
      vendors: 15,
      size: "large",
      color: "from-amber-500/20 to-yellow-500/20",
      link: "/shopping",
    },
    { 
      icon: Home, 
      name: "Home Services", 
      examples: "Cleaning, Plumbing, Electrical",
      vendors: 22,
      size: "medium",
      color: "from-teal-500/20 to-green-500/20",
      link: "/home-services",
    },
    { 
      icon: Heart, 
      name: "Health & Fitness", 
      examples: "Gym, Yoga, Nutrition",
      vendors: 12,
      size: "medium",
      color: "from-red-500/20 to-pink-500/20",
      link: "/health",
    },
    { 
      icon: Wrench, 
      name: "Repairs", 
      examples: "Phone, Computer, Appliances",
      vendors: 19,
      size: "medium",
      color: "from-indigo-500/20 to-blue-500/20",
      link: "/home-services",
    },
  ];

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
