import { MapPin, Circle } from "lucide-react";

export const HowItWorksSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
          One Building. One Community. One Marketplace.
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Not city-wide chaos. Not neighborhood confusion. Just YOUR apartment's marketplace.
        </p>

        <div className="max-w-3xl mx-auto">
          <div className="relative aspect-square max-w-lg mx-auto">
            {/* Center Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-primary rounded-full animate-pulse-glow opacity-50" />
                <div className="relative bg-primary text-primary-foreground rounded-full p-4">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>
              <div className="text-center mt-3 font-semibold">Your Location</div>
            </div>

            {/* Circles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* 500m Circle */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary/40 w-[40%] h-[40%] flex items-center justify-center"
                  style={{ animation: "pulse-glow 3s ease-in-out infinite" }}
                >
                  <div className="absolute -top-8 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    500m • 5-7 min
                  </div>
                  {/* Vendor dots */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-success rounded-full"
                      style={{
                        top: `${50 + 30 * Math.sin((angle * Math.PI) / 180)}%`,
                        left: `${50 + 30 * Math.cos((angle * Math.PI) / 180)}%`,
                        animation: `fade-in 0.5s ease-out ${i * 0.1}s both`,
                      }}
                    />
                  ))}
                </div>

                {/* 1km Circle */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary/25 w-[70%] h-[70%]"
                  style={{ animation: "pulse-glow 3s ease-in-out infinite 0.5s" }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary/80 text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    1km • 8-12 min
                  </div>
                  {[30, 90, 150, 210, 270, 330].map((angle, i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-success/70 rounded-full"
                      style={{
                        top: `${50 + 45 * Math.sin((angle * Math.PI) / 180)}%`,
                        left: `${50 + 45 * Math.cos((angle * Math.PI) / 180)}%`,
                        animation: `fade-in 0.5s ease-out ${(i + 6) * 0.1}s both`,
                      }}
                    />
                  ))}
                </div>

                {/* 3km Circle */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-primary/15 w-full h-full"
                  style={{ animation: "pulse-glow 3s ease-in-out infinite 1s" }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary/60 text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    3km • 12-15 min
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm font-medium">
              <Circle className="w-3 h-3 fill-success text-success" />
              <span>Each dot = A vendor in your building or nearby</span>
            </div>
            <p className="text-muted-foreground">
              Your apartment building is the center. Vendors serve your specific community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
