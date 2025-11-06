import { useParams, useNavigate } from "react-router-dom";
import { VendorNavbar } from "@/components/vendor/VendorNavbar";
import { VendorProductCard } from "@/components/vendor/VendorProductCard";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter, Package, Star } from "lucide-react";
import { getVendorById } from "@/data/vendors";

export default function VendorCategory() {
  const { vendorSlug, categorySlug } = useParams();
  const navigate = useNavigate();
  
  const vendorId = vendorSlug || "";
  const vendor = getVendorById(vendorId);

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Vendor not found</h1>
          <button onClick={() => navigate('/home')} className="text-primary hover:underline">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Filter products based on category
  let products = vendor.menu;
  let categoryName = "All Items";
  
  if (categorySlug === "popular") {
    products = vendor.menu.filter(m => m.isPopular);
    categoryName = "Popular Items";
  } else if (categorySlug === "new") {
    products = vendor.menu.filter(m => m.isNew);
    categoryName = "New Items";
  }

  // Create subcategories from menu categories
  const subcategories = Array.from(new Set(vendor.menu.map(m => m.category))).map((cat, i) => ({
    id: `${i}`,
    slug: cat.toLowerCase().replace(/\s+/g, '-'),
    name: cat,
    icon: Package,
    productCount: vendor.menu.filter(m => m.category === cat).length
  }));

  return (
    <div className="min-h-screen bg-background">
      <VendorNavbar vendor={{ ...vendor, slug: vendorSlug, logo: vendor.images[0] }} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate('/home')} className="cursor-pointer">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate(`/vendor/${vendorSlug}`)} className="cursor-pointer">
                {vendor.name}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{categoryName}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{categoryName}</h1>
          <p className="text-muted-foreground">{products.length} items available</p>
        </div>

        {/* Subcategories */}
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Browse by Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {subcategories.map(subcategory => {
              const Icon = subcategory.icon;
              return (
                <button
                  key={subcategory.id}
                  onClick={() => navigate(`/vendor/${vendorSlug}/category/${categorySlug}/${subcategory.slug}`)}
                  className="bg-card border rounded-lg p-4 hover:border-primary hover:shadow-md transition-all text-center"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-medium text-sm">{subcategory.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{subcategory.productCount}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* All Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">All {categoryName}</h2>
            
            <div className="flex items-center gap-3">
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <VendorProductCard 
                key={product.id} 
                product={product} 
                onClick={() => navigate(`/vendor/${vendorSlug}/product/${product.id}`)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}