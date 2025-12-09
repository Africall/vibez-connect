
import React, { useState } from 'react';
import { Briefcase, Camera, Mic, Users, PartyPopper, Mountain, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Header from '@/components/vibez/Header';
import Footer from '@/components/vibez/Footer';

const CorporateEvents = () => {
  const [bookingData, setBookingData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    eventType: '',
    preferredDate: '',
    locationPreference: '',
    attendees: '',
    servicesNeeded: [] as string[],
    customMessage: ''
  });

  const services = [
    {
      id: '360-photo-booth',
      title: '360° Photo Booth Experiences',
      icon: <Camera className="w-8 h-8" />,
      description: 'Interactive slow-mo booth with branded overlays and instant sharing',
      features: [
        'Interactive slow-mo booth + branded overlays',
        'Instant sharing via QR code',
        'Custom lighting, props & themes',
        'Available for single-day activations or multi-day expos'
      ],
      gradient: 'from-purple-500 to-pink-600',
      partner: 'In partnership with Empire 360'
    },
    {
      id: 'conference-hosting',
      title: 'Conference Event Hosting',
      icon: <Mic className="w-8 h-8" />,
      description: 'Professional MCs and coordinators with thematic setup',
      features: [
        'Professional MCs and coordinators',
        'Thematic setup & stage styling',
        'Branded panels, moderation, and networking games',
        'Audiovisual management & content scripting'
      ],
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'team-building',
      title: 'Team Building Activities',
      icon: <Users className="w-8 h-8" />,
      description: 'Creative team battles, challenges, and outdoor programs',
      features: [
        'Icebreaker games, challenge-based sessions',
        'Outdoor & off-site programs',
        'Creative team battles, scavenger hunts, escape zones',
        'Facilitators with crowd command and energy'
      ],
      gradient: 'from-green-500 to-teal-600'
    },
    {
      id: 'staff-parties',
      title: 'Staff Party Planning',
      icon: <PartyPopper className="w-8 h-8" />,
      description: 'End-of-year parties, celebrations, and themed events',
      features: [
        'End-of-year parties, celebration events, staff birthdays',
        'DJ + food + activities package',
        'Decor, themes, and vibe managers',
        'Optional 360° booth + media coverage'
      ],
      gradient: 'from-orange-500 to-red-600'
    },
    {
      id: 'retreats',
      title: 'Retreats and Escapes',
      icon: <Mountain className="w-8 h-8" />,
      description: '1-3 day offsite retreats with full service management',
      features: [
        '1–3 day offsite retreats in Naivasha, Mt. Kenya, or Machakos',
        'Camp-style or luxury packages',
        'Workshops + downtime balance',
        'Transport, food, venue booking all handled'
      ],
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      id: 'branded-experience',
      title: 'Branded Experience Design',
      icon: <Palette className="w-8 h-8" />,
      description: 'Product activations and culture-building experiences',
      features: [
        'Product activations with social media moments',
        'Internal culture-building events',
        'Themed experiences to match brand colors, values, and voice',
        'Full experience scripting and post-event reels'
      ],
      gradient: 'from-pink-500 to-rose-600'
    }
  ];

  const portfolioItems = [
    {
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      company: 'SafiTech Group',
      caption: 'Team building retreat with interactive challenges'
    },
    {
      image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      company: 'Nuru Beverages',
      caption: '360° booth activation at product launch'
    },
    {
      image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      company: 'BuildWell Kenya',
      caption: 'Corporate conference with professional MC services'
    },
    {
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      company: 'InnovateTech Ltd',
      caption: 'Staff awards night with branded decor'
    },
    {
      image: 'https://images.unsplash.com/photo-1527576539890-dfa815648363?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      company: 'Horizon Finance',
      caption: 'Luxury retreat at Mt. Kenya with team workshops'
    }
  ];

  const testimonials = [
    {
      quote: "The most energetic team building we've ever had. People still talk about it.",
      author: "Cynthia, HR Manager",
      company: "SafiTech Group"
    },
    {
      quote: "That 360° booth went viral. Everyone had it on their stories!",
      author: "Brian, Brand Manager",
      company: "Nuru Beverages"
    },
    {
      quote: "They handled everything — we just showed up and enjoyed our company retreat.",
      author: "Martha, CEO",
      company: "BuildWell Kenya"
    }
  ];

  const eventTypes = [
    'Conference Event',
    'Team Building Activity',
    'Staff Party',
    'Company Retreat',
    'Product Launch',
    'Brand Activation',
    'Training Workshop',
    'Other'
  ];

  const serviceOptions = [
    '360° Photo Booth',
    'Conference Hosting',
    'Team Building',
    'Staff Party Planning',
    'Retreat Organization',
    'Branded Experience Design',
    'MC Services',
    'Photography/Videography'
  ];

  const handleServiceToggle = (service: string) => {
    setBookingData(prev => ({
      ...prev,
      servicesNeeded: prev.servicesNeeded.includes(service)
        ? prev.servicesNeeded.filter(s => s !== service)
        : [...prev.servicesNeeded, service]
    }));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Corporate event booking submitted:', bookingData);
    alert('Booking request submitted! We\'ll contact you within 24 hours to discuss your corporate event.');
    setBookingData({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      eventType: '',
      preferredDate: '',
      locationPreference: '',
      attendees: '',
      servicesNeeded: [],
      customMessage: ''
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Corporate Event Solutions
              <span className="block text-blue-300">Vibez Connect</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              "Where corporate meets creativity."
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
              <p className="text-lg text-white/90">
                We help brands and teams break free from boardroom boredom.
                Whether it's a rooftop launch party, a staff retreat, or a conference that actually feels fun — 
                we turn your goals into immersive experiences.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 text-white/90">
              <Briefcase className="w-5 h-5" />
              <span>Professional Excellence Meets Creative Innovation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            ✨ What We Offer
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Comprehensive corporate event solutions tailored to your brand
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader className={`bg-gradient-to-br ${service.gradient} text-white rounded-t-lg`}>
                  <div className="flex items-center gap-4 mb-4">
                    {service.icon}
                    <div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      {service.partner && (
                        <p className="text-white/80 text-sm mt-1">{service.partner}</p>
                      )}
                    </div>
                  </div>
                  <CardDescription className="text-white/90 text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-6">
                  <ul className="space-y-3 text-gray-700">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-green-500 mt-1 text-lg">•</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Slider */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            🎞️ Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Here's how we've vibed with other teams...
          </p>
          
          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {portfolioItems.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.caption}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-bold text-lg text-gray-800 mb-1">{item.company}</h4>
                        <p className="text-gray-600 text-sm">{item.caption}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            🗣️ What Our Clients Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="text-4xl text-blue-500 mb-4">"</div>
                  <p className="text-gray-700 italic text-lg leading-relaxed">
                    {testimonial.quote}
                  </p>
                  <div className="pt-4 border-t">
                    <p className="font-bold text-gray-800">{testimonial.author}</p>
                    <p className="text-gray-600 text-sm">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Dialog */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            📝 Ready to Plan Your Corporate Event?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Whether you're planning a training, party, launch, or retreat — we're here to turn it into something your team will actually remember.
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 mb-4">
                📩 Book Your Event
              </Button>
            </DialogTrigger>
            
            <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Corporate Event Booking</DialogTitle>
                <DialogDescription>
                  Tell us about your event and we'll create an unforgettable experience
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={bookingData.fullName}
                    onChange={(e) => setBookingData({...bookingData, fullName: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={bookingData.companyName}
                    onChange={(e) => setBookingData({...bookingData, companyName: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={bookingData.email}
                    onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={bookingData.phone}
                    onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                
                <Select onValueChange={(value) => setBookingData({...bookingData, eventType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Event Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={bookingData.preferredDate}
                    onChange={(e) => setBookingData({...bookingData, preferredDate: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Location Preference"
                    value={bookingData.locationPreference}
                    onChange={(e) => setBookingData({...bookingData, locationPreference: e.target.value})}
                    className="px-3 py-2 border border-gray-300 rounded-md"
                    required
                  />
                </div>
                
                <input
                  type="number"
                  placeholder="Number of Attendees"
                  value={bookingData.attendees}
                  onChange={(e) => setBookingData({...bookingData, attendees: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Services Needed (Select multiple):</label>
                  <div className="grid grid-cols-2 gap-2">
                    {serviceOptions.map((service) => (
                      <label key={service} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={bookingData.servicesNeeded.includes(service)}
                          onChange={() => handleServiceToggle(service)}
                          className="rounded"
                        />
                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <textarea
                  placeholder="Tell us more about your event vision, special requirements, or any questions..."
                  value={bookingData.customMessage}
                  onChange={(e) => setBookingData({...bookingData, customMessage: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md h-24 resize-none"
                />
                
                <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600">
                  Submit Booking Request
                </Button>
              </form>
            </DialogContent>
          </Dialog>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              📞 Request a Callback
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              📅 Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CorporateEvents;
