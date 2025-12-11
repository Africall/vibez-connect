import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowLeft, Eye, EyeOff, Terminal } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabaseClient";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  
  // New state management as per instructions
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResend, setShowResend] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setShowResend(false);

    const email = formData.email.trim().toLowerCase();
    const password = formData.password; // Do not trim password

    if (!email || !password) {
      setError("Please enter your email and password.");
      setLoading(false);
      return;
    }

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      // In development, log the raw error for debugging
      if (process.env.NODE_ENV === 'development') {
        console.debug("Supabase signIn error:", signInError);
      }

      const msg = (signInError.message || '').toLowerCase();
      if (msg.includes('invalid login credentials')) {
        setError('Invalid email or password. Please try again.');
      } else if (msg.includes('email not confirmed')) {
        setError('Your email is not confirmed. Please check your inbox.');
        setShowResend(true); // Show the resend confirmation UI
      } else {
        setError('Sign-in failed. Please try again later.');
      }
      setLoading(false);
      return;
    }

    // On successful login, redirect to a safe page.
    // Complex role-based routing should be handled by a dedicated component or layout after login.
    if (data.user) {
        toast.success("Welcome back!");
        // The old code had complex, brittle routing here. The instructions are to navigate to a safe
        // default page and let the main app handle routing based on the user's session.
        navigate("/home"); 
    }
    
    setLoading(false);
  };
  
  const handleResend = async () => {
    const email = formData.email.trim().toLowerCase();
    if (!email) {
      setError("Please enter your email above to resend the confirmation link.");
      return;
    }

    setLoading(true);
    const { error: resendError } = await supabase.auth.resend({
      type: 'signup',
      email: email,
    });
    setLoading(false);

    if (resendError) {
      setError(resendError.message);
      if (process.env.NODE_ENV === 'development') {
        console.debug("Supabase resend error:", resendError);
      }
    } else {
      setShowResend(false);
      setError(null);
      toast.success("A new confirmation link has been sent to your email.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="flex justify-start mb-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Login to your MtaaLoop account</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Login Failed</AlertTitle>
            <AlertDescription>
              {error}
              {showResend && (
                <Button 
                  variant="link" 
                  className="p-0 h-auto mt-2 text-white font-bold"
                  onClick={handleResend}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Need a new confirmation link?"}
                </Button>
              )}
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              autoComplete="email"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <Link to="/auth/forgot-password" className="text-sm text-primary hover:underline">
              Forgot Password?
            </Link>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link to="/auth/signup" className="text-primary font-semibold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;