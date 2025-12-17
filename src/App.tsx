import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GlobalLayout } from "@/components/GlobalLayout";
import { CartProvider } from "./contexts/CartContext";
import { ApartmentProvider } from "./contexts/ApartmentContext";
import { AddressProvider } from "./contexts/AddressContext";
import { GamificationProvider } from "./contexts/GamificationContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { RoleRouter } from "./components/RoleRouter";
import Index from "./pages/Index";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import RoleSelection from "./pages/auth/RoleSelection";
import VendorSignup from "./pages/auth/VendorSignup";
import EstateSignup from "./pages/auth/EstateSignup";
import RiderSignup from "./pages/auth/RiderSignup";
import AdminLogin from "./pages/admin/AdminLogin";
import StaffInvite from "./pages/auth/StaffInvite";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import VendorApprovals from "./pages/admin/VendorApprovals";
import EstateApprovals from "./pages/admin/EstateApprovals";
import EstateManagement from "./pages/admin/EstateManagement";
import RiderApprovals from "./pages/admin/RiderApprovals";
import AdminLiveChatAssign from "./pages/AdminLiveChatAssign";
import ManageMtaaLoopMart from "./pages/admin/ManageMtaaLoopMart";
import AdminVendorPayouts from "./pages/admin/AdminVendorPayouts";

// Role-specific dashboards
import RiderDashboard from "./pages/rider/RiderDashboard";
import RiderProfile from "./pages/rider/RiderProfile";
import PendingApproval from "./pages/PendingApproval";
import ApartmentSelection from "./pages/ApartmentSelection";
import Home from "./pages/Home";
import MtaaLoop from "./pages/MtaaLoop";
import MtaaLoopMart from "./pages/MtaaLoopMart";
import MtaaLoopLaundromatCustomer from "./pages/MtaaLoopLaundromatCustomer";
import LaundryManagement from "./pages/LaundryManagement";

// Management Pages for all businesses
import MartManagement from "./pages/MartManagement";
import LiquorStoreManagement from "./pages/LiquorStoreManagement";
import PharmacyManagement from "./pages/PharmacyManagement";
import RestaurantManagement from "./pages/RestaurantManagement";
import ButcheryManagement from "./pages/ButcheryManagement";
import HardwareManagement from "./pages/HardwareManagement";
import SalonManagement from "./pages/SalonManagement";
import GymManagement from "./pages/GymManagement";
import CarWashManagement from "./pages/CarWashManagement";
import ElectronicsManagement from "./pages/ElectronicsManagement";
import StationeryManagement from "./pages/StationeryManagement";
import GasStationManagement from "./pages/GasStationManagement";
import PetStoreManagement from "./pages/PetStoreManagement";
import BakeryManagement from "./pages/BakeryManagement";
import GreengroceryManagement from "./pages/GreengroceryManagement";
import TailorManagement from "./pages/TailorManagement";
import DryCleanManagement from "./pages/DryCleanManagement";
import CybercafeManagement from "./pages/CybercafeManagement";
import MobileMoneyManagement from "./pages/MobileMoneyManagement";
import WaterStationManagement from "./pages/WaterStationManagement";
import BarbershopManagement from "./pages/BarbershopManagement";
import SpaManagement from "./pages/SpaManagement";
import DentalClinicManagement from "./pages/DentalClinicManagement";
import OpticalShopManagement from "./pages/OpticalShopManagement";
import BabyShopManagement from "./pages/BabyShopManagement";
import BoutiqueManagement from "./pages/BoutiqueManagement";
import FurnitureStoreManagement from "./pages/FurnitureStoreManagement";
import PlumberManagement from "./pages/PlumberManagement";
import ElectricianManagement from "./pages/ElectricianManagement";
import MechanicManagement from "./pages/MechanicManagement";
import TutorManagement from "./pages/TutorManagement";
import DaycareManagement from "./pages/DaycareManagement";
import CatererManagement from "./pages/CatererManagement";
import FloristManagement from "./pages/FloristManagement";
import CourierManagement from "./pages/CourierManagement";
import LocksmithManagement from "./pages/LocksmithManagement";
import PestControlManagement from "./pages/PestControlManagement";
import CleaningServiceManagement from "./pages/CleaningServiceManagement";
import EventPlannerManagement from "./pages/EventPlannerManagement";

