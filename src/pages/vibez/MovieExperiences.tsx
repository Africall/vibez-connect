import React from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Calendar, MapPin, Clock } from 'lucide-react';

const MovieExperiences = () => {
  const experiences = [
    {
      title: "Movie on the Bus",
      emoji: "🚌",
      description: "Watch your favorite films while cruising through Nairobi's vibrant streets. A unique cinematic adventure that combines sightseeing with entertainment.",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Anime Nights",
      emoji: "🈲",
      description: "Dive into the world of anime with fellow otakus. From Studio Ghibli classics to the latest seasonal favorites.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "K-Drama Screenings",
      emoji: "🎭",
      description: "Experience the romance, drama, and culture of Korean entertainment with passionate fans.",
      gradient: "from-pink-500 to-red-500"
    },
    {
      title: "Rom-Com Evenings",
      emoji: "💕",
      description: "Perfect date night vibes with heartwarming romantic comedies that make you believe in love again.",
      gradient: "from-red-500 to-orange-500"
    },
    {
      title: "U.S. Series Marathons",
      emoji: "🇺🇸",
      description: "Binge-watch American series with snacks, discussions, and theories about what happens next.",
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      title: "DJ x Film Sessions",
      emoji: "🎵",
      description: "Movies with live DJ sets creating unique soundscapes that enhance the visual storytelling experience.",
      gradient: "from-green-500 to-teal-600"
    }
  ];

  const upcomingEvents = [
    {
      title: "Movie on the Bus: Afrofuturism Night",
      date: "January 25, 2025",
      time: "7:00 PM - 11:00 PM",
      location: "Mobile Cinema Bus Tour, Nairobi",
      description: "Experience Black Panther while touring Nairobi's nightlife. Route includes Westlands, Karen, and CBD with themed snacks.",
      price: "KSh 1,800",
      type: "bus"
    },
    {
      title: "Anime Night: Studio Ghibli Magic",
      date: "January 30, 2025", 
      time: "6:00 PM - 10:00 PM",
      location: "Cozy Studio, Kilimani",
      description: "Journey through Spirited Away with Japanese snacks, themed decorations, and post-movie discussions.",
      price: "KSh 1,200",
      type: "anime"
    },
    {
      title: "K-Drama Marathon: Crash Landing Romance",
      date: "February 8, 2025",
      time: "2:00 PM - 8:00 PM", 
      location: "Private Lounge, Westlands",
      description: "6-hour marathon with Korean BBQ, bubble tea, and plenty of tissues for the emotional moments.",
      price: "KSh 2,000",
      type: "kdrama"
    },
    {
      title: "DJ x Film: Blade Runner Synth Experience",
      date: "February 15, 2025",
      time: "8:00 PM - 12:00 AM",
      location: "Rooftop Venue, CBD",
      description: "Blade Runner 2049 with live synthwave DJ creating an immersive cyberpunk atmosphere.",
      price: "KSh 2,500",
      type: "dj-film"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🍿</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Movie Experiences
            </h1>
            <p className="text-2xl text-white/90 mb-4 font-medium">Cinematic Adventures Beyond the Screen</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              From mobile cinema buses cruising Nairobi to cozy anime nights and K-drama marathons, 
              we transform movie watching into unforgettable social experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Types */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Movie Experiences</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <div key={index} className={`bg-gradient-to-br ${experience.gradient} p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300`}>
                <div className="text-4xl mb-4">{experience.emoji}</div>
                <h3 className="text-xl font-bold text-white mb-3">{experience.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">{experience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured: Movie on the Bus */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">🚌 Featured: Movie on the Bus</h2>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">A Cinema That Moves With You</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Experience movies like never before aboard our custom cinema bus. Watch blockbusters while touring Nairobi's iconic locations, creating a unique blend of entertainment and sightseeing.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Premium sound system and HD screens</li>
                    <li>• Comfortable reclining seats</li>
                    <li>• Themed snacks and beverages</li>
                    <li>• Multiple route options</li>
                    <li>• Photo stops at scenic locations</li>
                  </ul>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-xl">
                  <h4 className="font-bold text-lg text-gray-800 mb-4">Popular Routes:</h4>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-lg">
                      <span className="font-medium text-blue-600">Westlands → Karen → CBD</span>
                      <p className="text-sm text-gray-600">Night city lights route</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <span className="font-medium text-purple-600">Nairobi → Machakos → Nairobi</span>
                      <p className="text-sm text-gray-600">Countryside escape route</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <span className="font-medium text-pink-600">Langata → Ngong Hills</span>
                      <p className="text-sm text-gray-600">Sunset viewing route</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">🎬 Upcoming Screenings</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className={`h-32 bg-gradient-to-r ${
                  event.type === 'bus' ? 'from-blue-500 to-purple-600' :
                  event.type === 'anime' ? 'from-purple-500 to-pink-600' :
                  event.type === 'kdrama' ? 'from-pink-500 to-red-500' :
                  'from-green-500 to-teal-600'
                } flex items-center justify-center`}>
                  <div className="text-4xl">
                    {event.type === 'bus' ? '🚌' :
                     event.type === 'anime' ? '🈲' :
                     event.type === 'kdrama' ? '🎭' : '🎵'}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{event.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-purple-600">{event.price}</span>
                    <button className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Info */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready for Your Movie Adventure?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join us for an unforgettable cinematic experience that goes beyond traditional movie watching.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                View All Screenings
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300">
                Private Group Booking
              </button>
            </div>
            
            <p className="text-white/80 text-sm mt-6">
              Group discounts available for 10+ people | Custom screenings for corporate events
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MovieExperiences;
