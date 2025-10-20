import { X, Check } from "lucide-react";
import { Card } from "@/components/ui/card";

export const ProblemSection = () => {
  const comparisons = [
    {
      wrong: { title: "Glovo/Jumia/Uber Eats", desc: "Shows you restaurants 10km away across the entire city" },
      right: { title: "Mtaalopp", desc: "Only shows vendors inside YOUR building or within 500m" }
    },
    {
      wrong: { title: "Generic Apps", desc: "45-60 minute delivery from strangers across town" },
      right: { title: "Mtaalopp", desc: "5-15 minute delivery from your building community" }
    },
    {
      wrong: { title: "Location-Based Apps", desc: "Choose your neighborhood or area - still too broad" },
      right: { title: "Mtaalopp", desc: "Your apartment building IS your marketplace - no choosing" }
    }
  ];

  return (
    <section className="py-24 bg-emerald-50">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Why Mtaalopp Is Radically Different
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Not just another delivery app - a building-specific marketplace
        </p>

        <div className="max-w-4xl mx-auto space-y-6">
          {comparisons.map((item, index) => (
            <Card key={index} className="p-6 bg-background">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <X className="h-6 w-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">{item.wrong.title}</p>
                    <p className="text-muted-foreground text-sm">{item.wrong.desc}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">{item.right.title}</p>
                    <p className="text-muted-foreground text-sm">{item.right.desc}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
