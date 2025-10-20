import { useState } from "react";
import { Building2, Search, Check, Plus, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface Apartment {
  id: string;
  name: string;
  phase?: number;
  unitCount: number;
  hasPhases: boolean;
  phaseCount?: number;
}

interface ApartmentSwitcherProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentApartment: Apartment | null;
  onApartmentSelect: (apartment: Apartment) => void;
}

// Mock data - replace with real data from your backend
const APARTMENTS: Apartment[] = [
  {
    id: "royal-suburbs-phase-1",
    name: "Royal Suburbs by Tsavo",
    phase: 1,
    unitCount: 500,
    hasPhases: true,
    phaseCount: 4,
  },
  {
    id: "royal-suburbs-phase-2",
    name: "Royal Suburbs by Tsavo",
    phase: 2,
    unitCount: 500,
    hasPhases: true,
    phaseCount: 4,
  },
  {
    id: "royal-suburbs-phase-3",
    name: "Royal Suburbs by Tsavo",
    phase: 3,
    unitCount: 500,
    hasPhases: true,
    phaseCount: 4,
  },
  {
    id: "royal-suburbs-phase-4",
    name: "Royal Suburbs by Tsavo",
    phase: 4,
    unitCount: 500,
    hasPhases: true,
    phaseCount: 4,
  },
  {
    id: "greenview-apartments",
    name: "Greenview Apartments",
    unitCount: 300,
    hasPhases: false,
  },
];

export function ApartmentSwitcher({
  open,
  onOpenChange,
  currentApartment,
  onApartmentSelect,
}: ApartmentSwitcherProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApartments = APARTMENTS.filter((apt) =>
    `${apt.name}${apt.phase ? ` Phase ${apt.phase}` : ""}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const handleSelect = (apartment: Apartment) => {
    console.log("🏢 Apartment selected:", apartment);
    onApartmentSelect(apartment);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Change Your Apartment</DialogTitle>
          <DialogDescription>
            Select a different apartment building to see its marketplace
          </DialogDescription>
        </DialogHeader>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search apartments..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Apartment List */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredApartments.map((apartment) => {
            const isSelected = currentApartment?.id === apartment.id;
            return (
              <button
                key={apartment.id}
                onClick={() => handleSelect(apartment)}
                className={`w-full p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left ${
                  isSelected ? "border-primary bg-primary/5" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Building2 className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">
                        {apartment.name}
                        {apartment.phase && ` - Phase ${apartment.phase}`}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {apartment.hasPhases
                          ? `${apartment.phaseCount} phases • `
                          : ""}
                        {apartment.unitCount} units
                      </p>
                      {apartment.hasPhases && (
                        <p className="text-xs text-primary mt-1">
                          Access to all phases & vendors
                        </p>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Register New Apartment */}
        <div className="pt-4 border-t">
          <Button
            variant="outline"
            className="w-full border-primary text-primary hover:bg-primary/10"
            onClick={() => {
              navigate("/apartment-selection");
              onOpenChange(false);
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Register New Apartment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
