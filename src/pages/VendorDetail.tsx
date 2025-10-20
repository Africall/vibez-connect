import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Share2, Heart, Star, MapPin, Clock, DollarSign, CheckCircle, Phone, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getVendorById, MenuItem } from "@/data/vendors";
import { MenuItemCard } from "@/components/vendor/MenuItemCard";
import { CustomizationModal } from "@/components/vendor/CustomizationModal";
import { ReviewsSection } from "@/components/vendor/ReviewsSection";
import { VendorStory } from "@/components/vendor/VendorStory";
import { FloatingCartButton } from "@/components/FloatingCartButton";
import { useCart } from "@/contexts/CartContext";

const VendorDetail = () => {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const vendor = vendorId ? getVendorById(vendorId) : null;
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { getItemCount, getTotal } = useCart();

  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Vendor not found</h1>
          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </div>
      </div>
    );
  }

  const categories = Array.from(new Set(vendor.menu.map((item) => item.category)));

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Carousel */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={vendor.images[0]}
          alt={vendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        
        {/* Navigation Overlay */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Button 
            variant="secondary" 
            size="icon" 
            className="rounded-full"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button variant="secondary" size="icon" className="rounded-full">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Heart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container px-4 py-6 max-w-6xl mx-auto">
        {/* Vendor Info Card */}
        <Card className="p-6 mb-6 border-primary/20">
          <h1 className="text-3xl font-bold mb-2">{vendor.name}</h1>
          <p className="text-muted-foreground mb-4">{vendor.tagline}</p>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-warning text-warning" />
              <span className="font-semibold">{vendor.rating}</span>
              <span className="text-sm text-muted-foreground">({vendor.reviewCount} reviews)</span>
            </div>
            {vendor.isVerified && (
              <Badge variant="secondary" className="gap-1">
                <CheckCircle className="w-3 h-3" />
                Verified
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{vendor.distance} from you</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span>{vendor.deliveryTime} delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-primary" />
              <span>KSh {vendor.deliveryFee} fee</span>
            </div>
            {vendor.inEstate && (
              <div className="flex items-center gap-2 text-sm">
                <Badge variant="outline" className="border-success text-success">
                  Inside Your Estate
                </Badge>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm">
              <div className="font-medium">⏰ {vendor.openHours}</div>
              {vendor.isLive && (
                <div className="flex items-center gap-2 text-live mt-1">
                  <div className="w-2 h-2 rounded-full bg-live animate-pulse" />
                  LIVE - Taking orders now
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button variant="outline" size="sm">
                <Info className="w-4 h-4 mr-2" />
                More Info
              </Button>
            </div>
          </div>
        </Card>

        {/* Menu */}
        <Tabs defaultValue={categories[0]} className="mb-8">
          <TabsList className="w-full justify-start overflow-x-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
            <TabsTrigger value="popular">⭐ Popular</TabsTrigger>
            <TabsTrigger value="new">🆕 New</TabsTrigger>
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="space-y-4">
              <h2 className="text-2xl font-bold mt-6 mb-4">{category}</h2>
              {vendor.menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    vendorId={vendor.id}
                    vendorName={vendor.name}
                    onCustomize={() => setSelectedItem(item)}
                  />
                ))}
            </TabsContent>
          ))}

          <TabsContent value="popular" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6 mb-4">⭐ Popular Items</h2>
            {vendor.menu
              .filter((item) => item.isPopular)
              .map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  vendorId={vendor.id}
                  vendorName={vendor.name}
                  onCustomize={() => setSelectedItem(item)}
                />
              ))}
          </TabsContent>

          <TabsContent value="new" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6 mb-4">🆕 New Items</h2>
            {vendor.menu
              .filter((item) => item.isNew)
              .map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  vendorId={vendor.id}
                  vendorName={vendor.name}
                  onCustomize={() => setSelectedItem(item)}
                />
              ))}
          </TabsContent>
        </Tabs>

        {/* Reviews */}
        <ReviewsSection rating={vendor.rating} reviewCount={vendor.reviewCount} />

        {/* Vendor Story */}
        <VendorStory
          description={vendor.description}
          categories={vendor.categories}
          yearsInBusiness={vendor.yearsInBusiness}
          certifications={vendor.certifications}
        />
      </div>

      {/* Customization Modal */}
      {selectedItem && (
        <CustomizationModal
          item={selectedItem}
          vendorId={vendor.id}
          vendorName={vendor.name}
          open={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}

      {/* Floating Cart */}
      {getItemCount() > 0 && (
        <FloatingCartButton itemCount={getItemCount()} total={getTotal()} />
      )}
    </div>
  );
};

export default VendorDetail;
