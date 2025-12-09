
import React, { useState } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Tent, Mountain, MapPin, Users, Calendar, Clock } from 'lucide-react';

const OutdoorAdventures = () => {
  const [selectedPackage, setSelectedPackage] = useState('');

  const adventurePackages = [
    {
      id: 'weekend-camping',
      title: '🏕️ Weekend Camping Escapade',
      duration: '2 Days, 1 Night',
      location: 'Aberdare National Park',
      price: 'KSh 4,500',
      description: 'Disconnect from the city buzz with our weekend camping experience. Enjoy stargazing, campfire stories, and nature walks.',
      includes: ['Camping equipment', 'Meals (3)', 'Guided nature walks', 'Campfire activities'],
      image: '/api/placeholder/400/250'
    },
    {
      id: 'waterfall-hike',
      title: '💧 Waterfall Discovery Hike',
      duration: '1 Day',
      location: 'Karura Forest/Ngong Hills',
      price: 'KSh 2,800',
      description: 'Adventure through scenic trails leading to breathtaking waterfalls. Perfect for photography and nature lovers.',
      includes: ['Professional guide', 'Packed lunch', 'Photography stops', 'Transportation'],
      image: '/api/placeholder/400/250'
    },
    {
      id: 'road-trip',
      title: '🚗 Scenic Road Trip Adventure',
      duration: '3 Days, 2 Nights',
      location: 'Great Rift Valley Circuit',
      price: 'KSh 8,500',
      description: 'Epic road trip through Kenya\'s stunning landscapes. Visit lakes, viewpoints, and cultural sites.',
      includes: ['Transportation', 'Accommodation', 'All meals', 'Site entry fees'],
      image: '/api/placeholder/400/250'
    },
    {
      id: 'swimming-party',
      title: '🏊 Swimming & Beach Party',
      duration: '1 Day',
      location: 'Diani Beach/Local Resort',
      price: 'KSh 3,200',
      description: 'Sun, sand, and swimming! Relax at beautiful beaches with games, music, and beach activities.',
      includes: ['Beach access', 'Lunch', 'Games & activities', 'DJ & music'],
      image: '/api/placeholder/400/250'
    }
  ];

  const upcomingAdventures = [
    {
      title: 'Mt. Kenya Base Camp Trek',
      date: 'February 15-17, 2025',
      participants: '8-12 people',
      difficulty: 'Moderate',
      price: 'KSh 12,000'
    },
    {
      title: 'Hell\'s Gate Cycling Adventure',
      date: 'February 22, 2025',
      participants: '6-15 people',
      difficulty: 'Easy',
      price: 'KSh 3,500'
    },
    {
      title: 'Maasai Mara Wildlife Safari',
      date: 'March 8-10, 2025',
      participants: '4-8 people',
      difficulty: 'Easy',
      price: 'KSh 18,500'
    }
  ];

  const handleBooking = (packageId: string) => {
    setSelectedPackage(packageId);
    // Here you would typically open a booking modal or redirect to booking page
    alert(`Booking initiated for ${packageId}. We'll contact you soon!`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-600 via-teal-600 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              🏕️ Adventure & Outdoor Escapes
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Weekend camping, road trips, waterfall hikes, and swimming parties for the adventurous soul.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Tent className="w-5 h-5 mr-2" />
                <span className="text-white">Camping</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Mountain className="w-5 h-5 mr-2" />
                <span className="text-white">Hiking</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-white">Road Trips</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Adventure Packages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Adventure Packages</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Choose your next outdoor adventure</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {adventurePackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <div className="text-white text-6xl">{pkg.title.split(' ')[0]}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="mr-4">{pkg.duration}</span>
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{pkg.location}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Package Includes:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {pkg.includes.map((item, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-green-600">{pkg.price}</div>
                    <button 
                      onClick={() => handleBooking(pkg.id)}
                      className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Book Adventure
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Adventures */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">🗓️ Upcoming Adventures</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Join our scheduled outdoor expeditions</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingAdventures.map((adventure, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{adventure.title}</h3>
                <div className="space-y-2 text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{adventure.date}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{adventure.participants}</span>
                  </div>
                  <div className="flex items-center">
                    <Mountain className="w-4 h-4 mr-2" />
                    <span>Difficulty: {adventure.difficulty}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-green-600">{adventure.price}</div>
                  <button className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm hover:bg-gray-700 transition-colors">
                    Reserve Spot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Adventures */}
      <section className="py-16 bg-gradient-to-br from-green-600 to-teal-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">Why Adventure With Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
              <div className="text-center">
                <div className="text-4xl mb-4">🏅</div>
                <h3 className="text-xl font-bold mb-2">Expert Guides</h3>
                <p className="text-white/90">Professional guides with extensive local knowledge and safety training.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="text-xl font-bold mb-2">Safety First</h3>
                <p className="text-white/90">Comprehensive safety protocols and equipment for all adventures.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-xl font-bold mb-2">Unique Experiences</h3>
                <p className="text-white/90">Carefully curated adventures to hidden gems and spectacular locations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready for Your Next Adventure?</h2>
          <p className="text-xl text-gray-300 mb-8">Join thousands of adventurers who've discovered Kenya's hidden gems with us.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Browse All Adventures
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OutdoorAdventures;
