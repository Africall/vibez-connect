
import React, { useState } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'All Events', count: 24 },
    { id: 'speed-dating', label: 'Talk & Connect', count: 8 },
    { id: 'movies', label: 'Movie Experiences', count: 6 },
    { id: 'music', label: 'Music & Karaoke', count: 5 },
    { id: 'corporate', label: 'Corporate Events', count: 3 },
    { id: 'outdoor', label: 'Outdoor Adventures', count: 2 }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'speed-dating',
      title: 'Classic Speed Dating Sunday',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500',
      description: 'Amazing connections made at our rooftop venue'
    },
    {
      id: 2,
      category: 'speed-dating',
      title: 'Masked Mystery Night',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500',
      description: 'The intrigue and mystery of our masked dating experience'
    },
    {
      id: 3,
      category: 'movies',
      title: 'Movie on the Bus - Black Panther',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500',
      description: 'Cruising through Nairobi while watching Afrofuturist cinema'
    },
    {
      id: 4,
      category: 'music',
      title: 'Karaoke Night Vibes',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500',
      description: 'Singing hearts out at our themed karaoke evening'
    },
    {
      id: 5,
      category: 'corporate',
      title: '360° Photo Booth Experience',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500',
      description: 'Corporate team building with our Empire 360 setup'
    },
    {
      id: 6,
      category: 'outdoor',
      title: 'Weekend Camping Adventure',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=500',
      description: 'Nature escape with the Vibez Connect community'
    },
    {
      id: 7,
      category: 'speed-dating',
      title: 'Golden Hour Connections',
      date: 'September 2024',
      image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=500',
      description: 'Sunset speed dating session with beautiful city views'
    },
    {
      id: 8,
      category: 'movies',
      title: 'Anime Night - Studio Ghibli',
      date: 'September 2024',
      image: 'https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=500',
      description: 'Cozy anime screening with fellow otakus'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-orange-500 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">📸</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Gallery
            </h1>
            <p className="text-2xl text-white/90 mb-4 font-medium">Moments That Made Memories</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              Relive the magic of our events through photos and videos capturing the connections, 
              laughter, and unforgettable experiences we've created together.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-orange-500 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div 
                key={item.id} 
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-white/80 mb-2">{item.date}</p>
                      <p className="text-xs text-white/70">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full text-white ${
                      item.category === 'speed-dating' ? 'bg-pink-500' :
                      item.category === 'movies' ? 'bg-blue-500' :
                      item.category === 'music' ? 'bg-green-500' :
                      item.category === 'corporate' ? 'bg-indigo-500' :
                      'bg-orange-500'
                    }`}>
                      {filters.find(f => f.id === item.category)?.label || 'Event'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Photo Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Share Your Moments</h2>
            <p className="text-xl text-gray-600 mb-8">
              Were you part of one of our events? Share your photos and become part of our gallery!
            </p>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500">
                    <option value="">Select Event Type</option>
                    <option value="speed-dating">Talk & Connect</option>
                    <option value="movies">Movie Experiences</option>
                    <option value="music">Music & Karaoke</option>
                    <option value="corporate">Corporate Events</option>
                    <option value="outdoor">Outdoor Adventures</option>
                  </select>
                </div>
                <div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-500 transition-colors cursor-pointer">
                    <div className="text-4xl mb-4">📷</div>
                    <p className="text-gray-600">Click to upload your photos or drag and drop</p>
                    <p className="text-sm text-gray-500 mt-2">JPG, PNG or GIF (max. 10MB each)</p>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white font-bold py-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Submit Photos
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
