import { Star, MapPin, Building2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";

export const SocialProof = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Already Trusted By</h2>
          <p className="text-xl text-gray-600">Real apartment communities using Mtaalopp today</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Royal Suburbs by Tsavo */}
          <div className="bg-emerald-50 rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Royal Suburbs by Tsavo</h3>
                <div className="flex flex-wrap gap-3 mb-3">
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700">
                    2,000 Units
                  </span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700">
                    4 Phases
                  </span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700">
                    500 Units per Phase
                  </span>
                </div>
                <p className="text-gray-700">
                  The largest apartment community on Mtaalopp. Residents enjoy access to vendors 
                  from all phases plus nearby businesses within 500m radius. Fast deliveries, strong community.
                </p>
              </div>
            </div>
          </div>

          {/* Coming Soon Card */}
          <div className="bg-gray-100 rounded-2xl p-8 text-center border-2 border-dashed border-gray-300">
            <h3 className="text-2xl font-bold mb-4 text-gray-700">Your Apartment Building Coming Soon</h3>
            <p className="text-gray-600 mb-6">
              Don't see your building? Register it and we'll set up your exclusive marketplace.
            </p>
            <Button 
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => navigate('/auth/signup')}
            >
              Register Your Building
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 text-center">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">1,500+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">40+</div>
              <div className="text-sm text-gray-600">Active Vendors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">1</div>
              <div className="text-sm text-gray-600">Apartment Complex</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
