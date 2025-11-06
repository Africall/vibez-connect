import { Link } from "react-router-dom";
import { ArrowLeft, Bell, Lock, Globe, Moon, Sun, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/theme-provider";

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  const handleThemeToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/account">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">⚙️ Settings</h1>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive order updates
                  </p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Weekly deals and offers
                  </p>
                </div>
                <Switch />
              </div>
            </div>
          </Card>

          {/* Privacy */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Privacy & Security
            </h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Two-Factor Authentication
              </Button>
            </div>
          </Card>

          {/* Preferences */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Preferences
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isDark ? (
                    <Moon className="h-5 w-5 text-primary" />
                  ) : (
                    <Sun className="h-5 w-5 text-primary" />
                  )}
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">
                      {isDark ? "Currently using dark theme" : "Currently using light theme"}
                    </p>
                  </div>
                </div>
                <Switch checked={isDark} onCheckedChange={handleThemeToggle} />
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="p-4 border-destructive/20">
            <h3 className="font-semibold mb-4 flex items-center gap-2 text-destructive">
              <Trash className="h-5 w-5" />
              Danger Zone
            </h3>
            <Button variant="destructive" className="w-full">
              Delete Account
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
