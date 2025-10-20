import { Link, useNavigate } from "react-router-dom";
import { Package, MapPin, CreditCard, Wallet, Star, Gift, Settings, HelpCircle, LogOut, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const Account = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    toast({
      title: "Logged out successfully",
      description: "Come back soon!",
    });
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  const stats = [
    { label: "Total Orders", value: 47 },
    { label: "Member Since", value: "Jan 2025" },
    { label: "Loyalty Points", value: 234 },
    { label: "Money Saved", value: "KSh 3,450" },
  ];

  const links = [
    { icon: Package, label: "My Orders", href: "/account/orders" },
    { icon: MapPin, label: "Saved Addresses", href: "/account/addresses" },
    { icon: CreditCard, label: "Payment Methods", href: "/account/payments" },
    { icon: Wallet, label: "Wallet & Points", href: "/account/wallet" },
    { icon: Star, label: "My Reviews", href: "/account/reviews" },
    { icon: Gift, label: "Refer Friends", href: "/refer" },
    { icon: Settings, label: "Settings", href: "/account/settings" },
    { icon: HelpCircle, label: "Help & Support", href: "/help" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">👤 Account</h1>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-4xl">
              👤
            </div>
            <div>
              <h2 className="text-2xl font-bold">John Kamau</h2>
              <p className="text-sm text-muted-foreground">john.kamau@email.com</p>
              <p className="text-sm text-muted-foreground">0712345678</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">
            Edit Profile
          </Button>
        </Card>

        <Card className="p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">📊 Your Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-2">
          <h3 className="font-semibold mb-4">Quick Links</h3>
          {links.map((link) => (
            <Link key={link.label} to={link.href}>
              <Card className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <link.icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{link.label}</span>
                  <span className="ml-auto">→</span>
                </div>
              </Card>
            </Link>
          ))}

          <Card 
            className="p-4 hover:bg-destructive/10 transition-colors cursor-pointer border-destructive/20"
            onClick={handleLogout}
          >
            <div className="flex items-center gap-3 text-destructive">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Account;
