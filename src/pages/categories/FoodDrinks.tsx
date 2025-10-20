import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FoodDrinks = () => {
  const subCategories = [
    {
      title: "Traditional Food (Githeri, Pilau, Ugali)",
      description: "Authentic home-style Kenyan meals",
      link: "/vendor/traditional-stews",
    },
    {
      title: "Quick Bites",
      description: "Samosas, Smokies, Sausages, Eggs",
      link: "/subcategory/quick-bites",
    },
    {
      title: "Fast Food",
      description: "Burgers, Pizza, Chicken, Fries",
      link: "/subcategory/fast-food",
    },
    {
      title: "Fresh Juice & Beverages",
      description: "Fresh juice, smoothies, drinks",
      link: "/subcategory/beverages",
    },
    {
      title: "Butchery",
      description: "Fresh meat delivery",
      link: "/vendor/butchery",
    },
    {
      title: "Roasted Maize",
      description: "Fresh roasted maize",
      link: "/vendor/roasted-maize",
    },
    {
      title: "Roasted Peanuts",
      description: "Freshly roasted peanuts",
      link: "/vendor/roasted-peanuts",
    },
    {
      title: "Mtura (Kenyan Sausage)",
      description: "Traditional Kenyan sausage",
      link: "/vendor/mtura",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/home">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">🍽️ Food & Drinks</h1>
            <p className="text-muted-foreground">Everything from traditional to fast food</p>
          </div>
        </div>

        <div className="space-y-4">
          {subCategories.map((category) => (
            <Link key={category.title} to={category.link}>
              <Card className="p-6 hover:border-primary transition-all hover:shadow-md cursor-pointer">
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-3">{category.description}</p>
                <div className="flex items-center text-sm font-medium text-primary">
                  View options →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDrinks;
