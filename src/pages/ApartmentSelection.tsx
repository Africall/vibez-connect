import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Building2, MapPin } from "lucide-react";

const ApartmentSelection = () => {
  const navigate = useNavigate();
  const [selectedApartment, setSelectedApartment] = useState("");
  const [selectedPhase, setSelectedPhase] = useState("");
  const [houseNumber, setHouseNumber] = useState("");

  const handleContinue = () => {
    navigate("/home");
  };

  const handleSkip = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-8">
        {!selectedApartment ? (
          <div className="space-y-6">
            <div className="text-center">
              <Building2 className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h1 className="text-3xl font-bold mb-2">Live in an Apartment?</h1>
              <p className="text-muted-foreground">
                Select your apartment for faster delivery and exclusive deals
              </p>
            </div>

            <div>
              <Label htmlFor="search">Search Apartments</Label>
              <Input
                id="search"
                type="text"
                placeholder="Search for your apartment complex..."
                className="mb-4"
              />
            </div>

            <div className="space-y-3">
              <Card
                className="p-4 cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedApartment("royal-suburbs")}
              >
                <div className="flex items-center gap-3">
                  <Building2 className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Royal Suburbs by Tsavo</h3>
                    <p className="text-sm text-muted-foreground">4 Phases Available</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 cursor-pointer hover:border-primary transition-colors opacity-50">
                <div className="flex items-center gap-3">
                  <Building2 className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <h3 className="font-semibold">Other Apartments</h3>
                    <p className="text-sm text-muted-foreground">Coming Soon</p>
                  </div>
                </div>
              </Card>
            </div>

            <Button onClick={handleSkip} variant="outline" className="w-full" size="lg">
              Skip - Use General Location
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h1 className="text-3xl font-bold mb-2">Select Your Phase</h1>
              <p className="text-muted-foreground">Royal Suburbs by Tsavo</p>
            </div>

            <RadioGroup value={selectedPhase} onValueChange={setSelectedPhase}>
              <div className="space-y-3">
                {["Phase 1", "Phase 2", "Phase 3", "Phase 4"].map((phase) => (
                  <Card
                    key={phase}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedPhase === phase ? "border-primary bg-primary/5" : ""
                    }`}
                    onClick={() => setSelectedPhase(phase)}
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value={phase} id={phase} />
                      <Label htmlFor={phase} className="cursor-pointer flex-1">
                        {phase}
                      </Label>
                    </div>
                  </Card>
                ))}
              </div>
            </RadioGroup>

            <div>
              <Label htmlFor="house">House/Unit Number (Optional)</Label>
              <Input
                id="house"
                type="text"
                placeholder="e.g., B204"
                value={houseNumber}
                onChange={(e) => setHouseNumber(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setSelectedApartment("")}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button onClick={handleContinue} className="flex-1" size="lg">
                Continue
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ApartmentSelection;