import MtaaLoopLiquorStore from "./pages/MtaaLoopLiquorStore";
import MtaaLoopPharmacy from "./pages/MtaaLoopPharmacy";
import MtaaLoopRestaurant from "./pages/MtaaLoopRestaurant";
import MtaaLoopMinimart from "./pages/MtaaLoopMinimart";
import MtaaLoopButchery from "./pages/MtaaLoopButchery";
import MtaaLoopHardware from "./pages/MtaaLoopHardware";
import MtaaLoopSalon from "./pages/MtaaLoopSalon";
import MtaaLoopGym from "./pages/MtaaLoopGym";
import MtaaLoopCarWash from "./pages/MtaaLoopCarWash";
import MtaaLoopElectronics from "./pages/MtaaLoopElectronics";
import MtaaLoopStationery from "./pages/MtaaLoopStationery";
import MtaaLoopGasStation from "./pages/MtaaLoopGasStation";
import MtaaLoopPetStore from "./pages/MtaaLoopPetStore";
import MtaaLoopBakery from "./pages/MtaaLoopBakery";
import MtaaLoopGreengrocery from "./pages/MtaaLoopGreengrocery";
import MtaaLoopTailor from "./pages/MtaaLoopTailor";
import MtaaLoopDryCleaner from "./pages/MtaaLoopDryCleaner";
import MtaaLoopCybercafe from "./pages/MtaaLoopCybercafe";
import MtaaLoopMobileMoney from "./pages/MtaaLoopMobileMoney";
import MtaaLoopWaterStation from "./pages/MtaaLoopWaterStation";
import MtaaLoopBarbershop from "./pages/MtaaLoopBarbershop";
import MtaaLoopSpa from "./pages/MtaaLoopSpa";
import MtaaLoopDentalClinic from "./pages/MtaaLoopDentalClinic";
import MtaaLoopOpticalShop from "./pages/MtaaLoopOpticalShop";
import MtaaLoopBabyShop from "./pages/MtaaLoopBabyShop";
import MtaaLoopBoutique from "./pages/MtaaLoopBoutique";
import MtaaLoopFurnitureStore from "./pages/MtaaLoopFurnitureStore";
import MtaaLoopPlumber from "./pages/MtaaLoopPlumber";
import MtaaLoopElectrician from "./pages/MtaaLoopElectrician";
import MtaaLoopMechanic from "./pages/MtaaLoopMechanic";
import MtaaLoopTutor from "./pages/MtaaLoopTutor";
import MtaaLoopDaycare from "./pages/MtaaLoopDaycare";
import MtaaLoopCaterer from "./pages/MtaaLoopCaterer";
import MtaaLoopFlorist from "./pages/MtaaLoopFlorist";
import MtaaLoopCourier from "./pages/MtaaLoopCourier";
import MtaaLoopLocksmith from "./pages/MtaaLoopLocksmith";
import MtaaLoopPestControl from "./pages/MtaaLoopPestControl";
import MtaaLoopCleaningService from "./pages/MtaaLoopCleaningService";
import MtaaLoopEventPlanner from "./pages/MtaaLoopEventPlanner";
import VendorDetail from "./pages/VendorDetail";
import VendorHome from "./pages/vendor/VendorHome";
import VendorCategory from "./pages/vendor/VendorCategory";
import VendorSubcategory from "./pages/vendor/VendorSubcategory";
import ProductDetail from "./pages/vendor/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PaystackCallback from "./pages/PaystackCallback"; // Import the new component
import PaymentCallbackPage from "./pages/PaymentCallbackPage";
import PaymentFailed from "./pages/PaymentFailed"; // Import the new component
import OrderTracking from "./pages/OrderTracking";
import Account from "./pages/Account";
import Addresses from "./pages/account/Addresses";
import PaymentMethods from "./pages/account/PaymentMethods";
import Reviews from "./pages/account/Reviews";
import Settings from "./pages/account/Settings";
import Wallet from "./pages/Wallet";
import Refer from "./pages/Refer";
import MyOrders from "./pages/MyOrders";
import Help from "./pages/Help";
import FoodDrinks from "./pages/categories/FoodDrinks";
import FoodDrinks2 from "./pages/categories/FoodDrinks2";
import Shopping from "./pages/categories/Shopping";
import Shopping2 from "./pages/categories/Shopping2";
import Health from "./pages/categories/Health";
import HealthWellness2 from "./pages/categories/HealthWellness2";
import Beauty from "./pages/categories/Beauty";
import BeautySpa2 from "./pages/categories/BeautySpa2";
import HomeServices from "./pages/categories/HomeServices";
import HomeServices2 from "./pages/categories/HomeServices2";
import Repairs from "./pages/categories/Repairs";
import Liquor from "./pages/categories/Liquor";
import Liquor2 from "./pages/categories/Liquor2";
import Khat from "./pages/categories/Khat";
import Transport from "./pages/categories/Transport";
import TransportCar2 from "./pages/categories/TransportCar2";
import Essentials from "./pages/categories/Essentials";
import LivingEssentials2 from "./pages/categories/LivingEssentials2";
import SpecialOccasions from "./pages/categories/SpecialOccasions";
import SpecialOccasions2 from "./pages/categories/SpecialOccasions2";
import PharmacyPage from "./pages/categories/PharmacyPage";
import BabyKids2 from "./pages/categories/BabyKids2";
import Logistics2 from "./pages/categories/Logistics2";
import Accommodation2 from "./pages/categories/Accommodation2";
import FlowersGifts2 from "./pages/categories/FlowersGifts2";
import Utilities2 from "./pages/categories/Utilities2";
import Security2 from "./pages/categories/Security2";
import Religious2 from "./pages/categories/Religious2";
import Creative2 from "./pages/categories/Creative2";
import Construction2 from "./pages/categories/Construction2";
import Agriculture2 from "./pages/categories/Agriculture2";
import Wedding2 from "./pages/categories/Wedding2";
import NotFound from "./pages/NotFound";
import SearchResults from "./pages/SearchResults";
import QuickBites from "./pages/subcategories/QuickBites";
import FastFood from "./pages/subcategories/FastFood";
import Beverages from "./pages/subcategories/Beverages";
import Minimart from "./pages/subcategories/Minimart";
import Pharmacy from "./pages/subcategories/Pharmacy";
import TraditionalKenyanFood from "./pages/subcategories/TraditionalKenyanFood";
import Butchery from "./pages/subcategories/Butchery";
import RoastedMaize from "./pages/subcategories/RoastedMaize";
import RoastedPeanuts from "./pages/subcategories/RoastedPeanuts";
import Mtura from "./pages/subcategories/Mtura";
import FreshProduce from "./pages/subcategories/FreshProduce";
import LiquorWines from "./pages/subcategories/LiquorWines";
import Fashion from "./pages/subcategories/Fashion";
import Eggs from "./pages/subcategories/Eggs";
import Jaba from "./pages/subcategories/Jaba";
import HairServices from "./pages/subcategories/HairServices";
import Nails from "./pages/subcategories/Nails";
import Massage from "./pages/subcategories/Massage";
import Makeup from "./pages/subcategories/Makeup";
import HouseCleaning from "./pages/subcategories/HouseCleaning";
import Laundry from "./pages/subcategories/Laundry";
import CarpetCleaning from "./pages/subcategories/CarpetCleaning";
import AirbnbCleaning from "./pages/subcategories/AirbnbCleaning";
import BoreholeWater from "./pages/subcategories/BoreholeWater";
import CarWash from "./pages/subcategories/CarWash";
import CarHire from "./pages/subcategories/CarHire";
import Errands from "./pages/subcategories/Errands";
import Printing from "./pages/subcategories/Printing";
import WaterRefills from "./pages/subcategories/WaterRefills";
import GasRefills from "./pages/subcategories/GasRefills";
import HouseHunting from "./pages/subcategories/HouseHunting";
import PhoneComputerRepairs from "./pages/subcategories/PhoneComputerRepairs";
import ApplianceRepairs from "./pages/subcategories/ApplianceRepairs";
import PlumbingRepairs from "./pages/subcategories/PlumbingRepairs";
import ElectricalRepairs from "./pages/subcategories/ElectricalRepairs";
import AirbnbListings from "./pages/subcategories/AirbnbListings";
import GiftBaskets from "./pages/subcategories/GiftBaskets";
import EventPlanning from "./pages/subcategories/EventPlanning";
import Cakes from "./pages/subcategories/Cakes";
import PartySupplies from "./pages/subcategories/PartySupplies";
import Photography from "./pages/subcategories/Photography";
import Entertainment from "./pages/subcategories/Entertainment";
import CategoryPage from "./pages/categories/[category]";

