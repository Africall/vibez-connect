
import React, { useState } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Clock, Star, Zap, Trophy } from 'lucide-react';
import OtakuPuzzle from '@/components/vibez/OtakuPuzzle';

const OtakuAfterHours = () => {
  const [showPuzzle, setShowPuzzle] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="text-6xl mb-6">🌙✨</div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Otaku After Hours
              </h1>
              <p className="text-3xl md:text-4xl font-bold mb-4 text-purple-300">The Summoning</p>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                You've been chosen. Step into the shadows where anime legends come alive and connections transcend reality.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Badge className="bg-purple-600 text-white px-4 py-2 text-lg">
                  <Calendar className="w-4 h-4 mr-2" />
                  July 19, 2025
                </Badge>
                <Badge className="bg-indigo-600 text-white px-4 py-2 text-lg">
                  <Clock className="w-4 h-4 mr-2" />
                  9:00 PM - 3:00 AM
                </Badge>
                <Badge className="bg-pink-600 text-white px-4 py-2 text-lg">
                  <MapPin className="w-4 h-4 mr-2" />
                  Secret Location
                </Badge>
              </div>

              <Button 
                onClick={() => setShowPuzzle(true)}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-xl px-8 py-4 rounded-full"
              >
                <Zap className="w-5 h-5 mr-2" />
                Begin The Summoning Ritual
              </Button>
            </div>
          </div>
        </section>

        {/* Puzzle Section */}
        {showPuzzle && (
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <Button 
                  onClick={() => setShowPuzzle(false)}
                  variant="outline"
                  className="mb-6"
                >
                  ← Back to Event Details
                </Button>
                <OtakuPuzzle />
              </div>
            </div>
          </section>
        )}

        {/* Event Details */}
        {!showPuzzle && (
          <>
            {/* What Awaits Section */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Awaits You</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                      <CardHeader>
                        <CardTitle className="flex items-center text-purple-700">
                          <span className="text-2xl mr-3">🎭</span>
                          Midnight Anime Marathon
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Curated screenings of cult classics and hidden gems that only true otaku know. 
                          From psychological thrillers to romantic masterpieces.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
                      <CardHeader>
                        <CardTitle className="flex items-center text-pink-700">
                          <span className="text-2xl mr-3">🎪</span>
                          Cosplay Showcase
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Channel your favorite character and compete for exclusive prizes. 
                          Professional photography included for your portfolio.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                      <CardHeader>
                        <CardTitle className="flex items-center text-indigo-700">
                          <span className="text-2xl mr-3">🎌</span>
                          Japanese Culture Corner
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Authentic tea ceremony, calligraphy stations, and traditional games. 
                          Connect with culture beyond the screen.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                      <CardHeader>
                        <CardTitle className="flex items-center text-purple-700">
                          <span className="text-2xl mr-3">💫</span>
                          Otaku Speed Connect
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700">
                          Find your anime soulmate through personality quizzes and compatibility games. 
                          Meaningful connections await.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </section>

            {/* Timeline Section */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">The Night's Journey</h2>
                  
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        9
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">9:00 PM - The Gathering</h3>
                        <p className="text-gray-600">Welcome ritual, introductions, and costume contest registration</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                        10
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">10:00 PM - First Screening</h3>
                        <p className="text-gray-600">Cult classic anime film with interactive discussions</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                        12
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">12:00 AM - Midnight Madness</h3>
                        <p className="text-gray-600">Cosplay showcase, speed connect sessions, and cultural activities</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        2
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">2:00 AM - Dawn Screening</h3>
                        <p className="text-gray-600">Emotional finale film as the night winds down</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Exclusive Features */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Exclusive Features</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Trophy className="w-8 h-8 text-purple-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">Limited Edition Merch</h3>
                      <p className="text-gray-600">Exclusive event merchandise only available to attendees</p>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-8 h-8 text-indigo-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">VIP Lounge Access</h3>
                      <p className="text-gray-600">Private area for deeper conversations and connections</p>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Star className="w-8 h-8 text-pink-600" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3">Memory Book</h3>
                      <p className="text-gray-600">Professional photos and contact exchange for lasting connections</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-purple-900 to-indigo-900 text-white">
              <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                  <h2 className="text-4xl font-bold mb-6">Your Summoning Awaits</h2>
                  <p className="text-xl mb-8">
                    Only 40 spots available. Complete the ritual to secure your place among the chosen.
                  </p>
                  
                  <Button 
                    onClick={() => setShowPuzzle(true)}
                    size="lg"
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-xl px-8 py-4 rounded-full"
                  >
                    Complete The Summoning Ritual
                  </Button>

                  <p className="text-sm text-gray-300 mt-4">
                    Event details will be revealed upon successful completion
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default OtakuAfterHours;
