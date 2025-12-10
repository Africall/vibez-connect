import React, { useEffect, useState } from 'react';
import { Users, Building2, Star, Gift } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
}

const StatItem = ({ icon, value, suffix = '', label }: StatItemProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-2 text-mtaaloop-coral">{icon}</div>
      <div className="text-3xl md:text-4xl font-bold text-foreground">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  );
};

const StatsBar = () => {
  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem 
            icon={<Users className="w-8 h-8" />}
            value={50}
            suffix="+"
            label="Neighbors Connected"
          />
          <StatItem 
            icon={<Building2 className="w-8 h-8" />}
            value={5}
            suffix="+"
            label="Estates in Nairobi"
          />
          <StatItem 
            icon={<Star className="w-8 h-8" />}
            value={4.8}
            suffix="★"
            label="Average Rating"
          />
          <StatItem 
            icon={<Gift className="w-8 h-8" />}
            value={100}
            suffix="%"
            label="Free Forever"
          />
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
