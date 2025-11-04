import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Building2, User, Briefcase, FileText, Settings, CheckCircle2, ArrowRight, ArrowLeft, Loader2, Lock, Eye, EyeOff, Check } from "lucide-react";
import { FileUploadZone } from "@/components/estate/FileUploadZone";
import { AmenityPicker } from "@/components/estate/AmenityPicker";

const KENYA_COUNTIES = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Malindi", "Kitale", "Garissa", "Kakamega", "Naivasha", "Nyeri", "Machakos", "Meru"];
const ESTATE_TYPES = [
  { value: "apartment_complex", label: "Apartment Complex" },
  { value: "gated_community", label: "Gated Community" },
  { value: "residential_estate", label: "Residential Estate" },
  { value: "mixed_use_development", label: "Mixed-Use Development" },
  { value: "townhouse_complex", label: "Townhouse Complex" },
  { value: "condominiums", label: "Condominiums" }
];
const SERVICE_CATEGORIES = ["Food & Drinks", "Shopping", "Health & Wellness", "Beauty & Spa", "Home Services", "Transport & Car", "Living Essentials", "Special Occasions"];

type UploadedFile = { id: string; name: string; size: number; type: string; url?: string; preview?: string; };

export default function EstateSignup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [personalInfo, setPersonalInfo] = useState({ fullName: "", jobTitle: "estate_manager", email: "", phone: "", altPhone: "" });
  const [estateInfo, setEstateInfo] = useState({ estateName: "", estateType: "apartment_complex", totalUnits: 50, location: "", address: "", postalCode: "", county: "", description: "" });
  const [managementDetails, setManagementDetails] = useState({ managementCompany: "", companyRegNumber: "", yearsManaging: 1, officeLocation: "" });
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [documentation, setDocumentation] = useState({ registrationDocs: [] as UploadedFile[], authorizationLetter: [] as UploadedFile[], managerIdCopy: [] as UploadedFile[], estatePhotos: [] as UploadedFile[] });
  const [platformSettings, setPlatformSettings] = useState({ vendorApproval: "manual_approve", allowedCategories: [] as string[], specialInstructions: "", operatingHoursStart: "06:00", operatingHoursEnd: "23:00" });
  const [accountSetup, setAccountSetup] = useState({ password: "", confirmPassword: "", agreedToAuth: false, agreedToTerms: false, agreedToAccuracy: false, agreedToPrivacy: false });

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!personalInfo.fullName || !personalInfo.email || !personalInfo.phone) {
          toast.error("Please fill in all required fields");
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalInfo.email)) {
          toast.error("Please enter a valid email address");
          return false;
        }
        return true;
      case 2:
        if (!estateInfo.estateName || !estateInfo.location || !estateInfo.county || !estateInfo.address) {
          toast.error("Please fill in all required estate information");
          return false;
        }
        return true;
      case 3:
        if (!managementDetails.managementCompany || !managementDetails.officeLocation) {
          toast.error("Please fill in all required management details");
          return false;
        }
        return true;
      case 4:
        if (documentation.authorizationLetter.length === 0 || documentation.managerIdCopy.length === 0) {
          toast.error("Authorization letter and Manager ID are required");
          return false;
        }
        return true;
      case 5:
        if (platformSettings.allowedCategories.length === 0) {
          toast.error("Please select at least one service category");
          return false;
        }
        return true;
      case 6:
        if (!accountSetup.password || accountSetup.password.length < 8) {
          toast.error("Password must be at least 8 characters");
          return false;
        }
        if (accountSetup.password !== accountSetup.confirmPassword) {
          toast.error("Passwords do not match");
          return false;
        }
        if (!accountSetup.agreedToAuth || !accountSetup.agreedToTerms || !accountSetup.agreedToAccuracy || !accountSetup.agreedToPrivacy) {
          toast.error("Please agree to all required terms");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => { if (validateStep(currentStep)) { setCurrentStep(Math.min(currentStep + 1, totalSteps)); window.scrollTo(0, 0); } };
  const prevStep = () => { setCurrentStep(Math.max(currentStep - 1, 1)); window.scrollTo(0, 0); };

  const handleSubmit = async () => {
    if (!validateStep(6)) return;
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: personalInfo.email,
        password: accountSetup.password,
        options: { emailRedirectTo: `${window.location.origin}/`, data: { full_name: personalInfo.fullName, phone: personalInfo.phone } }
      });
      if (authError) throw authError;
      if (!authData.user) throw new Error("User creation failed");
      const slug = estateInfo.estateName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const { error: estateError } = await supabase.from("estates").insert({
        name: estateInfo.estateName, slug, estate_type: estateInfo.estateType, location: estateInfo.location, county: estateInfo.county, address: estateInfo.address,
        postal_code: estateInfo.postalCode, total_units: estateInfo.totalUnits, description: estateInfo.description, manager_id: authData.user.id,
        manager_name: personalInfo.fullName, job_title: personalInfo.jobTitle, manager_phone: personalInfo.phone, manager_alt_phone: personalInfo.altPhone,
        manager_email: personalInfo.email, management_company: managementDetails.managementCompany, company_registration_number: managementDetails.companyRegNumber,
        years_managing: managementDetails.yearsManaging, office_location: managementDetails.officeLocation, amenities: selectedAmenities,
        vendor_approval_setting: platformSettings.vendorApproval, allowed_service_categories: platformSettings.allowedCategories,
        special_instructions: platformSettings.specialInstructions, operating_hours: { start: platformSettings.operatingHoursStart, end: platformSettings.operatingHoursEnd }, is_approved: false
      });
      if (estateError) throw estateError;
      toast.success("Estate registration submitted successfully!");
      navigate("/pending-approval");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message || "An error occurred during registration");
      } else {
        toast.error("An error occurred during registration");
      }
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (password: string) => {
    if (password.length < 4) return { strength: 0, label: "", color: "" };
    if (password.length < 8) return { strength: 33, label: "Weak", color: "bg-red-500" };
    if (password.length < 12) return { strength: 66, label: "Medium", color: "bg-yellow-500" };
    return { strength: 100, label: "Strong", color: "bg-green-500" };
  };

  const passwordStrength = getPasswordStrength(accountSetup.password);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div><CardTitle className="text-2xl">Estate Registration</CardTitle><CardDescription>Step {currentStep} of {totalSteps}</CardDescription></div>
            <Badge variant="outline" className="text-lg px-4 py-2">{Math.round(progress)}%</Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>
        <CardContent className="pt-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><User className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Personal Information</h2><p className="text-sm text-muted-foreground">Tell us about yourself</p></div>
              </div>
              <div className="space-y-4">
                <div><Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label><Input id="fullName" value={personalInfo.fullName} onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })} placeholder="John Doe" /></div>
                <div><Label htmlFor="jobTitle">Job Title <span className="text-destructive">*</span></Label>
                  <Select value={personalInfo.jobTitle} onValueChange={(value) => setPersonalInfo({ ...personalInfo, jobTitle: value })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="estate_manager">Estate Manager</SelectItem><SelectItem value="property_manager">Property Manager</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label htmlFor="email">Email Address <span className="text-destructive">*</span></Label><Input id="email" type="email" value={personalInfo.email} onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })} placeholder="john@example.com" /></div>
                  <div><Label htmlFor="phone">Phone Number <span className="text-destructive">*</span></Label><Input id="phone" type="tel" value={personalInfo.phone} onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })} placeholder="+254 712 345 678" /></div>
                </div>
                <div><Label htmlFor="altPhone">Alternative Phone (Optional)</Label><Input id="altPhone" type="tel" value={personalInfo.altPhone} onChange={(e) => setPersonalInfo({ ...personalInfo, altPhone: e.target.value })} placeholder="+254 712 345 678" /></div>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Building2 className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Estate Information</h2><p className="text-sm text-muted-foreground">Details about your estate</p></div>
              </div>
              <div className="space-y-4">
                <div><Label htmlFor="estateName">Estate Name <span className="text-destructive">*</span></Label><Input id="estateName" value={estateInfo.estateName} onChange={(e) => setEstateInfo({ ...estateInfo, estateName: e.target.value })} placeholder="Greenview Estate" /></div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label htmlFor="estateType">Estate Type <span className="text-destructive">*</span></Label>
                    <Select value={estateInfo.estateType} onValueChange={(value) => setEstateInfo({ ...estateInfo, estateType: value })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{ESTATE_TYPES.map(type => <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div><Label>Total Units</Label>
                    <div className="flex items-center gap-4">
                      <Slider value={[estateInfo.totalUnits]} onValueChange={([value]) => setEstateInfo({ ...estateInfo, totalUnits: value })} min={1} max={500} className="flex-1" />
                      <Badge variant="outline" className="min-w-[60px] justify-center">{estateInfo.totalUnits}</Badge>
                    </div>
                  </div>
                </div>
                <div><Label htmlFor="description">Description (Optional)</Label><Textarea id="description" value={estateInfo.description} onChange={(e) => setEstateInfo({ ...estateInfo, description: e.target.value })} rows={2} /></div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label htmlFor="location">Location <span className="text-destructive">*</span></Label><Input id="location" value={estateInfo.location} onChange={(e) => setEstateInfo({ ...estateInfo, location: e.target.value })} placeholder="Karen, Nairobi" /></div>
                  <div><Label htmlFor="county">County <span className="text-destructive">*</span></Label>
                    <Select value={estateInfo.county} onValueChange={(value) => setEstateInfo({ ...estateInfo, county: value })}>
                      <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>{KENYA_COUNTIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label htmlFor="address">Address <span className="text-destructive">*</span></Label><Input id="address" value={estateInfo.address} onChange={(e) => setEstateInfo({ ...estateInfo, address: e.target.value })} /></div>
                  <div><Label htmlFor="postalCode">Postal Code</Label><Input id="postalCode" value={estateInfo.postalCode} onChange={(e) => setEstateInfo({ ...estateInfo, postalCode: e.target.value })} /></div>
                </div>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Briefcase className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Management Details</h2><p className="text-sm text-muted-foreground">About your management company</p></div>
              </div>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div><Label htmlFor="managementCompany">Company <span className="text-destructive">*</span></Label><Input id="managementCompany" value={managementDetails.managementCompany} onChange={(e) => setManagementDetails({ ...managementDetails, managementCompany: e.target.value })} /></div>
                  <div><Label htmlFor="companyRegNumber">Registration Number</Label><Input id="companyRegNumber" value={managementDetails.companyRegNumber} onChange={(e) => setManagementDetails({ ...managementDetails, companyRegNumber: e.target.value })} /></div>
                </div>
                <div><Label>Years Managing</Label>
                  <div className="flex items-center gap-4">
                    <Slider value={[managementDetails.yearsManaging]} onValueChange={([value]) => setManagementDetails({ ...managementDetails, yearsManaging: value })} min={0} max={30} className="flex-1" />
                    <Badge variant="outline" className="min-w-[80px] justify-center">{managementDetails.yearsManaging} years</Badge>
                  </div>
                </div>
                <div><Label htmlFor="officeLocation">Office Location <span className="text-destructive">*</span></Label><Input id="officeLocation" value={managementDetails.officeLocation} onChange={(e) => setManagementDetails({ ...managementDetails, officeLocation: e.target.value })} /></div>
                <Separator />
                <AmenityPicker selectedAmenities={selectedAmenities} onChange={setSelectedAmenities} />
              </div>
            </div>
          )}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><FileText className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Documentation</h2><p className="text-sm text-muted-foreground">Upload required documents</p></div>
              </div>
              <div className="space-y-6">
                <FileUploadZone title="Authorization Letter" description="Letter authorizing estate management" acceptedFileTypes=".pdf,.doc,.docx,image/*" maxFiles={1} required onFilesChange={(files) => setDocumentation({ ...documentation, authorizationLetter: files })} existingFiles={documentation.authorizationLetter} />
                <FileUploadZone title="Manager ID Copy" description="Copy of your ID or passport" acceptedFileTypes="image/*,.pdf" maxFiles={1} required onFilesChange={(files) => setDocumentation({ ...documentation, managerIdCopy: files })} existingFiles={documentation.managerIdCopy} />
                <FileUploadZone title="Estate Photos" description="Photos of your estate (optional)" acceptedFileTypes="image/*" maxFiles={10} onFilesChange={(files) => setDocumentation({ ...documentation, estatePhotos: files })} existingFiles={documentation.estatePhotos} />
              </div>
            </div>
          )}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Settings className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Platform Settings</h2><p className="text-sm text-muted-foreground">Configure marketplace operations</p></div>
              </div>
              <div className="space-y-6">
                <div><Label>Vendor Approval</Label>
                  <RadioGroup value={platformSettings.vendorApproval} onValueChange={(value) => setPlatformSettings({ ...platformSettings, vendorApproval: value })}>
                    <Card className="p-4"><div className="flex items-start gap-3"><RadioGroupItem value="auto_approve" id="auto" /><div><Label htmlFor="auto" className="cursor-pointer font-semibold">Auto-approve</Label><p className="text-sm text-muted-foreground">Instant activation</p></div></div></Card>
                    <Card className="p-4"><div className="flex items-start gap-3"><RadioGroupItem value="manual_approve" id="manual" /><div><Label htmlFor="manual" className="cursor-pointer font-semibold">Manual approval</Label><p className="text-sm text-muted-foreground">Review each vendor</p></div></div></Card>
                  </RadioGroup>
                </div>
                <div><Label>Service Categories <span className="text-destructive">*</span></Label><p className="text-xs text-muted-foreground mb-3">Select allowed services</p>
                  <div className="grid grid-cols-2 gap-3">
                    {SERVICE_CATEGORIES.map(cat => (
                      <Card key={cat} className={`p-3 cursor-pointer ${platformSettings.allowedCategories.includes(cat) ? "border-2 border-primary bg-primary/5" : ""}`} onClick={() => {
                        if (platformSettings.allowedCategories.includes(cat)) {
                          setPlatformSettings({ ...platformSettings, allowedCategories: platformSettings.allowedCategories.filter(c => c !== cat) });
                        } else {
                          setPlatformSettings({ ...platformSettings, allowedCategories: [...platformSettings.allowedCategories, cat] });
                        }
                      }}>
                        <div className="flex items-center gap-2">
                          {platformSettings.allowedCategories.includes(cat) && <Check className="h-4 w-4 text-primary" />}
                          <p className="text-sm font-medium">{cat}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
                <div><Label htmlFor="specialInstructions">Special Instructions</Label><Textarea id="specialInstructions" value={platformSettings.specialInstructions} onChange={(e) => setPlatformSettings({ ...platformSettings, specialInstructions: e.target.value })} rows={3} /></div>
              </div>
            </div>
          )}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"><Lock className="h-6 w-6 text-primary" /></div>
                <div><h2 className="text-2xl font-bold">Account Setup</h2><p className="text-sm text-muted-foreground">Secure your account</p></div>
              </div>
              <div className="space-y-4">
                <div className="relative"><Label htmlFor="password">Password <span className="text-destructive">*</span></Label>
                  <div className="relative">
                    <Input id="password" type={showPassword ? "text" : "password"} value={accountSetup.password} onChange={(e) => setAccountSetup({ ...accountSetup, password: e.target.value })} />
                    <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {accountSetup.password && (
                    <div className="mt-2">
                      <Progress value={passwordStrength.strength} className={`h-2 ${passwordStrength.color}`} />
                      <p className="text-xs text-muted-foreground mt-1">{passwordStrength.label}</p>
                    </div>
                  )}
                </div>
                <div><Label htmlFor="confirmPassword">Confirm Password <span className="text-destructive">*</span></Label><Input id="confirmPassword" type="password" value={accountSetup.confirmPassword} onChange={(e) => setAccountSetup({ ...accountSetup, confirmPassword: e.target.value })} /></div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-start gap-3"><Checkbox id="agreedToAuth" checked={accountSetup.agreedToAuth} onCheckedChange={(checked) => setAccountSetup({ ...accountSetup, agreedToAuth: checked as boolean })} /><Label htmlFor="agreedToAuth" className="text-sm cursor-pointer">I am authorized to manage this estate</Label></div>
                  <div className="flex items-start gap-3"><Checkbox id="agreedToTerms" checked={accountSetup.agreedToTerms} onCheckedChange={(checked) => setAccountSetup({ ...accountSetup, agreedToTerms: checked as boolean })} /><Label htmlFor="agreedToTerms" className="text-sm cursor-pointer">I agree to the Terms & Conditions</Label></div>
                  <div className="flex items-start gap-3"><Checkbox id="agreedToAccuracy" checked={accountSetup.agreedToAccuracy} onCheckedChange={(checked) => setAccountSetup({ ...accountSetup, agreedToAccuracy: checked as boolean })} /><Label htmlFor="agreedToAccuracy" className="text-sm cursor-pointer">All information provided is accurate</Label></div>
                  <div className="flex items-start gap-3"><Checkbox id="agreedToPrivacy" checked={accountSetup.agreedToPrivacy} onCheckedChange={(checked) => setAccountSetup({ ...accountSetup, agreedToPrivacy: checked as boolean })} /><Label htmlFor="agreedToPrivacy" className="text-sm cursor-pointer">I agree to the Privacy Policy</Label></div>
                </div>
              </div>
            </div>
          )}
          <div className="flex gap-3 mt-8">
            {currentStep > 1 && <Button type="button" variant="outline" onClick={prevStep} className="flex-1"><ArrowLeft className="h-4 w-4 mr-2" />Back</Button>}
            {currentStep < totalSteps ? (
              <Button type="button" onClick={nextStep} className="flex-1">Next<ArrowRight className="h-4 w-4 ml-2" /></Button>
            ) : (
              <Button type="button" onClick={handleSubmit} disabled={loading} className="flex-1">
                {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Submitting...</> : <><CheckCircle2 className="h-4 w-4 mr-2" />Submit Registration</>}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
