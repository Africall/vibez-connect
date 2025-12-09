
import React, { useState } from 'react';
import { Calendar, Clock, Users, Music, Mic, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';

const MusicChill = () => {
  const [selectedExperience, setSelectedExperience] = useState<string>('');
  const [isPrivateSession, setIsPrivateSession] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    groupSize: '',
    preferredDate: '',
    specialRequests: ''
  });

  const musicExperiences = [
    {
      id: 'karaoke',
      title: 'Karaoke Evenings',
      icon: <Mic className="w-8 h-8" />,
      description: 'Sing your heart out with the latest hits and classic favorites',
      features: [
        'Private karaoke rooms with premium sound systems',
        'Extensive song library (English, Swahili, local hits)',
        'Group performances and solo spotlights',
        'Complimentary refreshments and snacks'
      ],
      publicPrice: 'KSh 1,500',
      privatePrice: 'KSh 25,000',
      nextDate: 'Every Friday 7:00 PM',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 'soda-pop',
      title: 'Soda & Pop Nights',
      icon: <Volume2 className="w-8 h-8" />,
      description: 'Nostalgic vibes with the best pop hits from the 90s to today',
      features: [
        'Curated playlists of pop classics and current hits',
        'Interactive music games and trivia',
        'Themed cocktails and mocktails',
        'Dance floor with professional DJ'
      ],
      publicPrice: 'KSh 2,000',
      privatePrice: 'KSh 30,000',
      nextDate: 'Every Saturday 8:00 PM',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'oldies-jazz',
      title: 'Oldies, Jazz & Afrobeat',
      icon: <Music className="w-8 h-8" />,
      description: 'Sophisticated evenings with timeless classics and African rhythms',
      features: [
        'Live jazz performances and Afrobeat sessions',
        'Vinyl record listening experiences',
        'Premium bar with craft cocktails',
        'Intimate setting with lounge ambiance'
      ],
      publicPrice: 'KSh 2,500',
      privatePrice: 'KSh 35,000',
      nextDate: 'Every Sunday 6:00 PM',
      gradient: 'from-amber-500 to-orange-600'
    }
  ];

  const handleBooking = (experienceId: string) => {
    setSelectedExperience(experienceId);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const experience = musicExperiences.find(exp => exp.id === selectedExperience);
    console.log('Booking submitted:', {
      experience: experience?.title,
      isPrivate: isPrivateSession,
      ...bookingData
    });
    alert(`Booking request submitted for ${experience?.title}! We'll contact you within 24 hours.`);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      groupSize: '',
      preferredDate: '',
      specialRequests: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Music & Chill Sessions
              <span className="block text-yellow-300">Vibez Connect</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Where music meets connection. Sing, dance, and vibe to unforgettable rhythms.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/90">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5" />
                <span>Live Performances</span>
              </div>
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5" />
                <span>Karaoke Nights</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>Group Sessions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Experiences */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            🎵 Our Music Experiences
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Three unique vibes, one unforgettable experience
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {musicExperiences.map((experience, index) => (
              <Card key={experience.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <CardHeader className={`bg-gradient-to-br ${experience.gradient} text-white rounded-t-lg`}>
                  <div className="flex items-center gap-4 mb-4">
                    {experience.icon}
                    <CardTitle className="text-2xl">{experience.title}</CardTitle>
                  </div>
                  <CardDescription className="text-white/90 text-base">
                    {experience.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-6 space-y-4">
                  <ul className="space-y-2 text-sm text-gray-600">
                    {experience.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Public Sessions:</span>
                      <span className="font-bold text-lg">{experience.publicPrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Private Groups:</span>
                      <span className="font-bold text-lg">{experience.privatePrice}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-600">
                      <Calendar className="w-4 h-4" />
                      <span>{experience.nextDate}</span>
                    </div>
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        onClick={() => handleBooking(experience.id)}
                      >
                        Book Now
                      </Button>
                    </DialogTrigger>
                    
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Book {experience.title}</DialogTitle>
                        <DialogDescription>
                          Choose between public sessions or private group bookings
                        </DialogDescription>
                      </DialogHeader>
                      
                      <form onSubmit={handleSubmitBooking} className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Switch
                            id="private-session"
                            checked={isPrivateSession}
                            onCheckedChange={setIsPrivateSession}
                          />
                          <label htmlFor="private-session" className="text-sm font-medium">
                            Private Session ({experience.privatePrice})
                          </label>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={bookingData.name}
                            onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-md"
                            required
                          />
                          <input
                            type="email"
                            placeholder="Email"
                            value={bookingData.email}
                            onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-md"
                            required
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            value={bookingData.phone}
                            onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-md"
                            required
                          />
                          <input
                            type="number"
                            placeholder="Group Size"
                            value={bookingData.groupSize}
                            onChange={(e) => setBookingData({...bookingData, groupSize: e.target.value})}
                            className="px-3 py-2 border border-gray-300 rounded-md"
                            required
                          />
                        </div>
                        
                        <input
                          type="date"
                          value={bookingData.preferredDate}
                          onChange={(e) => setBookingData({...bookingData, preferredDate: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                          required
                        />
                        
                        <textarea
                          placeholder="Special requests or preferences..."
                          value={bookingData.specialRequests}
                          onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md h-20 resize-none"
                        />
                        
                        <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                          Submit Booking Request
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            🎤 Ready to Make Some Noise?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join our music community and never miss a beat!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
              Join Our WhatsApp Group
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              View All Upcoming Sessions
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MusicChill;
