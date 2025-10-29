import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getVendorsByCategory } from "@/data/vendors";

const FoodDrinks = () => {
  const traditionalVendors = getVendorsByCategory("Traditional Kenyan Food");
  const quickBitesVendors = getVendorsByCategory("Quick Bites & Street Food");
  const fastFoodVendors = getVendorsByCategory("Fast Food");
  const beveragesVendors = getVendorsByCategory("Fresh Juices & Beverages");
  const butcheryVendors = getVendorsByCategory("Butchery & Fresh Meat");
  const roastedMaizeVendors = getVendorsByCategory("Roasted Maize");
  const roastedPeanutsVendors = getVendorsByCategory("Roasted Peanuts");
  const mturaVendors = getVendorsByCategory("Mtura");

  const subCategories = [
    {
      title: "Traditional Kenyan Food",
      description: "Githeri, Ugali, Mukimo, Irio, Nyama Choma",
      vendors: traditionalVendors,
    },
    {
      title: "Quick Bites & Street Food",
      description: "Samosas, Smokies, Bhajias, Kebabs, Chapo Mayai",
      vendors: quickBitesVendors,
    },
    {
      title: "Fast Food",
      description: "Burgers, Chicken, Pizza, Fries",
      vendors: fastFoodVendors,
    },
    {
      title: "Fresh Juices & Beverages",
      description: "Fresh fruit juices, Smoothies, Natural drinks",
      vendors: beveragesVendors,
    },
    {
      title: "Butchery & Fresh Meat",
      description: "Beef, Goat, Chicken, Fish, Pork",
      vendors: butcheryVendors,
    },
    {
      title: "Roasted Maize",
      description: "Mahindi Choma - Plain or with butter",
      vendors: roastedMaizeVendors,
    },
    {
      title: "Roasted Peanuts",
      description: "Njugu Karanga - Fresh daily",
      vendors: roastedPeanutsVendors,
    },
    {
      title: "Mtura",
      description: "Traditional Kenyan sausage",
      vendors: mturaVendors,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">🍽️ Food & Drinks</h1>
            <p className="text-muted-foreground">Everything from traditional to fast food</p>
          </div>
        </div>

        <div className="space-y-6">
          {subCategories.map((category) => (
            <div key={category.title}>
              <h2 className="text-xl font-semibold mb-3">{category.title}</h2>
              <div className="space-y-3">
                {category.vendors.slice(0, 3).map((vendor) => (
                  <Link key={vendor.id} to={`/vendor/${vendor.slug}`}>
                    <Card className="p-4 hover:border-primary transition-all hover:shadow-md cursor-pointer">
                      <div className="flex items-start gap-3">
                        <img
                          src={vendor.logo || vendor.images[0]}
                          alt={vendor.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{vendor.name}</h3>
                          <p className="text-sm text-muted-foreground mb-1">{vendor.tagline}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>⭐ {vendor.rating}</span>
                            <span>📍 {vendor.distance}</span>
                            <span>🚚 {vendor.deliveryTime}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
                {category.vendors.length > 3 && (
                  <div className="text-center">
                    <Link to={`/subcategory/${category.title.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}>
                      <Button variant="outline" size="sm">
                        View all {category.vendors.length} {category.title.toLowerCase()}
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDrinks;
