import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, ShoppingBag, UtensilsCrossed, Pill, Sparkles, Home as HomeIcon, Car, Droplet, Gift } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categories = [
    {
      icon: UtensilsCrossed,
      name: "Food & Drinks",
      subtitle: "Traditional, Fast Food, Juices & More",
      link: "/food-drinks",
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      icon: ShoppingBag,
      name: "Shopping",
      subtitle: "Groceries, Liquor, Fashion & More",
      link: "/shopping",
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Pill,
      name: "Health & Wellness",
      subtitle: "Pharmacy, Medicine & Health Products",
      link: "/health",
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: Sparkles,
      name: "Beauty & Spa",
      subtitle: "Hair, Nails, Massage & Makeup",
      link: "/beauty",
      color: "from-pink-500/20 to-purple-500/20",
    },
    {
      icon: HomeIcon,
      name: "Home Services",
      subtitle: "Cleaning, Laundry, Repairs & More",
      link: "/home-services",
      color: "from-teal-500/20 to-green-500/20",
    },
    {
      icon: Car,
      name: "Transport & Car",
      subtitle: "Car Wash, Hire, Errands & Printing",
      link: "/transport",
      color: "from-slate-500/20 to-gray-500/20",
    },
    {
      icon: Droplet,
      name: "Living Essentials",
      subtitle: "Water, Gas, House Hunting & Airbnb",
      link: "/essentials",
      color: "from-cyan-500/20 to-blue-500/20",
    },
    {
      icon: Gift,
      name: "Special Occasions",
      subtitle: "Gifts, Events & Celebrations",
      link: "/special-occasions",
      color: "from-rose-500/20 to-pink-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">💚 MtaaLoop</span>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/cart">
                <Button variant="ghost" size="icon">
                  🛒
                </Button>
              </Link>
              <Link to="/account">
                <Button variant="ghost" size="icon">
                  👤
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">📍</span>
            <span className="font-medium">Royal Suburbs Phase 2</span>
            <button className="text-primary text-xs hover:underline">Change</button>
          </div>
        </div>
      </header>

      <div className="container px-4 py-6 max-w-4xl mx-auto">
        {/* Search */}
        <form onSubmit={handleSearch} className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="What do you need?"
            className="pl-10 h-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        {/* Categories */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">What are you looking for?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((category) => (
              <Link key={category.name} to={category.link}>
                <Card className="group p-6 cursor-pointer hover:border-primary transition-all hover:shadow-lg">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-lg`} />
                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <category.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">{category.subtitle}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm font-medium text-primary">
                      Browse options →
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">🔴 Live Activity</p>
            <p className="text-2xl font-bold">42 vendors active now</p>
            <p className="text-sm text-muted-foreground">Average delivery: 8 minutes</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Home;
