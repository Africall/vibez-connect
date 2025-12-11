# MtaaLoop Business Pages Creation Guide

This guide documents the process for creating MtaaLoop business pages based on the ComplianceDashboard.tsx businesses list. Follow this pattern to create the remaining business pages efficiently.

## Overview

The MtaaLoop platform has multiple business verticals that need dedicated pages. Currently implemented:
- ✅ MtaaLoop Laundromat (Service-based)
- ✅ MtaaLoop Liquor Store (Product-based)
- ✅ MtaaLoop Pharmacy (Product-based with restrictions)
- ✅ MtaaLoop Restaurant (Product-based with food focus)

Remaining businesses to implement:
- Mtaaloop Minimart
- Mtaaloop Butchery
- Mtaaloop Hardware
- Mtaaloop Salon
- Mtaaloop Gym
- Mtaaloop Car Wash
- Mtaaloop Electronics
- Mtaaloop Stationery
- Mtaaloop Gas Station
- Mtaaloop Pet Store
- Mtaaloop Bakery
- Mtaaloop Greengrocery
- Mtaaloop Tailor
- Mtaaloop Dry Cleaner
- Mtaaloop Cybercafé
- Mtaaloop Mobile Money
- Mtaaloop Water Station
- Mtaaloop Barbershop
- Mtaaloop Spa
- Mtaaloop Dental Clinic
- Mtaaloop Optical Shop
- Mtaaloop Baby Shop
- Mtaaloop Boutique
- Mtaaloop Furniture Store
- Mtaaloop Plumber
- Mtaaloop Electrician
- Mtaaloop Mechanic
- Mtaaloop Tutor
- Mtaaloop Daycare
- Mtaaloop Caterer
- Mtaaloop Florist
- Mtaaloop Courier
- Mtaaloop Locksmith
- Mtaaloop Pest Control
- Mtaaloop Cleaning Service
- Mtaaloop Event Planner

## Step-by-Step Implementation Process

### Step 1: Create the Page Component

Create a new file `src/pages/MtaaLoop[BusinessName].tsx` with the following structure:

```tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft,
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Star,
  Truck,
  Clock,
  Shield,
  [Relevant Icons]
} from "lucide-react";
import { toast } from "sonner";

// Mock data for [business] products/services
const mockProducts = [
  // Add 6-8 relevant products/services with these fields:
  {
    id: 1,
    name: "[Product/Service Name]",
    description: "[Description]",
    price: [Price in KSh],
    category: "[Category]",
    [additional fields based on business type]
    image: "[Emoji or image]",
    rating: [4.0-5.0],
    reviews: [Number]
  },
  // ... more products
];

const MtaaLoop[BusinessName] = () => {
  const [products] = useState(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);

  const categories = ["All", "[Category1]", "[Category2]", "[Category3]"];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalItems = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="bg-gradient-to-r from-[PrimaryColor]-600 to-[SecondaryColor]-600 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/compliance">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold">MtaaLoop [Business Name]</h1>
                <p className="text-[PrimaryColor]-100">[Business tagline]</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold">KSh {getTotalPrice().toLocaleString()}</div>
                <div className="text-sm text-[PrimaryColor]-100">Cart Total</div>
              </div>
              <Button className="bg-white text-[PrimaryColor]-600 hover:bg-[PrimaryColor]-50 relative">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart ({getTotalItems()})
              </Button>
            </div>
          </div>
        </header>

        {/* Business-specific notices/warnings if needed */}
        {/* Example: Age verification for liquor, medical disclaimer for pharmacy */}

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products/Services</TabsTrigger>
            <TabsTrigger value="cart">Cart ({getTotalItems()})</TabsTrigger>
            <TabsTrigger value="info">Business Info</TabsTrigger>
          </TabsList>

          {/* Products/Services Tab */}
          <TabsContent value="products" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search [products/services]..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const cartItem = cartItems.find(item => item.id === product.id);
                const quantity = cartItem?.quantity || 0;

                return (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-4xl">{product.image}</div>
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{product.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{product.rating}</span>
                          <span className="text-muted-foreground">({product.reviews})</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-green-600">
                            KSh {product.price.toLocaleString()}
                          </span>
                        </div>

                        {quantity > 0 ? (
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-medium min-w-8 text-center">{quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => addToCart(product)}
                          >
                            Add to Cart
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Cart Tab */}
          <TabsContent value="cart" className="space-y-6">
            <h2 className="text-2xl font-bold">Your Cart</h2>

            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-600">Add some [products/services] to get started!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="text-3xl">{item.image}</div>
                          <div>
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            <p className="text-sm font-medium">KSh {item.price.toLocaleString()} each</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="font-medium min-w-8 text-center">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="font-bold">KSh {(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-gray-50">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>KSh {getTotalPrice().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery/Service Fee</span>
                        <span>KSh [Fee amount]</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-3">
                        <span>Total</span>
                        <span>KSh {(getTotalPrice() + [Fee]).toLocaleString()}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4" size="lg">
                      [Checkout/Place Order/Book Service]
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Business Info Tab */}
          <TabsContent value="info" className="space-y-6">
            <h2 className="text-2xl font-bold">Business Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>[Hours]</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>[Hours]</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>[Hours]</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Service Areas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Zone A</span>
                      <span className="font-medium">KSh [Fee]</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone B</span>
                      <span className="font-medium">KSh [Fee]</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone C</span>
                      <span className="font-medium">KSh [Fee]</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Service Policies</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• [Policy 1]</li>
                  <li>• [Policy 2]</li>
                  <li>• [Policy 3]</li>
                  <li>• [Policy 4]</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MtaaLoop[BusinessName];
```

