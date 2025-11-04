import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Building2, Image, Sparkles, CheckCircle2, ArrowRight, ArrowLeft, Loader2, Check } from "lucide-react";
import { FileUploadZone } from "@/components/estate/FileUploadZone";

const KENYA_COUNTIES = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Malindi", "Kitale", "Garissa", "Kakamega", "Naivasha", "Nyeri", "Machakos", "Meru"];
const ESTATE_TYPES = [
  { value: "apartment_complex", label: "Apartment Complex" },
  { value: "gated_community", label: "Gated Community" },
  { value: "residential_estate", label: "Residential Estate" },
  { value: "mixed_use_development", label: "Mixed-Use Development" },
  { value: "townhouse_complex", label: "Townhouse Complex" },
  { value: "condominiums", label: "Condominiums" }
];
const ESTATE_AMENITIES = [
  "Swimming Pool", 
  "Gym/Fitness Center", 
  "Playground", 
  "Clubhouse", 
  "24/7 Security", 
  "Backup Generator",
  "Borehole Water",
  "Ample Parking",
  "CCTV Surveillance",
  "Landscaped Gardens",
  "Kids Play Area",
  "Tennis Court",
  "Basketball Court",
  "Jogging Track",
  "Laundry Services",
  "Garbage Collection"
];

type UploadedFile = { id: string; name: string; size: number; type: string; url?: string; preview?: string; };

export default function EstateSignup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [estateInfo, setEstateInfo] = useState({ 
    estateName: "", 
    estateType: "apartment_complex", 
    totalUnits: 50, 
    location: "", 
    address: "", 
    postalCode: "", 
    county: "", 
    description: ""
  });
  const [estatePhotos, setEstatePhotos] = useState<UploadedFile[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!estateInfo.estateName || !estateInfo.location || !estateInfo.county || !estateInfo.address) {
          toast.error("Please fill in all required fields");
          return false;
        }
        return true;
      case 2:
        if (estatePhotos.length === 0) {
          toast.error("Please upload at least one estate photo");
          return false;
        }
        return true;
      case 3:
        // Amenities are optional
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => { if (validateStep(currentStep)) { setCurrentStep(Math.min(currentStep + 1, totalSteps)); window.scrollTo(0, 0); } };
  const prevStep = () => { setCurrentStep(Math.max(currentStep - 1, 1)); window.scrollTo(0, 0); };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setLoading(true);
    try {
      const slug = estateInfo.estateName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const { error: estateError } = await supabase.from("estates").insert({
        name: estateInfo.estateName, 
        slug, 
        estate_type: estateInfo.estateType, 
        location: estateInfo.location, 
        county: estateInfo.county, 
        address: estateInfo.address,
        postal_code: estateInfo.postalCode, 
        total_units: estateInfo.totalUnits, 
        description: estateInfo.description,
        amenities: selectedAmenities,
        is_approved: false
      });
      if (estateError) throw estateError;
<<<<<<< HEAD
      toast.success("Estate registration submitted successfully! You'll be notified via email once approved.");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "An error occurred during registration");
=======
      toast.success("Estate registration submitted successfully!");
      navigate("/pending-approval");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message || "An error occurred during registration");
      } else {
        toast.error("An error occurred during registration");
      }
