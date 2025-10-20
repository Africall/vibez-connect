import { Star, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

export const SocialProof = () => {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Embakasi",
      radius: "2km",
      rating: 5,
      text: "Githeri in 8 minutes! This app is unreal. I've stopped using all other delivery apps.",
    },
    {
      name: "John K.",
      location: "Kilimani",
      radius: "1.5km",
      rating: 5,
      text: "Finally discovered that amazing nyama choma spot I didn't know existed 500m away!",
    },
    {
      name: "Grace W.",
      location: "Westlands",
      radius: "3km",
      rating: 5,
      text: "Car wash, groceries, and lunch - all ordered in one app. Life-changing convenience.",
    },
  ];

  const stats = [
    { value: "47,892", label: "Happy Customers" },
    { value: "523", label: "Active Vendors" },
    { value: "12", label: "Neighborhoods" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Loved by Neighbors
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16">
          Real people, real experiences, real results.
        </p>

        {/* Testimonials Carousel */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-6 space-y-4 hover:shadow-lg transition-shadow duration-300"
              style={{
                animation: `slide-up 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                ))}
              </div>

              <p className="text-foreground italic">"{testimonial.text}"</p>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {testimonial.location}
                  </div>
                </div>
                <div className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                  {testimonial.radius} radius
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center"
              style={{
                animation: `fade-in 0.5s ease-out ${(index + 3) * 0.1}s both`,
              }}
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
