import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, Clock, Package2, Camera, Gift, TrendingUp, Users, Star, MapPin, Zap } from 'lucide-react';

export default function RiderBusinessInsights() {
  const insights = [
    {
      icon: <Target className="h-5 w-5 text-blue-600" />,
      title: 'DELIVERY OPPORTUNITY',
      description: 'High-demand areas show 40% more delivery requests during lunch hours (12-2 PM). Position yourself in Westlands or CBD during peak times.',
      action: 'View Peak Areas',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      icon: <Clock className="h-5 w-5 text-orange-600" />,
      title: 'TIMING OPTIMIZATION',
      description: 'Your fastest delivery times are between 6-8 PM (avg 18 mins). Consider focusing on evening shifts for better ratings and tips.',
      action: 'Evening Schedule',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      icon: <Package2 className="h-5 w-5 text-green-600" />,
      title: 'CUSTOMER PREFERENCES',
      description: '85% of your deliveries are food orders. Specializing in restaurant deliveries could increase your acceptance rate by 25%.',
      action: 'Focus on Food',
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: <MapPin className="h-5 w-5 text-purple-600" />,
      title: 'ROUTE OPTIMIZATION',
      description: 'Taking deliveries in your familiar neighborhoods reduces delivery time by 30%. Build expertise in 2-3 key areas.',
      action: 'Local Routes',
      color: 'bg-purple-50 border-purple-200'
    },
    {
      icon: <Star className="h-5 w-5 text-pink-600" />,
      title: 'RATING BOOST',
      description: 'Deliveries completed within 25 minutes receive 4.8+ ratings. Focus on speed and customer communication.',
      action: 'Speed Training',
      color: 'bg-pink-50 border-pink-200'
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-indigo-600" />,
      title: 'INCOME MAXIMIZATION',
      description: 'Weekend deliveries pay 35% more than weekdays. Working 2 weekend days could increase weekly earnings by KES 2,500.',
      action: 'Weekend Focus',
      color: 'bg-indigo-50 border-indigo-200'
    },
    {
      icon: <Users className="h-5 w-5 text-teal-600" />,
      title: 'CUSTOMER RELATIONSHIP',
      description: 'You have 45 repeat customers. Building relationships with regular customers increases tips by 40%.',
      action: 'Customer Loyalty',
      color: 'bg-teal-50 border-teal-200'
    },
    {
      icon: <Zap className="h-5 w-5 text-yellow-600" />,
      title: 'EFFICIENCY BOOST',
      description: 'Using navigation apps reduces delivery time by 20%. Consider upgrading to GPS-enabled devices for better performance.',
      action: 'GPS Upgrade',
      color: 'bg-yellow-50 border-yellow-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">BUSINESS INSIGHTS & RECOMMENDATIONS</h1>
            <div className="flex gap-2">
              <Button variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid gap-4 md:grid-cols-2">
          {insights.map((insight, index) => (
            <Card key={index} className={`${insight.color} border-2 hover:shadow-lg transition-shadow`}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  {insight.icon}
                  {insight.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {insight.description}
                </p>
                <Button size="sm" variant="outline" className="w-full">
                  {insight.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Weekly Performance Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">24</div>
                  <div className="text-sm text-green-600">Deliveries</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">KES 4,200</div>
                  <div className="text-sm text-blue-600">Earnings</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">4.7</div>
                  <div className="text-sm text-purple-600">Avg Rating</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-700">22min</div>
                  <div className="text-sm text-orange-600">Avg Time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                Goals & Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Weekly Delivery Goal</span>
                    <span>24/30</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '80%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Monthly Earnings Goal</span>
                    <span>KES 16,800/20,000</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '84%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Customer Satisfaction</span>
                    <span>4.7/5.0</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <Star className="h-4 w-4" />
                  <span>Achievement Unlocked: "Speed Demon" - 10 deliveries under 20 mins!</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
