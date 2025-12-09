
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import ServiceCard from '@/components/vibez/ServiceCard';
import EventCard from '@/components/vibez/EventCard';
import { useAuth } from '@/hooks/useAuth';

const Index = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('');

  const services = [
    {
      emoji: "💘",
      title: "Talk & Connect",
      description: "Speed Dating Nights where Nairobi's boldest singles come to mingle, vibe, and connect in real life.",
      link: "/vibez/talk-connect",
      gradient: "from-pink-500 to-rose-600"
    },
    {
      emoji: "🍿",
      title: "Movie Nights & Movie on the Bus",
      description: "Cinematic experiences from cozy screenings to unique movie bus adventures around the city.",
      link: "/vibez/movie-experiences",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      emoji: "🎤",
      title: "Karaoke & Music Sessions",
      description: "Sing your heart out at our themed karaoke nights and music sessions with great vibes.",
      link: "/vibez/music-chill",
      gradient: "from-green-500 to-teal-600"
    },
    {
      emoji: "📸",
      title: "Corporate Event Solutions",
      description: "Where corporate meets creativity. 360° photo booths, team building, and branded experiences.",
      link: "/vibez/corporate-events",
      gradient: "from-indigo-500 to-blue-600"
    },
    {
      emoji: "🏕️",
      title: "Adventure & Outdoor Escapes",
      description: "Weekend camping, road trips, waterfall hikes, and swimming parties for the adventurous soul.",
      link: "/vibez/outdoor",
      gradient: "from-orange-500 to-red-600"
    }
  ];

  const upcomingEvents = [
    {
      title: "Classic Speed Dating Sunday",
      date: "January 12, 2025",
      time: "11:00 AM",
      location: "Rooftop Lounge, Westlands",
      description: "Full-day connection experience with icebreakers, flirty rounds, and sunset mixers.",
      price: "KSh 2,500"
    },
    {
      title: "Masked Mystery Saturday",
      date: "January 18, 2025",
      time: "4:00 PM",
      location: "Private Creative Studio, Karen",
      description: "Mysterious speed dating with masks - reveal faces only after mutual agreement.",
      price: "KSh 3,000"
    },
    {
      title: "Movie on the Bus: Afrofuturism Night",
      date: "January 25, 2025",
      time: "7:00 PM",
      location: "Mobile Cinema Bus, Nairobi",
      description: "Watch Black Panther while cruising through Nairobi's nightlife scene.",
      price: "KSh 1,800"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vibetribe signup:', { name, email, experience });
    // Here you would handle the form submission
    alert('Welcome to the Vibetribe! We\'ll be in touch soon.');
    setName('');
    setEmail('');
    setExperience('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="fixed top-4 left-4 z-50">
        <Link to="/">
          <button className="bg-white/90 backdrop-blur-sm hover:bg-white text-purple-600 px-4 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Back to Mtaa Loop
          </button>
        </Link>
      </div>
      
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-orange-500 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              We curate the vibes.<br />
              <span className="text-yellow-300">You make the memories.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              We specialize in unforgettable events, curated for modern Kenya.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Explore Events
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300">
                Join Vibetribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Our Signature Experiences</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Each experience is crafted to create authentic connections and unforgettable moments</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>

          {/* Quick access to Random Video Chat for signed-in users */}
          {(() => {
            const { user } = useAuth();
            if (!user) return null;
            return (
              <div className="mt-12 text-center">
                <h3 className="text-2xl font-semibold mb-4">Feeling social right now?</h3>
                <p className="text-gray-600 mb-4">Jump into a quick one-to-one video chat with someone nearby.</p>
                <Link to="/vibez/random" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition">
                  Open Random Video Chat
                </Link>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Featured Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">🌟 Featured Upcoming Events</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Don't miss out on these exciting experiences</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <EventCard {...event} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-4">📩 Join the Vibetribe</h2>
            <p className="text-xl text-white/90 mb-8">
              Get early access to exclusive events, merch drops & special invites.
            </p>
            
            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-yellow-300"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-yellow-300"
                  required
                />
              </div>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white mb-6 focus:outline-none focus:border-yellow-300"
                required
              >
                <option value="">Select Your Favorite Experience</option>
                <option value="speed-dating">💘 Speed Dating</option>
                <option value="movie-nights">🍿 Movie Experiences</option>
                <option value="karaoke">🎤 Karaoke & Music</option>
                <option value="corporate">📸 Corporate Events</option>
                <option value="outdoor">🏕️ Outdoor Adventures</option>
              </select>
              
              <button
                type="submit"
                className="w-full bg-yellow-400 text-purple-800 font-bold py-4 rounded-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
              >
                Join the Vibetribe 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
