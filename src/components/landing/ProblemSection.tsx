import { X, Check } from "lucide-react";

export const ProblemSection = () => {
  const problems = [
    "45-minute Glovo waits",
    "Restaurants 10km away",
    "Calling 5 different vendors",
    "No idea what's nearby",
    "Expensive delivery fees",
  ];

  const solutions = [
    "5-15 minute delivery",
    "Only what's near you",
    "One app for everything",
    "Discover hidden gems",
    "Fair prices, local business",
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Tired of This?
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Problems */}
          <div className="space-y-6 opacity-60 grayscale">
            <h3 className="text-2xl font-semibold mb-8 text-destructive">The Old Way</h3>
            {problems.map((problem, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-background border border-border"
              >
                <div className="rounded-full bg-destructive/10 p-2 mt-1">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <span className="text-lg">{problem}</span>
              </div>
            ))}
          </div>

          {/* Solutions */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-8 text-primary">The MtaaLoop Way</h3>
            {solutions.map((solution, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-primary/5 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-md"
                style={{
                  animation: `slide-up 0.5s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="rounded-full bg-success/10 p-2 mt-1">
                  <Check className="w-5 h-5 text-success" />
                </div>
                <span className="text-lg font-medium">{solution}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