// New Vendor Portal Pages
import NewVendorDashboard from "./pages/vendor/NewVendorDashboard";
import AdvancedOrdersManagement from "./pages/vendor/AdvancedOrdersManagement";
import AdvancedProductManagement from "./pages/vendor/AdvancedProductManagement";
import MinimartManagement from "./pages/vendor/MinimartManagement";
import MinimartAnalytics from "./pages/vendor/MinimartAnalytics";
import MinimartCustomerManagement from "./pages/vendor/MinimartCustomerManagement";
import MinimartPage from "./pages/MinimartPage";
import VendorBookingManagement from "./pages/vendor/VendorBookingManagement";
import VendorCategoryManagement from "./pages/vendor/VendorCategoryManagement";
import VendorServiceManagement from "./pages/vendor/VendorServiceManagement";
import CustomerManagement from "./pages/vendor/CustomerManagement";
import MarketingCampaigns from "./pages/vendor/MarketingCampaigns";
import AnalyticsDashboard from "./pages/vendor/AnalyticsDashboard";
import Inbox from "./pages/Inbox";
import VendorStaff from "./pages/vendor/VendorStaff";
import VendorSettings from "./pages/vendor/VendorSettings";
import VendorPayoutsPage from "./pages/vendor/VendorPayoutsPage";
import SupportLiveChat from "./pages/SupportLiveChat";
import TrashCollection from "./pages/TrashCollection";
import TrashTracking from "./pages/TrashTracking";
import ComplianceDashboard from "./pages/ComplianceDashboard";

