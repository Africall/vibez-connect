import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingCartButtonProps {
  itemCount: number;
  total: number;
}

export const FloatingCartButton = ({ itemCount, total }: FloatingCartButtonProps) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <Link to="/cart">
        <Button
          size="lg"
          className="shadow-glow px-8 py-6 text-lg gap-3 rounded-full"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{itemCount} items</span>
          <span>•</span>
          <span className="font-bold">KSh {total}</span>
          <span>→</span>
        </Button>
      </Link>
    </div>
  );
};
