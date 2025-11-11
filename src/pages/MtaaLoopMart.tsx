import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";
import { FloatingCartButton } from "@/components/FloatingCartButton";

interface SupermarketItem {
  id: string;
  product_name: string;
  markup_price: number;
  image_url: string; // Reverted to image_url to match the database column
  category: string;
  price: number; // Corrected from base_price to price
  clean_name: string; // Required for premium_order_items
}

const MtaaLoopMart = () => {
  const { addItem } = useCart();
  const [items, setItems] = useState<SupermarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("big_supermarket_items")
          .select("id, product_name, markup_price, image_url, category, price, clean_name") // Use price instead of base_price
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        setItems(data || []);
        const uniqueCategories = [...new Set(data?.map((item) => item.category).filter(Boolean) as string[])];
        setCategories(uniqueCategories);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const filteredItems = items
    .filter((item) => !selectedCategory || item.category === selectedCategory)
    .filter((item) =>
      item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const handleAddToCart = (item: SupermarketItem) => {
    addItem({
      id: item.id,
      name: item.product_name,
      price: item.markup_price,
      quantity: 1,
      image: item.image_url,
      vendorId: 'MtaaLoopMart',
      vendorName: 'MtaaLoopMart',
    });
    toast({
      title: "Added to cart",
      description: `${item.product_name} has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-primary mb-2">MtaaLoop Mart</h1>
        <p className="text-lg text-muted-foreground">Your one-stop shop for all essentials.</p>
      </header>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <Input
          type="text"
          placeholder="Search for products..."
          className="flex-grow"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Button
            variant={!selectedCategory ? "default" : "outline"}
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {loading && <p className="text-center">Loading products...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
      <Card key={item.id} className="group overflow-hidden">
              <div className="relative h-48 bg-gray-100">
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/300x300/6B46C1/FFFFFF?text=' + encodeURIComponent(item.product_name)}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg truncate">{item.product_name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-primary font-bold text-xl">
                    KSh {item.markup_price.toFixed(2)}
                  </p>
                  <Button size="sm" onClick={() => handleAddToCart(item)}>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>
                <Badge variant="secondary" className="mt-2">{item.category}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
      <FloatingCartButton />
    </div>
  );
};

export default MtaaLoopMart;
