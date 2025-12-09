
import React, { useState } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import MovieCarousel from '@/components/vibez/MovieCarousel';
import RSVPModal, { RSVPFormData } from '@/components/vibez/RSVPModal';
import ShowtimesTable from '@/components/vibez/ShowtimesTable';
import { useToast } from "@/hooks/use-toast";

const MovieNights = () => {
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [isRSVPModalOpen, setIsRSVPModalOpen] = useState(false);
  const { toast } = useToast();

  const movieThemes = [
    {
      id: '1',
      title: 'Otaku Overdrive',
      image: '',
      description: 'Dive deep into anime culture with fellow otakus. From classic series to latest releases.',
      bonus: 'Cosplay competition & manga giveaways',
      nextShowDate: 'July 13, 2025',
      rsvpLink: '/rsvp/otaku',
      spotsLeft: 28,
      price: 'KSh 1,500'
    },
    {
      id: '2',
      title: 'Studio Saturdays',
      image: '',
      description: 'Premium Studio Ghibli screenings with themed snacks and collectibles.',
      bonus: 'Exclusive Studio Ghibli merchandise',
      nextShowDate: 'July 20, 2025',
      rsvpLink: '/rsvp/studio',
      spotsLeft: 11,
      price: 'KSh 1,800'
    },
    {
      id: '3',
      title: 'Romcom Rewind',
      image: '',
      description: 'Classic romantic comedies that warm your heart and spark conversations.',
      bonus: 'Speed dating during intermission',
      nextShowDate: 'July 27, 2025',
      rsvpLink: '/rsvp/romcom',
      spotsLeft: 7,
      price: 'KSh 1,200'
    },
    {
      id: '4',
      title: 'Thriller Thursdays',
      image: '',
      description: 'Edge-of-your-seat psychological thrillers and mystery films.',
      bonus: 'Mystery game & prize for best theory',
      nextShowDate: 'August 3, 2025',
      rsvpLink: '/rsvp/thriller',
      spotsLeft: 22,
      price: 'KSh 1,600'
    }
  ];

  const showtimes = [
    {
      id: '1',
      theme: 'Otaku Overdrive',
      date: 'July 13, 2025',
      venue: 'Westlands Rooftop',
      startTime: '6:00 PM',
      spotsLeft: 28,
      price: 'KSh 1,500'
    },
    {
      id: '2',
      theme: 'Studio Saturdays',
      date: 'July 20, 2025',
      venue: 'Lavington Loft',
      startTime: '4:00 PM',
      spotsLeft: 11,
      price: 'KSh 1,800'
    },
    {
      id: '3',
      theme: 'Romcom Rewind',
      date: 'July 27, 2025',
      venue: 'Tsavo Lounge',
      startTime: '7:00 PM',
      spotsLeft: 7,
      price: 'KSh 1,200'
    },
    {
      id: '4',
      theme: 'Thriller Thursdays',
      date: 'August 3, 2025',
      venue: 'Garden City Cinemas',
      startTime: '8:00 PM',
      spotsLeft: 22,
      price: 'KSh 1,600'
    }
  ];

  const handleRSVP = (themeId: string) => {
    const selectedTheme = movieThemes.find(theme => theme.id === themeId);
    if (selectedTheme) {
      setSelectedThemeId(themeId);
      setIsRSVPModalOpen(true);
    }
  };

  const handleRSVPSubmit = (data: RSVPFormData) => {
    console.log('RSVP Data:', data);
    toast({
      title: "RSVP Submitted Successfully! 🎬",
      description: "You'll receive a confirmation email with your QR code soon.",
    });
  };

  const selectedTheme = movieThemes.find(theme => theme.id === selectedThemeId);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-purple-600 via-pink-600 to-red-500">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">🎠</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Movie Nights
            </h1>
            <p className="text-2xl text-white/90 mb-4 font-medium">Themed Cinema Experiences</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              Join our curated movie nights featuring themed screenings, interactive experiences, 
              and a community of film enthusiasts ready to connect over shared stories.
            </p>
          </div>
        </div>
      </section>

      {/* Movie Themes Carousel */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Featured Themes</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Each theme offers a unique experience beyond just watching movies - from cosplay competitions to speed dating!
          </p>
          
          <MovieCarousel movieThemes={movieThemes} onRSVP={handleRSVP} />
        </div>
      </section>

      {/* Showtimes Table */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <ShowtimesTable showtimes={showtimes} onRSVP={handleRSVP} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose Our Movie Nights?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Smart Matching</h3>
              <p className="text-gray-600">Our algorithm pairs you with like-minded movie lovers for shared seating and discussions.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎭</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Themed Experiences</h3>
              <p className="text-gray-600">From cosplay contests to themed snacks, every night is a complete immersive experience.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Easy RSVP</h3>
              <p className="text-gray-600">Simple booking with QR code confirmation and real-time updates on availability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Join the Community?</h2>
            <p className="text-xl text-white/90 mb-8">
              Don't just watch movies - experience them with fellow enthusiasts who share your passion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => {
                  setSelectedThemeId('1');
                  setIsRSVPModalOpen(true);
                }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Book Your First Experience
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300">
                Join Our WhatsApp Community
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Modal */}
      <RSVPModal
        isOpen={isRSVPModalOpen}
        onClose={() => setIsRSVPModalOpen(false)}
        themeName={selectedTheme?.title || 'Movie Night'}
        onSubmit={handleRSVPSubmit}
      />

      <Footer />
    </div>
  );
};

export default MovieNights;