### Step 2: Add Import to App.tsx

Add the import statement:
```tsx
import MtaaLoop[BusinessName] from "./pages/MtaaLoop[BusinessName]";
```

### Step 3: Add Route to App.tsx

Add the route in the Routes section:
```tsx
<Route path="/mtaaloop-[business-slug]" element={<MtaaLoop[BusinessName]} />} />
```

### Step 4: Make Business Clickable in ComplianceDashboard.tsx

Add the business check and Link component:
```tsx
const is[BusinessName] = business.name === "Mtaaloop [Business Name]";

// In the return statement, add another conditional:
} : is[BusinessName] ? (
  <Link
    to="/mtaaloop-[business-slug]"
    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 block"
  >
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{business.name}</h3>
    <p className="text-gray-600 text-sm">{business.description}</p>
  </Link>
```

## Business Type Templates

### 1. Product-Based Businesses (Like Liquor Store, Pharmacy)
- Focus on inventory, pricing, categories
- Include age restrictions for alcohol/tobacco
- Medical disclaimers for pharmacies
- Stock levels and availability

### 2. Service-Based Businesses (Like Laundromat, Salon)
- Focus on service types, pricing per service
- Booking/appointment systems
- Service duration and availability
- Staff/specialist information

### 3. Food-Based Businesses (Like Restaurant, Bakery)
- Menu items with preparation times
- Cuisine types and spice levels
- Dietary information (vegetarian, gluten-free, etc.)
- Portion sizes and serving suggestions

### 4. Professional Services (Like Plumber, Electrician)
- Service categories and pricing
- Emergency vs. scheduled services
- Licensing and certification info
- Service guarantees and warranties

## Color Schemes by Business Type

- **Food/Restaurant**: Orange to Red gradient
- **Health/Pharmacy**: Green to Blue gradient
- **Liquor/Entertainment**: Amber to Red gradient
- **Services/Utilities**: Blue to Purple gradient
- **Retail/Shopping**: Purple to Pink gradient
- **Professional**: Gray to Blue gradient

## Common Features to Include

1. **Search and Filter**: Always include search by name and category filtering
2. **Cart/Order Management**: Quantity controls, totals, checkout
3. **Business Information**: Hours, service areas, policies
4. **Ratings and Reviews**: Mock rating system
5. **Pricing**: Kenyan shillings, delivery fees, discounts
6. **Responsive Design**: Mobile-first approach
7. **Toast Notifications**: Success/error messages

## Remaining Businesses Priority Order

**High Priority (Product/Service based):**
1. Mtaaloop Minimart - Similar to existing mart but smaller scale
2. Mtaaloop Butchery - Meat products, cuts, pricing by kg
3. Mtaaloop Bakery - Bread, cakes, pastries
4. Mtaaloop Greengrocery - Fruits, vegetables
5. Mtaaloop Hardware - Tools, supplies, home improvement

**Medium Priority (Services):**
6. Mtaaloop Salon - Hair, beauty services
7. Mtaaloop Car Wash - Vehicle cleaning services
8. Mtaaloop Cleaning Service - House/office cleaning
9. Mtaaloop Plumber - Plumbing services
10. Mtaaloop Electrician - Electrical services

**Lower Priority (Specialized):**
11. Mtaaloop Gym - Membership, classes
12. Mtaaloop Electronics - Gadgets, repairs
13. Mtaaloop Stationery - Office supplies
14. Mtaaloop Pet Store - Pet supplies
15. And all remaining businesses...

## Quality Assurance Checklist

- [ ] Page loads without errors
- [ ] All tabs functional (Products/Services, Cart, Info)
- [ ] Search and filtering works
- [ ] Cart functionality complete
- [ ] Responsive design tested
- [ ] Link in ComplianceDashboard works
- [ ] Route accessible directly
- [ ] No TypeScript errors
- [ ] Consistent styling with other pages

## Time Estimates

- **Simple product page**: 15-20 minutes
- **Service-based page**: 20-25 minutes
- **Complex professional service**: 25-30 minutes
- **Food service with spice levels**: 25-30 minutes

## Tips for Speed

1. Copy an existing similar page as template
2. Update only the business-specific content
3. Use consistent naming patterns
4. Test basic functionality before moving to next
5. Batch similar businesses together (all retail, all services, etc.)

This guide should enable rapid creation of the remaining 35+ business pages following the established patterns and quality standards.
