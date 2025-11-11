import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EditProductDialog from "./EditProductDialog";

interface SupermarketItem {
  id: string;
  product_name: string;
  markup_price: number;
  image_url: string;
  category: string;
  in_stock: boolean;
}

const MtaaLoopMartAdminView = () => {
  const [items, setItems] = useState<SupermarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState<SupermarketItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("big_supermarket_items")
        .select("id, product_name, markup_price, image_url, category, in_stock")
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

  const handleItemClick = (item: SupermarketItem) => {
    setSelectedItem(item);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedItem(null);
  };

  const handleSaveItem = (updatedItem: SupermarketItem) => {
    setItems(prevItems => prevItems.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const filteredItems = items
    .filter((item) => !selectedCategory || item.category === selectedCategory)
    .filter((item) =>
      item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-primary mb-2">MtaaLoop Mart Management</h1>
        <p className="text-lg text-muted-foreground">Click on a product to edit its details.</p>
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
            <Card key={item.id} className="group overflow-hidden cursor-pointer" onClick={() => handleItemClick(item)}>
              <div className="relative h-48 bg-gray-100">
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/300x300/6B46C1/FFFFFF?text=' + encodeURIComponent(item.product_name)}
                />
                {!item.in_stock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg truncate">{item.product_name}</h3>
                <p className="text-primary font-bold text-xl mt-2">
                  KSh {item.markup_price.toFixed(2)}
                </p>
                <Badge variant="secondary" className="mt-2">{item.category}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selectedItem && (
        <EditProductDialog
          item={selectedItem}
          isOpen={isDialogOpen}
          onClose={handleCloseDialog}
          onSave={handleSaveItem}
        />
      )}
    </div>
  );
};

export default MtaaLoopMartAdminView;
