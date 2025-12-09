
import React, { useState } from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, Trophy, Gamepad2 } from 'lucide-react';
import PuzzleGamification from '@/components/vibez/PuzzleGamification';
import { GamificationProvider } from '@/contexts/GamificationContext';

const Events = () => {
  const [showPuzzles, setShowPuzzles] = useState(false);

  return (
    <GamificationProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="pt-20">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-orange-500 to-purple-600 text-white py-16">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Events</h1>
              <p className="text-xl md:text-2xl mb-2">Discover Your Next Vibe</p>
              <p className="text-lg">From speed dating to movie nights - find your perfect experience</p>
            </div>
          </section>

          {/* Gamification Toggle */}
          <section className="py-8 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <Trophy className="w-8 h-8 text-purple-600" />
                      <h2 className="text-2xl font-bold text-purple-600">Unlock Priority Access!</h2>
                    </div>
                    <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                      Complete fun puzzles to earn exclusive badges and get priority booking for your favorite events. 
                      Test your knowledge and join the VIP experience!
                    </p>
                    <Button 
                      onClick={() => setShowPuzzles(!showPuzzles)}
                      className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-lg px-8 py-3"
                    >
                      <Gamepad2 className="w-5 h-5 mr-2" />
                      {showPuzzles ? 'Hide Puzzles' : 'Start Puzzle Challenge'}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Puzzle Section */}
          {showPuzzles && (
            <section className="py-16 bg-white">
              <div className="container mx-auto px-4">
                <PuzzleGamification />
              </div>
            </section>
          )}

          {/* Coming Soon Events */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Card className="bg-gradient-to-r from-orange-50 to-purple-50">
                  <CardHeader>
                    <CardTitle className="text-3xl flex items-center justify-center gap-3">
                      <Calendar className="w-8 h-8" />
                      Events Coming Soon!
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-lg text-gray-700">
                      We're curating some amazing experiences for you. Complete puzzles above to get early access!
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-2xl">💘</span>
                        </div>
                        <h3 className="font-semibold">Speed Dating</h3>
                        <p className="text-sm text-gray-600">Find your match</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-2xl">🍿</span>
                        </div>
                        <h3 className="font-semibold">Movie Nights</h3>
                        <p className="text-sm text-gray-600">Cinema experiences</p>
                      </div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-2xl">🎤</span>
                        </div>
                        <h3 className="font-semibold">Music & Chill</h3>
                        <p className="text-sm text-gray-600">Vibe sessions</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </GamificationProvider>
  );
};

export default Events;
