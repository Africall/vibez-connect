import { Rocket, Heart, Shield, RefreshCw } from "lucide-react";

export const GuaranteeSection = () => {
  const promises = [
    {
      icon: Rocket,
      title: "5-15 Minute Delivery",
      description: "From Your Building",
      color: "text-primary",
    },
    {
      icon: Heart,
      title: "Build Community",
      description: "Support Your Neighbors",
      color: "text-live",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "M-PESA Protected",
      color: "text-success",
    },
    {
      icon: RefreshCw,
      title: "Apartment-Exclusive",
      description: "Your Building's Marketplace",
      color: "text-warning",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Our Promise
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {promises.map((promise, index) => (
            <div
              key={index}
              className="text-center space-y-4 group"
              style={{
                animation: `slide-up 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="inline-flex p-6 rounded-2xl bg-background border-2 border-border group-hover:border-primary/50 transition-all duration-300 group-hover:shadow-lg">
                <promise.icon className={`w-12 h-12 ${promise.color} group-hover:scale-110 transition-transform duration-300`} />
              </div>
              
              <h3 className="text-xl font-bold">{promise.title}</h3>
              <p className="text-muted-foreground">{promise.description}</p>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
