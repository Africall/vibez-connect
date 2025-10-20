import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const FoodDrinks = () => {
  const subCategories = [
    {
      title: "Traditional Kenyan Food",
      description: "Githeri, Ugali, Mukimo, Irio, Nyama Choma",
      link: "/subcategory/traditional-kenyan-food",
    },
    {
      title: "Quick Bites & Street Food",
      description: "Samosas, Smokies, Bhajias, Kebabs, Chapo Mayai",
      link: "/subcategory/quick-bites",
    },
    {
      title: "Fast Food",
      description: "Burgers, Chicken, Pizza, Fries",
      link: "/subcategory/fast-food",
    },
    {
      title: "Fresh Juices & Beverages",
      description: "Fresh fruit juices, Smoothies, Natural drinks",
      link: "/subcategory/beverages",
    },
    {
      title: "Butchery & Fresh Meat",
      description: "Beef, Goat, Chicken, Fish, Pork",
      link: "/subcategory/butchery",
    },
    {
      title: "Roasted Maize",
      description: "Mahindi Choma - Plain or with butter",
      link: "/subcategory/roasted-maize",
    },
    {
      title: "Roasted Peanuts",
      description: "Njugu Karanga - Fresh daily",
      link: "/subcategory/roasted-peanuts",
    },
    {
      title: "Mtura",
      description: "Traditional Kenyan sausage",
      link: "/subcategory/mtura",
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