>>>>>>> 15a35229fb32068fca87819ef4d1a8684348b422
    } finally {
      setLoading(false);
    }
  };

  const toggleAmenity = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-2xl border-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur">
        <CardHeader className="space-y-4 pb-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Estate Registration
              </CardTitle>
              <CardDescription className="text-base">Step {currentStep} of {totalSteps}</CardDescription>
            </div>
            <Badge variant="outline" className="text-lg px-6 py-2 font-semibold border-2 border-blue-200 dark:border-blue-700">
              {Math.round(progress)}%
            </Badge>
          </div>
          <Progress value={progress} className="h-3 bg-gray-200 dark:bg-gray-700" />
        </CardHeader>
        <CardContent className="pt-6">
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center gap-4 mb-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                  <Building2 className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Estate Information</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Tell us about your estate</p>
                </div>
              </div>
              <div className="space-y-5">
                <div>
                  <Label htmlFor="estateName" className="text-base font-semibold">Estate Name <span className="text-red-500">*</span></Label>
                  <Input id="estateName" value={estateInfo.estateName} onChange={(e) => setEstateInfo({ ...estateInfo, estateName: e.target.value })} placeholder="Greenview Estate" className="mt-2 h-12 text-base" />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="estateType" className="text-base font-semibold">Estate Type <span className="text-red-500">*</span></Label>
                    <Select value={estateInfo.estateType} onValueChange={(value) => setEstateInfo({ ...estateInfo, estateType: value })}>
                      <SelectTrigger className="mt-2 h-12"><SelectValue /></SelectTrigger>
                      <SelectContent>{ESTATE_TYPES.map(type => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-base font-semibold">Total Units</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Slider value={[estateInfo.totalUnits]} onValueChange={([value]) => setEstateInfo({ ...estateInfo, totalUnits: value })} min={1} max={500} className="flex-1" />
                      <Badge variant="secondary" className="min-w-[70px] justify-center text-base h-12 px-4">{estateInfo.totalUnits}</Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description" className="text-base font-semibold">Description</Label>
                  <Textarea id="description" value={estateInfo.description} onChange={(e) => setEstateInfo({ ...estateInfo, description: e.target.value })} rows={3} placeholder="Brief description of your estate..." className="mt-2" />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="location" className="text-base font-semibold">Location <span className="text-red-500">*</span></Label>
                    <Input id="location" value={estateInfo.location} onChange={(e) => setEstateInfo({ ...estateInfo, location: e.target.value })} placeholder="Karen, Nairobi" className="mt-2 h-12" />
                  </div>
                  <div>
                    <Label htmlFor="county" className="text-base font-semibold">County <span className="text-red-500">*</span></Label>
                    <Select value={estateInfo.county} onValueChange={(value) => setEstateInfo({ ...estateInfo, county: value })}>
                      <SelectTrigger className="mt-2 h-12"><SelectValue placeholder="Select county" /></SelectTrigger>
                      <SelectContent>{KENYA_COUNTIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="address" className="text-base font-semibold">Address <span className="text-red-500">*</span></Label>
                    <Input id="address" value={estateInfo.address} onChange={(e) => setEstateInfo({ ...estateInfo, address: e.target.value })} placeholder="Street address" className="mt-2 h-12" />
                  </div>
                  <div>
                    <Label htmlFor="postalCode" className="text-base font-semibold">Postal Code</Label>
                    <Input id="postalCode" value={estateInfo.postalCode} onChange={(e) => setEstateInfo({ ...estateInfo, postalCode: e.target.value })} placeholder="00100" className="mt-2 h-12" />
                  </div>
                </div>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center gap-4 mb-8 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 rounded-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                  <Image className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Estate Photos</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Showcase your estate</p>
                </div>
              </div>
              <div className="space-y-6">
                <FileUploadZone 
                  title="Estate Photos" 
                  description="Upload high-quality photos of your estate (entrance, buildings, amenities, etc.)" 
                  acceptedFileTypes="image/*" 
                  maxFiles={10} 
                  required
                  onFilesChange={(files) => setEstatePhotos(files)} 
                  existingFiles={estatePhotos} 
                />
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 p-5 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-blue-700 dark:text-blue-300">💡 Pro Tip:</strong> High-quality photos significantly improve trust and interest. 
                    Include diverse shots: entrance gates, building exteriors, parking areas, landscaping, and key amenities.
                  </p>
                </div>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="flex items-center gap-4 mb-8 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-xl">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Estate Amenities</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Select available facilities</p>
                </div>
              </div>
              <div className="space-y-5">
                <div>
                  <Label className="text-base font-semibold">Available Amenities</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-4">Select all amenities your estate offers</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {ESTATE_AMENITIES.map(amenity => (
                      <Card 
                        key={amenity} 
                        className={`p-4 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedAmenities.includes(amenity) 
                            ? "border-2 border-green-500 bg-green-50 dark:bg-green-950/30 shadow-md" 
                            : "border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-700"
                        }`} 
                        onClick={() => toggleAmenity(amenity)}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                            selectedAmenities.includes(amenity)
                              ? "bg-green-500 border-green-500"
                              : "border-gray-300 dark:border-gray-600"
                          }`}>
                            {selectedAmenities.includes(amenity) && <Check className="h-3 w-3 text-white" />}
                          </div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{amenity}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 p-5 rounded-xl border border-green-200 dark:border-green-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong className="text-green-700 dark:text-green-300">✨ Selected:</strong> {selectedAmenities.length} {selectedAmenities.length === 1 ? 'amenity' : 'amenities'}
                    {selectedAmenities.length > 0 && " - Showcasing these features will attract more residents!"}
                  </p>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 p-5 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    <strong className="text-blue-700 dark:text-blue-300">📧 What's Next?</strong> After submitting your registration, our admin team will review your estate information and contact you regarding the approval status.
                  </p>
                </div>
              </div>
            </div>
          )}
          <div className="flex gap-4 mt-10">
            {currentStep > 1 && (
              <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12 text-base font-semibold border-2">
                <ArrowLeft className="h-5 w-5 mr-2" />Back
              </Button>
            )}
            {currentStep < totalSteps ? (
              <Button type="button" onClick={nextStep} className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                Next<ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            ) : (
              <Button type="button" onClick={handleSubmit} disabled={loading} className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                {loading ? <><Loader2 className="h-5 w-5 mr-2 animate-spin" />Submitting...</> : <><CheckCircle2 className="h-5 w-5 mr-2" />Submit Registration</>}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
