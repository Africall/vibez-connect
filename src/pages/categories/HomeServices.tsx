import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const HomeServices = () => {
  const subCategories = [
    {
      title: "House Cleaning",
      description: "General, Deep Cleaning, Move-in/out",
      link: "/category/house-cleaning",
    },
    {
      title: "Laundry Services",
      description: "Wash & Fold, Wash & Iron, Dry Clean",
      link: "/category/laundry",
    },
    {
      title: "Carpet & Upholstery Cleaning",
      description: "Carpets, Sofas, Mattresses",
      link: "/category/carpet-cleaning",
    },
    {
      title: "Airbnb Cleaning Services",
      description: "Turnover cleaning for hosts",
      link: "/category/airbnb-cleaning",
    },
    {
      title: "Borehole & Water Solutions",
      description: "Drilling, Tank Cleaning, Plumbing",
      link: "/category/borehole",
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
            <h1 className="text-3xl font-bold">🏠 Home Services</h1>
            <p className="text-muted-foreground">Cleaning, laundry, repairs & more</p>
          </div>
        </div>

        <div className="space-y-4">
          {subCategories.map((category) => (
            <Link key={category.title} to={category.link}>
              <Card className="p-6 hover:border-primary transition-all hover:shadow-md cursor-pointer">
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-muted-foreground mb-3">{category.description}</p>
                <div className="flex items-center text-sm font-medium text-primary">
                  Book service →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeServices;
