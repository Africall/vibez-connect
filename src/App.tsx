import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import Index from "./pages/Index";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ApartmentSelection from "./pages/ApartmentSelection";
import Home from "./pages/Home";
import VendorDetail from "./pages/VendorDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderTracking from "./pages/OrderTracking";
import Account from "./pages/Account";
import Wallet from "./pages/Wallet";
import Refer from "./pages/Refer";
import MyOrders from "./pages/MyOrders";
import FoodDrinks from "./pages/categories/FoodDrinks";
import Shopping from "./pages/categories/Shopping";
import Health from "./pages/categories/Health";
import Beauty from "./pages/categories/Beauty";
import HomeServices from "./pages/categories/HomeServices";
import Transport from "./pages/categories/Transport";
import Essentials from "./pages/categories/Essentials";
import SpecialOccasions from "./pages/categories/SpecialOccasions";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults";
import QuickBites from "./pages/subcategories/QuickBites";
import FastFood from "./pages/subcategories/FastFood";
import Beverages from "./pages/subcategories/Beverages";
import Minimart from "./pages/subcategories/Minimart";
import Pharmacy from "./pages/subcategories/Pharmacy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/apartment-selection" element={<ApartmentSelection />} />
            <Route path="/home" element={<Home />} />
            <Route path="/vendor/:vendorId" element={<VendorDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders/:orderId" element={<OrderTracking />} />
            <Route path="/account" element={<Account />} />
            <Route path="/account/wallet" element={<Wallet />} />
            <Route path="/account/orders" element={<MyOrders />} />
            <Route path="/refer" element={<Refer />} />
            <Route path="/food-drinks" element={<FoodDrinks />} />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="/health" element={<Health />} />
            <Route path="/beauty" element={<Beauty />} />
            <Route path="/home-services" element={<HomeServices />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/essentials" element={<Essentials />} />
            <Route path="/special-occasions" element={<SpecialOccasions />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/subcategory/quick-bites" element={<QuickBites />} />
            <Route path="/subcategory/fast-food" element={<FastFood />} />
            <Route path="/subcategory/beverages" element={<Beverages />} />
            <Route path="/subcategory/minimart" element={<Minimart />} />
            <Route path="/subcategory/pharmacy" element={<Pharmacy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
