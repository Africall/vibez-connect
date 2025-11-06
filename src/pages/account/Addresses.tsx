import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Plus, Home, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Addresses = () => {
  const addresses = [
    {
      id: 1,
      type: "Home",
      icon: Home,
      name: "Home Address",
      address: "Royal Suburbs Phase 2, Apartment 204",
      city: "Nairobi",
      isDefault: true,
    },
    {
      id: 2,
      type: "Work",
      icon: Briefcase,
      name: "Work Address",
      address: "Westlands Office Park, 3rd Floor",
      city: "Nairobi",
      isDefault: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/account">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">📍 Saved Addresses</h1>
        </div>

        <Button className="w-full mb-6">
          <Plus className="h-4 w-4 mr-2" />
          Add New Address
        </Button>

        <div className="space-y-4">
          {addresses.map((addr) => {
            const Icon = addr.icon;
            return (
              <Card key={addr.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{addr.name}</h3>
                      {addr.isDefault && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          Default
                        </span>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground ml-13">
                  {addr.address}
                </p>
                <p className="text-sm text-muted-foreground ml-13">{addr.city}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Addresses;
