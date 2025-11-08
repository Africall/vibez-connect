import { Product, VendorWithProducts } from "@/types/database";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface InventoryViewProps {
  vendor: VendorWithProducts;
  products: Product[];
}

export function InventoryView({ vendor, products }: InventoryViewProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  return (
    <div>
      {products.length > 0 ? (
        <section className="mb-12">
          <h3 className="text-2xl font-bold mb-6">Our Menu</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product: Product) => (
              <div key={product.id} className="bg-card border rounded-xl p-4 hover:shadow-lg transition-all">
                <div className="aspect-square mb-3 bg-muted rounded-lg overflow-hidden">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center text-4xl">
                      🍽️
                    </div>
                  )}
                </div>
                <h4 className="font-semibold mb-2 line-clamp-2">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">KSh {product.price.toLocaleString()}</span>
                  <Button
                    size="sm"
                    onClick={() => {
                      addItem({
                        id: product.id,
                        vendorId: vendor.id,
                        vendorName: vendor.business_name,
                        name: product.name,
                        price: product.price,
                        quantity: 1,
                        image: product.image_url,
                      });
                      toast({
                        title: "Added to cart",
                        description: `1x ${product.name}`,
                      });
                    }}
                  >
                    + Add
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-2xl font-bold mb-2">No Products Yet</h3>
          <p className="text-muted-foreground">This vendor hasn't added any products yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
