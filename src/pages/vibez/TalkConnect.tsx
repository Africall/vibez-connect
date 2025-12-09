import React from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Clock, Calendar, MapPin, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const TalkConnect = () => {
  const schedules = [
    {
      day: "Sundays",
      time: "11:00 AM – Late",
      theme: "Classic Speed Dating Sessions",
      description: "Full-day slow burn experience with icebreakers, lunch rounds, golden hour mixers, and sunset match reveals."
    },
    {
      day: "Saturdays", 
      time: "4:00 PM – Late",
      theme: "Masked Edition – Mystery & Intrigue",
      description: "Mystery-packed, seductive experience where you reveal faces only after mutual agreement."
    }
  ];

  const upcomingDates = [
    {
      date: "January 12, 2025",
      type: "Classic Sunday Session",
      venue: "Rooftop Lounge, Westlands",
      price: "KSh 2,500"
    },
    {
      date: "January 18, 2025", 
      type: "Masked Saturday Edition",
      venue: "Private Creative Studio, Karen",
      price: "KSh 3,000"
    },
    {
      date: "January 26, 2025",
      type: "Classic Sunday Session", 
      venue: "Cozy Studio, Kilimani",
      price: "KSh 2,500"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-pink-500 via-rose-500 to-red-500">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-6">💘</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Talk & Connect
            </h1>
            <p className="text-2xl text-white/90 mb-4 font-medium">Speed Dating Events</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              Where Nairobi's boldest singles come to mingle, vibe, and connect in real life. 
              It's flirty. It's playful. It's intentional.
            </p>
          </div>
        </div>
      </section>

      {/* Special Edition Banner */}
      <section className="py-8 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-red-500 mr-2" />
              <h2 className="text-2xl font-bold text-red-500">SPECIAL EDITION ALERT</h2>
              <Zap className="w-6 h-6 text-red-500 ml-2" />
            </div>
            <h3 className="text-3xl font-bold mb-4">Talk & Connect: Squid Game Recruit Edition</h3>
            <p className="text-lg text-gray-300 mb-6">
              Not everyone gets in. Complete the gamified trials to earn your spot at our most exclusive event yet.
            </p>
            <Link 
              to="/squid-game-registration"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              🎭 ENTER THE TRIALS
            </Link>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">What is Talk & Connect?</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                Talk & Connect is our signature speed dating event designed for Gen Z and young adults in Nairobi who are tired of swiping, ghosting, and bios that don't match the vibe.
              </p>
              <p>
                Hosted in ambient rooftop lounges, cozy studios, or private creative venues — this experience puts real people back in front of each other for real chemistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedules */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">📅 Our Schedule</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {schedules.map((schedule, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <Calendar className="w-6 h-6 text-pink-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">{schedule.day}</h3>
                </div>
                <div className="flex items-center mb-4">
                  <Clock className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-lg text-gray-600">{schedule.time}</span>
                </div>
                <h4 className="text-xl font-semibold text-pink-600 mb-3">{schedule.theme}</h4>
                <p className="text-gray-600 leading-relaxed">{schedule.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sunday Experience Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">🔓 Sundays – Classic Sessions</h2>
            <p className="text-xl text-gray-600 text-center mb-8">11 AM till Late - A full-day slow burn experience</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-xl">
                <h4 className="font-bold text-lg text-gray-800 mb-3">Morning to Afternoon</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Mid-morning icebreaker games to warm you up</li>
                  <li>• Lunch-hour flirty table rounds</li>
                  <li>• Golden hour mixers and group games</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
                <h4 className="font-bold text-lg text-gray-800 mb-3">Evening & Night</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Sunset match cards and reveal games</li>
                  <li>• Drinks and deeper conversations</li>
                  <li>• Nighttime DJ set or open mic afterparty</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-pink-100 rounded-xl">
              <h4 className="font-bold text-lg text-pink-800 mb-2">What makes it special:</h4>
              <p className="text-pink-700">
                It's a full-day slow burn. Come early, relax, mingle — and maybe lock eyes with someone across the table you'll end up texting for the rest of the year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Saturday Masked Experience */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">🎭 Saturdays – Masked Theme</h2>
            <p className="text-xl text-gray-300 text-center mb-8">4 PM till Late - Mystery-packed, seductive, and theatrical</p>
            
            <div className="bg-gray-800 p-8 rounded-2xl mb-8">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                You come in a mask. You talk, flirt, and vibe. No faces, just presence. No judgments, just energy. 
                You'll only reveal faces after the final bell — if you both agree.
              </p>
              <p className="text-purple-400 font-medium text-center">
                💡 Think: Phantom of the Opera meets Nairobi rooftop.
              </p>
            </div>
            
            <h4 className="text-2xl font-bold mb-6 text-center text-purple-400">Bonus Experiences:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-purple-900/30 p-4 rounded-lg">
                <span className="text-purple-400">• Masked slow dance corner</span>
              </div>
              <div className="bg-purple-900/30 p-4 rounded-lg">
                <span className="text-purple-400">• Anonymous confession wall</span>
              </div>
              <div className="bg-purple-900/30 p-4 rounded-lg">
                <span className="text-purple-400">• "Remove the mask" mutual vote game</span>
              </div>
              <div className="bg-purple-900/30 p-4 rounded-lg">
                <span className="text-purple-400">• Candle-lit ambiance with jazz</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">🔥 What To Expect</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">🎯</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">Round Tables</h4>
                  <p className="text-gray-600">5–8 minute chats with 10–20 different dates. Move when the bell rings.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">💌</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">Match Cards</h4>
                  <p className="text-gray-600">Secretly mark who you'd like to reconnect with. We reveal mutual matches post-event.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">🧠</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">Convo Starters</h4>
                  <p className="text-gray-600">We provide fun prompts at every table. No awkward silences.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">🎁</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">Guest Packs</h4>
                  <p className="text-gray-600">Each guest receives a name card, mystery token, and access to our post-event gallery.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">📸</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">Polaroid Corner</h4>
                  <p className="text-gray-600">Get a memory shot with your favorite match or group.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="text-2xl mr-4">🎶</div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800 mb-2">After-Vibes</h4>
                  <p className="text-gray-600">DJ/Lo-fi/Lounge music flows into open mingling post-rounds. Stay late, sip slow.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Dates */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Upcoming Dates</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {upcomingDates.map((event, index) => (
              <div key={index} className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-xl border border-pink-100">
                <div className="flex items-center mb-3">
                  <Calendar className="w-5 h-5 text-pink-500 mr-2" />
                  <span className="font-semibold text-gray-800">{event.date}</span>
                </div>
                <h4 className="text-lg font-bold text-pink-600 mb-2">{event.type}</h4>
                <div className="flex items-center mb-3">
                  <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                  <span className="text-sm text-gray-600">{event.venue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-pink-600">{event.price}</span>
                  <button className="bg-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-pink-600 transition-colors">
                    RSVP
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Join Waitlist for Future Events
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TalkConnect;
