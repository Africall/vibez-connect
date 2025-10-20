import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gradient">MtaaLoop</h3>
            <p className="text-sm text-muted-foreground">
              Transforming every neighborhood into a connected digital village.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">For Partners</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/auth/vendor-signup" className="hover:text-primary transition-colors">Join as Vendor →</Link></li>
              <li><Link to="/auth/estate-signup" className="hover:text-primary transition-colors">Register Estate →</Link></li>
              <li><Link to="/auth/rider-signup" className="hover:text-primary transition-colors">Become a Rider →</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                hello@mtaaloop.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +254 XXX XXX XXX
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
          <p>© 2025 MtaaLoop. All rights reserved.</p>
          <div className="mt-4">
            <Link 
              to="/admin/login" 
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Admin Portal →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
