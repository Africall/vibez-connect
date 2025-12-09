
import React from 'react';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Users, Lock, Camera, Target, Eye } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-500 to-purple-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
            <p className="text-xl md:text-2xl mb-2">Vibez Connect</p>
            <p className="text-lg italic">"Event & Experience Curators"</p>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
                <span className="text-2xl">🌍</span> WHO WE ARE
              </h2>
              <div className="text-lg leading-relaxed space-y-4 text-gray-700">
                <p>
                  Vibez Connect is a Nairobi-based creative events collective. 
                  We were born from a need for more authentic, fun, and meaningful human connections.
                </p>
                <p>
                  Whether it's flirty speed dating under fairy lights, anime marathons in cozy lounges, 
                  360° booths at conferences, or wild waterfall road trips — we plan the laughs, the vibes, 
                  the flirtation, and the escape.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Origin Story */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
                <span className="text-2xl">🌱</span> OUR ORIGIN STORY
              </h2>
              <div className="text-lg leading-relaxed space-y-4 text-gray-700">
                <p>
                  It started with a question: "What if dating, chilling, and team building weren't awkward, boring, or forced?"
                </p>
                <p>
                  Just a group of creatives, romantics, and storytellers who were tired of scrolling and ready to build something real, bold, and experiential.
                </p>
                <p>
                  From one rooftop mixer… to vibey bus movies… to themed escapes with strangers who became soulmates — Vibez Connect is now a movement of moments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Makes Us Unique */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
                <span className="text-2xl">🎨</span> WHAT MAKES US UNIQUE
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-orange-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <span className="text-2xl">🧩</span> Gamified Entry
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Some events can't be joined — they must be unlocked.</p>
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <span className="text-2xl">🌀</span> Theme-First Planning
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>From Anime After Dark to Soda & Pop karaoke, we don't just throw events — we build moods.</p>
                  </CardContent>
                </Card>

                <Card className="border-orange-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Lock className="w-6 h-6" /> Exclusivity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Small curated numbers, waitlists, player cards, and symbol systems create thrill & FOMO.</p>
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Users className="w-6 h-6" /> Multigenerational Connection
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>We honor both Gen Z aesthetics and retro nostalgia. "Oldies" are invited to reconnect.</p>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Camera className="w-6 h-6" /> Memories Built In
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Every event ends with reels, recap videos, and story drops — you feel like the main character.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-orange-700">
                      <Target className="w-8 h-8" />
                      <span className="text-2xl">🚀</span> OUR MISSION
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      To curate high-vibe, inclusive, and unforgettable experiences that bring people together — one laugh, one flirt, one adventure at a time.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-purple-700">
                      <Eye className="w-8 h-8" />
                      <span className="text-2xl">🌟</span> OUR VISION
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">
                      To become Kenya's #1 youth-centered events company that connects people through creativity, emotion, and curated chaos — on rooftops, roads, and rivers.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Meet the Team */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
                <span className="text-2xl">👩‍🎤</span> MEET THE TEAM
              </h2>
              
              <Card className="bg-gradient-to-r from-orange-50 to-purple-50">
                <CardHeader className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">JM</span>
                  </div>
                  <CardTitle className="text-2xl">James Melwish</CardTitle>
                  <p className="text-lg text-gray-600">Founder & CEO – Vibez Connect</p>
                  <p className="italic text-orange-600">"If the vibe's not right, the connection won't be real."</p>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-700">
                  <p>
                    James Melwish is the visionary mind and vibrant soul behind Vibez Connect. A passionate event strategist, 
                    creative director, and community builder, he founded the platform out of a deep belief that authentic human 
                    connection doesn't happen by chance — it happens by curation.
                  </p>
                  <p>
                    With a background in customer experience, digital culture, and brand management, James has mastered the art 
                    of transforming ordinary meetups into unforgettable memories. He merges his love for music, cinema, culture, 
                    and social psychology to design experiences that spark chemistry, break the ice, and live on in reels, memories, and conversations.
                  </p>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">As CEO, James oversees:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Event concept development (from Talk & Connect to Movie on the Bus)</li>
                      <li>• Brand partnerships and corporate experience design</li>
                      <li>• Gamified systems and immersive storytelling strategies</li>
                      <li>• Team leadership across creative, logistics, and execution units</li>
                    </ul>
                  </div>
                  
                  <p>
                    Under his leadership, Vibez Connect has evolved into one of Nairobi's most forward-thinking event collectives, 
                    known for its blend of Gen Z energy, nostalgic nods, and themed escapism.
                  </p>
                  <p className="text-center italic font-medium text-purple-600">
                    "We don't just plan events. We design feelings."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
