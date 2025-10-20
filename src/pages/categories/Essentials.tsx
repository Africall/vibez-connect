import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Essentials = () => {
  const subCategories = [
    {
      title: "Water Refills (20L)",
      description: "Fresh drinking water delivery",
      link: "/category/water-refills",
    },
    {
      title: "Gas Refills",
      description: "6kg, 13kg cylinder refills",
      link: "/category/gas-refills",
    },
    {
      title: "House Hunting Services",
      description: "Find Bedsitter, Studio, 1BR, 2BR",
      link: "/category/house-hunting",
    },
    {
      title: "Airbnb Listings",
      description: "Short-term rentals near you",
      link: "/category/airbnb-listings",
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
            <h1 className="text-3xl font-bold">💧 Living Essentials</h1>
            <p className="text-muted-foreground">Water, gas, house hunting & Airbnb</p>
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

export default Essentials;
