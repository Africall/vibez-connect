import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mwangi',
    estate: 'Kilimani Estate',
    avatar: 'SM',
    quote: 'I moved to Kilimani 3 months ago and felt so isolated. MtaaLoop helped me meet amazing neighbors who are now close friends!',
    rating: 5
  },
  {
    name: 'James Kamau',
    estate: 'Westlands',
    avatar: 'JK',
    quote: 'As a remote worker, I was missing social interaction. Now I have coffee with neighbors I met on MtaaLoop every week.',
    rating: 5
  },
  {
    name: 'Grace Wanjiku',
    estate: 'Lavington',
    avatar: 'GW',
    quote: 'Found other moms in my building through the Parents Corner room. Our kids have playdates every weekend now!',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">What Neighbors Say</h2>
          <p className="text-xl text-muted-foreground">Real stories from our community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-card border border-border rounded-2xl p-8 relative hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-mtaaloop-coral/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-mtaaloop-coral to-mtaaloop-teal flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.estate}</div>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