// Vibez Connect Pages - MtaaLoop Only
import VibezMtaaLoop from "./pages/vibez/MtaaLoop";
import VibezMtaaLoopRegister from "./pages/vibez/MtaaLoopRegister";
import VibezMtaaLoopLogin from "./pages/vibez/MtaaLoopLogin";
import VibezMtaaLoopDashboard from "./pages/vibez/MtaaLoopDashboard";
import VibezMtaaLoopChat from "./pages/vibez/MtaaLoopChat";
import VibezMtaaLoopProfile from "./pages/vibez/MtaaLoopProfile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <GamificationProvider>
      <ApartmentProvider>
        <CartProvider>
          <AddressProvider>
            <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
      <GlobalLayout>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/role-selection" element={<RoleSelection />} />
            <Route path="/auth/vendor-signup" element={<VendorSignup />} />
            <Route path="/auth/estate-signup" element={<EstateSignup />} />
            <Route path="/auth/rider-signup" element={<RiderSignup />} />
            <Route path="/pending-approval" element={<PendingApproval />} />
            <Route path="/staff-invite/:token" element={<StaffInvite />} />
            <Route path="/apartment-selection" element={
              <ProtectedRoute>
                <ApartmentSelection />
              </ProtectedRoute>
            } />
            <Route path="/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop" element={<VibezMtaaLoop />} />
            <Route path="/mtaaloop-mart" element={
              <ProtectedRoute>
                <MtaaLoopMart />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-laundromat" element={
              <ProtectedRoute>
                <MtaaLoopLaundromatCustomer />
              </ProtectedRoute>
            } />
            
            {/* Management Routes for all businesses */}
            <Route path="/management/laundry" element={
              <ProtectedRoute requiredRole="admin">
                <LaundryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/laundromat" element={
              <ProtectedRoute requiredRole="admin">
                <LaundryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/mart" element={
              <ProtectedRoute requiredRole="admin">
                <MartManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/liquor-store" element={
              <ProtectedRoute requiredRole="admin">
                <LiquorStoreManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/pharmacy" element={
              <ProtectedRoute requiredRole="admin">
                <PharmacyManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/restaurant" element={
              <ProtectedRoute requiredRole="admin">
                <RestaurantManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/butchery" element={
              <ProtectedRoute requiredRole="admin">
                <ButcheryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/hardware" element={
              <ProtectedRoute requiredRole="admin">
                <HardwareManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/salon" element={
              <ProtectedRoute requiredRole="admin">
                <SalonManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/gym" element={
              <ProtectedRoute requiredRole="admin">
                <GymManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/car-wash" element={
              <ProtectedRoute requiredRole="admin">
                <CarWashManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/electronics" element={
              <ProtectedRoute requiredRole="admin">
                <ElectronicsManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/stationery" element={
              <ProtectedRoute requiredRole="admin">
                <StationeryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/gas-station" element={
              <ProtectedRoute requiredRole="admin">
                <GasStationManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/pet-store" element={
              <ProtectedRoute requiredRole="admin">
                <PetStoreManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/bakery" element={
              <ProtectedRoute requiredRole="admin">
                <BakeryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/greengrocery" element={
              <ProtectedRoute requiredRole="admin">
                <GreengroceryManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/tailor" element={
              <ProtectedRoute requiredRole="admin">
                <TailorManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/dry-cleaner" element={
              <ProtectedRoute requiredRole="admin">
                <DryCleanManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/cybercafe" element={
              <ProtectedRoute requiredRole="admin">
                <CybercafeManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/mobile-money" element={
              <ProtectedRoute requiredRole="admin">
                <MobileMoneyManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/water-station" element={
              <ProtectedRoute requiredRole="admin">
                <WaterStationManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/barbershop" element={
              <ProtectedRoute requiredRole="admin">
                <BarbershopManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/spa" element={
              <ProtectedRoute requiredRole="admin">
                <SpaManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/dental-clinic" element={
              <ProtectedRoute requiredRole="admin">
                <DentalClinicManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/optical-shop" element={
              <ProtectedRoute requiredRole="admin">
                <OpticalShopManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/baby-shop" element={
              <ProtectedRoute requiredRole="admin">
                <BabyShopManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/boutique" element={
              <ProtectedRoute requiredRole="admin">
                <BoutiqueManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/furniture-store" element={
              <ProtectedRoute requiredRole="admin">
                <FurnitureStoreManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/plumber" element={
              <ProtectedRoute requiredRole="admin">
                <PlumberManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/electrician" element={
              <ProtectedRoute requiredRole="admin">
                <ElectricianManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/mechanic" element={
              <ProtectedRoute requiredRole="admin">
                <MechanicManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/tutor" element={
              <ProtectedRoute requiredRole="admin">
                <TutorManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/daycare" element={
              <ProtectedRoute requiredRole="admin">
                <DaycareManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/caterer" element={
              <ProtectedRoute requiredRole="admin">
                <CatererManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/florist" element={
              <ProtectedRoute requiredRole="admin">
                <FloristManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/courier" element={
              <ProtectedRoute requiredRole="admin">
                <CourierManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/locksmith" element={
              <ProtectedRoute requiredRole="admin">
                <LocksmithManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/pest-control" element={
              <ProtectedRoute requiredRole="admin">
                <PestControlManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/cleaning-service" element={
              <ProtectedRoute requiredRole="admin">
                <CleaningServiceManagement />
              </ProtectedRoute>
            } />
            <Route path="/management/event-planner" element={
              <ProtectedRoute requiredRole="admin">
                <EventPlannerManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/mtaaloop-liquor-store" element={
              <ProtectedRoute>
                <MtaaLoopLiquorStore />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-pharmacy" element={
              <ProtectedRoute>
                <MtaaLoopPharmacy />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-restaurant" element={
              <ProtectedRoute>
                <MtaaLoopRestaurant />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-minimart" element={
              <ProtectedRoute>
                <MtaaLoopMinimart />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-butchery" element={
              <ProtectedRoute>
                <MtaaLoopButchery />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-hardware" element={
              <ProtectedRoute>
                <MtaaLoopHardware />
              </ProtectedRoute>
            }
               />
            <Route path="/mtaaloop-salon" element={
              <ProtectedRoute>
                <MtaaLoopSalon />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-gym" element={
              <ProtectedRoute>
                <MtaaLoopGym />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-car-wash" element={
              <ProtectedRoute>
                <MtaaLoopCarWash />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-electronics" element={
              <ProtectedRoute>
                <MtaaLoopElectronics />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-stationery" element={
              <ProtectedRoute>
                <MtaaLoopStationery />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-gas-station" element={
              <ProtectedRoute>
                <MtaaLoopGasStation />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-pet-store" element={
              <ProtectedRoute>
                <MtaaLoopPetStore />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-bakery" element={
              <ProtectedRoute>
                <MtaaLoopBakery />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-greengrocery" element={
              <ProtectedRoute>
                <MtaaLoopGreengrocery />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-tailor" element={
              <ProtectedRoute>
                <MtaaLoopTailor />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-dry-cleaner" element={
              <ProtectedRoute>
                <MtaaLoopDryCleaner />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-cybercafe" element={
              <ProtectedRoute>
                <MtaaLoopCybercafe />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-mobile-money" element={
              <ProtectedRoute>
                <MtaaLoopMobileMoney />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-water-station" element={
              <ProtectedRoute>
                <MtaaLoopWaterStation />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-barbershop" element={
              <ProtectedRoute>
                <MtaaLoopBarbershop />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-spa" element={
              <ProtectedRoute>
                <MtaaLoopSpa />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-dental-clinic" element={
              <ProtectedRoute>
                <MtaaLoopDentalClinic />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-optical-shop" element={
              <ProtectedRoute>
                <MtaaLoopOpticalShop />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-baby-shop" element={
              <ProtectedRoute>
                <MtaaLoopBabyShop />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-boutique" element={
              <ProtectedRoute>
                <MtaaLoopBoutique />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-furniture-store" element={
              <ProtectedRoute>
                <MtaaLoopFurnitureStore />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-plumber" element={
              <ProtectedRoute>
                <MtaaLoopPlumber />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-electrician" element={
              <ProtectedRoute>
                <MtaaLoopElectrician />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-mechanic" element={
              <ProtectedRoute>
                <MtaaLoopMechanic />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-tutor" element={
              <ProtectedRoute>
                <MtaaLoopTutor />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-daycare" element={
              <ProtectedRoute>
                <MtaaLoopDaycare />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-caterer" element={
              <ProtectedRoute>
                <MtaaLoopCaterer />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-florist" element={
              <ProtectedRoute>
                <MtaaLoopFlorist />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-courier" element={
              <ProtectedRoute>
                <MtaaLoopCourier />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-locksmith" element={
              <ProtectedRoute>
                <MtaaLoopLocksmith />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-pest-control" element={
              <ProtectedRoute>
                <MtaaLoopPestControl />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-cleaning-service" element={
              <ProtectedRoute>
                <MtaaLoopCleaningService />
              </ProtectedRoute>
            } />
            <Route path="/mtaaloop-event-planner" element={
              <ProtectedRoute>
                <MtaaLoopEventPlanner />
              </ProtectedRoute>
            } />
            <Route path="/cart" element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
            <Route path="/trash-collection" element={
              <ProtectedRoute>
                <TrashCollection />
              </ProtectedRoute>
            } />
            <Route path="/payment/callback" element={<PaymentCallbackPage />} />
            <Route path="/paystack/callback" element={<PaystackCallback />} />
            <Route path="/payment-failed" element={<PaymentFailed />} />
            <Route path="/orders/:orderId" element={
              <ProtectedRoute>
                <OrderTracking />
              </ProtectedRoute>
            } />
            <Route path="/trash-tracking/:orderId" element={
              <ProtectedRoute>
                <TrashTracking />
              </ProtectedRoute>
            } />
            <Route path="/account" element={
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            } />
            <Route path="/account/addresses" element={
              <ProtectedRoute>
                <Addresses />
              </ProtectedRoute>
            } />
            <Route path="/account/payments" element={
              <ProtectedRoute>
                <PaymentMethods />
              </ProtectedRoute>
            } />
            <Route path="/account/reviews" element={
              <ProtectedRoute>
                <Reviews />
              </ProtectedRoute>
            } />
            <Route path="/account/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />
            <Route path="/account/wallet" element={
              <ProtectedRoute>
                <Wallet />
              </ProtectedRoute>
            } />
            <Route path="/account/orders" element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            } />
            <Route path="/inbox" element={
              <ProtectedRoute>
                <Inbox />
              </ProtectedRoute>
            } />
            <Route path="/refer" element={
              <ProtectedRoute>
                <Refer />
              </ProtectedRoute>
            } />
            <Route path="/help" element={<Help />} />
            <Route path="/food-drinks" element={<FoodDrinks />} />
            <Route path="/food-drinks-db" element={
              <ProtectedRoute>
                <FoodDrinks2 />
              </ProtectedRoute>
            } />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="/shopping-db" element={
              <ProtectedRoute>
                <Shopping2 />
              </ProtectedRoute>
            } />
            <Route path="/health" element={<Health />} />
            <Route path="/health-db" element={
              <ProtectedRoute>
                <HealthWellness2 />
              </ProtectedRoute>
            } />
            <Route path="/beauty" element={<Beauty />} />
            <Route path="/beauty-db" element={
              <ProtectedRoute>
                <BeautySpa2 />
              </ProtectedRoute>
            } />
            <Route path="/home-services" element={<HomeServices />} />
            <Route path="/home-services-db" element={
              <ProtectedRoute>
                <HomeServices2 />
              </ProtectedRoute>
            } />
            <Route path="/repairs" element={<Repairs />} />
            <Route path="/liquor" element={<Liquor />} />
            <Route path="/liquor-db" element={
              <ProtectedRoute>
                <Liquor2 />
              </ProtectedRoute>
            } />
            <Route path="/khat" element={<Khat />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/transport-db" element={
              <ProtectedRoute>
                <TransportCar2 />
              </ProtectedRoute>
            } />
            <Route path="/essentials" element={<Essentials />} />
            <Route path="/essentials-db" element={
              <ProtectedRoute>
                <LivingEssentials2 />
              </ProtectedRoute>
            } />
            <Route path="/special-occasions" element={<SpecialOccasions />} />
            <Route path="/special-occasions-db" element={
              <ProtectedRoute>
                <SpecialOccasions2 />
              </ProtectedRoute>
            } />
            <Route path="/pharmacy-db" element={
              <ProtectedRoute>
                <PharmacyPage />
              </ProtectedRoute>
            } />
            <Route path="/baby-kids-db" element={
              <ProtectedRoute>
                <BabyKids2 />
              </ProtectedRoute>
            } />
            <Route path="/logistics-db" element={
              <ProtectedRoute>
                <Logistics2 />
              </ProtectedRoute>
            } />
            <Route path="/accommodation-db" element={
              <ProtectedRoute>
                <Accommodation2 />
              </ProtectedRoute>
            } />
            <Route path="/flowers-gifts-db" element={
              <ProtectedRoute>
                <FlowersGifts2 />
              </ProtectedRoute>
            } />
            <Route path="/utilities-db" element={
              <ProtectedRoute>
                <Utilities2 />
              </ProtectedRoute>
            } />
            <Route path="/security-db" element={
              <ProtectedRoute>
                <Security2 />
              </ProtectedRoute>
            } />
            <Route path="/religious-db" element={
              <ProtectedRoute>
                <Religious2 />
              </ProtectedRoute>
            } />
            <Route path="/creative-db" element={
              <ProtectedRoute>
                <Creative2 />
              </ProtectedRoute>
            } />
            <Route path="/construction-db" element={
              <ProtectedRoute>
                <Construction2 />
              </ProtectedRoute>
            } />
            <Route path="/agriculture-db" element={
              <ProtectedRoute>
                <Agriculture2 />
              </ProtectedRoute>
            } />
            <Route path="/wedding-db" element={
              <ProtectedRoute>
                <Wedding2 />
              </ProtectedRoute>
            } />
            <Route path="/categories/:category" element={<CategoryPage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/subcategory/quick-bites" element={<QuickBites />} />
            <Route path="/subcategory/fast-food" element={<FastFood />} />
            <Route path="/subcategory/beverages" element={<Beverages />} />
            <Route path="/subcategory/minimart" element={<Minimart />} />
            <Route path="/subcategory/pharmacy" element={<Pharmacy />} />
            <Route path="/subcategory/traditional-kenyan-food" element={<TraditionalKenyanFood />} />
            <Route path="/subcategory/butchery" element={<Butchery />} />
            <Route path="/subcategory/roasted-maize" element={<RoastedMaize />} />
            <Route path="/subcategory/roasted-peanuts" element={<RoastedPeanuts />} />
            <Route path="/subcategory/mtura" element={<Mtura />} />
            <Route path="/subcategory/fresh-produce" element={<FreshProduce />} />
            <Route path="/subcategory/liquor-wines" element={<LiquorWines />} />
            <Route path="/subcategory/fashion" element={<Fashion />} />
            <Route path="/subcategory/eggs" element={<Eggs />} />
            <Route path="/subcategory/jaba" element={<Jaba />} />
            <Route path="/subcategory/hair-services" element={<HairServices />} />
            <Route path="/subcategory/nails" element={<Nails />} />
            <Route path="/subcategory/massage" element={<Massage />} />
            <Route path="/subcategory/makeup" element={<Makeup />} />
            <Route path="/subcategory/house-cleaning" element={<HouseCleaning />} />
            <Route path="/subcategory/laundry" element={<Laundry />} />
            <Route path="/subcategory/carpet-cleaning" element={<CarpetCleaning />} />
            <Route path="/subcategory/airbnb-cleaning" element={<AirbnbCleaning />} />
            <Route path="/subcategory/borehole-water" element={<BoreholeWater />} />
            <Route path="/subcategory/car-wash" element={<CarWash />} />
            <Route path="/subcategory/car-hire" element={<CarHire />} />
            <Route path="/subcategory/errands" element={<Errands />} />
            <Route path="/subcategory/printing" element={<Printing />} />
            <Route path="/subcategory/water-refills" element={<WaterRefills />} />
            <Route path="/subcategory/gas-refills" element={<GasRefills />} />
            <Route path="/subcategory/house-hunting" element={<HouseHunting />} />
            <Route path="/subcategory/PhoneComouterRepairs" element={<PhoneComputerRepairs />} />
            <Route path="/subcategory/appliance-repairs" element={<ApplianceRepairs />} />
            <Route path="/subcategory/plumbing-repairs" element={<PlumbingRepairs />} />
            <Route path="/subcategory/electrical-repairs" element={<ElectricalRepairs />} />
            <Route path="/subcategory/airbnb-listings" element={<AirbnbListings />} />
            <Route path="/subcategory/gift-baskets" element={<GiftBaskets />} />
            <Route path="/subcategory/event-planning" element={<EventPlanning />} />
            <Route path="/subcategory/cakes" element={<Cakes />} />
            <Route path="/subcategory/party-supplies" element={<PartySupplies />} />
            <Route path="/subcategory/photography" element={<Photography />} />
            <Route path="/subcategory/entertainment" element={<Entertainment />} />
            <Route path="/support-live-chat" element={<SupportLiveChat />} />
            
            {/* Admin routes */}
            <Route path="/admin/dashboard" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
                <div style={{marginTop:20}}>
                  <a href="/admin/inbox" style={{color:'#2563eb',fontWeight:'bold',textDecoration:'underline'}}>Open Inbox</a>
                </div>
              </ProtectedRoute>
            } />
            <Route path="/admin/inbox" element={
              <ProtectedRoute requiredRole="admin">
                <Inbox />
              </ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute requiredRole="admin">
                <UserManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/vendor-approvals" element={
              <ProtectedRoute requiredRole="admin">
                <VendorApprovals />
              </ProtectedRoute>
            } />
            <Route path="/admin/estate-approvals" element={
              <ProtectedRoute requiredRole="admin">
                <EstateApprovals />
              </ProtectedRoute>
            } />
            <Route path="/admin/estates/*" element={
              <ProtectedRoute requiredRole="admin">
                <EstateManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/rider-approvals" element={
              <ProtectedRoute requiredRole="admin">
                <RiderApprovals />
              </ProtectedRoute>
            } />

            <Route path="/admin/manage-mtaaloop-mart" element={
              <ProtectedRoute requiredRole="admin">
                <ManageMtaaLoopMart />
              </ProtectedRoute>
            } />

            <Route path="/admin/payouts" element={
              <ProtectedRoute requiredRole="admin">
                <AdminVendorPayouts />
              </ProtectedRoute>
            } />

            {/* Admin live chat assignment route */}
            <Route path="/admin/live-chat-assign" element={
              <ProtectedRoute requiredRole="admin">
                <AdminLiveChatAssign />
              </ProtectedRoute>
            } />

            {/* Admin compliance dashboard route */}
            <Route path="/admin/compliance" element={
              <ProtectedRoute requiredRole="admin">
                <ComplianceDashboard />
              </ProtectedRoute>
            } />

            {/* Vendor routes */}
            <Route path="/vendor/dashboard" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <NewVendorDashboard />
              </ProtectedRoute>
            } />
            <Route path="/vendor/portal" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <NewVendorDashboard />
              </ProtectedRoute>
            } />
            <Route path="/vendor/orders" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <AdvancedOrdersManagement />
              </ProtectedRoute>
            } />
            <Route path="/vendor/categories" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <VendorCategoryManagement />
              </ProtectedRoute>
            } />
            <Route path="/vendor/products" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <AdvancedProductManagement />
              </ProtectedRoute>
            } />
            <Route path="/vendor/minimart" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <MinimartManagement />
              </ProtectedRoute>
            } />
            <Route
              path="/vendor/services"
              element={
                <ProtectedRoute requiredRole="vendor" requireApproval>
                  <VendorServiceManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/bookings"
              element={
                <ProtectedRoute requiredRole="vendor" requireApproval>
                  <VendorBookingManagement />
                </ProtectedRoute>
              }
            />
            <Route path="/vendor/customers" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <CustomerManagement />
              </ProtectedRoute>
            } />
            <Route path="/vendor/minimart-customers" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <MinimartCustomerManagement />
              </ProtectedRoute>
            } />
            <Route path="/vendor/marketing" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <MarketingCampaigns />
              </ProtectedRoute>
            } />
            <Route path="/vendor/analytics" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <AnalyticsDashboard />
              </ProtectedRoute>
            } />
            <Route path="/vendor/minimart-analytics" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <MinimartAnalytics />
              </ProtectedRoute>
            } />
            <Route path="/vendor/communications" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <Inbox />
              </ProtectedRoute>
            } />
            {/* 👇 NEW STAFF ROUTE */}
            <Route
              path="/vendor/staff"
              element={
                <ProtectedRoute requiredRole="vendor" requireApproval>
                  <VendorStaff />
                </ProtectedRoute>
              }
            />
            <Route path="/vendor/settings" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <VendorSettings />
              </ProtectedRoute>
            } />

            <Route path="/vendor/payouts" element={
              <ProtectedRoute requiredRole="vendor" requireApproval>
                <VendorPayoutsPage />
              </ProtectedRoute>
            } />

            {/* Estate routes - Dashboard removed, estate managers now go through admin */}

            {/* Rider routes */}
            <Route path="/rider/dashboard" element={
              <ProtectedRoute requiredRole="rider" requireApproval>
                <RiderDashboard />
              </ProtectedRoute>
            } />
            <Route path="/rider/profile" element={
              <ProtectedRoute requiredRole="rider" requireApproval>
                <RiderProfile />
              </ProtectedRoute>
            } />

            {/* Vendor Storefront routes (for customers) - Must come AFTER vendor portal routes */}
            <Route path="/vendor/:vendorSlug" element={<VendorHome />} />
            <Route path="/vendor/:vendorSlug/category/:categorySlug" element={<VendorCategory />} />
            <Route path="/vendor/:vendorSlug/category/:categorySlug/:subcategorySlug" element={<VendorSubcategory />} />
            <Route path="/vendor/:vendorSlug/product/:productSlug" element={<ProductDetail />} />
            <Route path="/minimart/:vendorId" element={<MinimartPage />} />
            {/* Vibez Connect Routes - MtaaLoop Only */}
            <Route path="/vibez/mtaaloop" element={<VibezMtaaLoop />} />
            <Route path="/vibez/mtaaloop/register" element={<VibezMtaaLoopRegister />} />
            <Route path="/vibez/mtaaloop/login" element={<VibezMtaaLoopLogin />} />
            <Route path="/vibez/mtaaloop/dashboard" element={<VibezMtaaLoopDashboard />} />
            <Route path="/vibez/mtaaloop/chat" element={<VibezMtaaLoopChat />} />
            <Route path="/vibez/mtaaloop/profile" element={<VibezMtaaLoopProfile />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </GlobalLayout>
        </BrowserRouter>
            </TooltipProvider>
          </AddressProvider>
        </CartProvider>
      </ApartmentProvider>
    </GamificationProvider>
  </QueryClientProvider>
);

export default App;
