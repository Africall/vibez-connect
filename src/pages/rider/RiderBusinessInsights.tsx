import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Clock, TrendingUp, Star } from 'lucide-react';

export default function RiderBusinessInsights() {
  const insights = [
    {
      icon: <Target className="h-5 w-5 text-blue-600" />,
      title: 'Peak Hours',
      description: 'Most deliveries happen during lunch (12-2 PM) and evening (6-8 PM). Focus on these times to maximize earnings.',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      icon: <Clock className="h-5 w-5 text-green-600" />,
      title: 'Fast Deliveries',
      description: 'Your average delivery time is 22 minutes. Deliveries under 25 minutes typically get better ratings.',
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-purple-600" />,
      title: 'Weekend Bonus',
      description: 'Weekend deliveries can earn up to 35% more. Consider working weekends to boost your income.',
      color: 'bg-purple-50 border-purple-200'
    },
    {
      icon: <Star className="h-5 w-5 text-amber-600" />,
      title: 'Customer Satisfaction',
      description: 'Maintain your 4.7 rating by staying responsive and delivering on time. Good ratings lead to more orders.',
      color: 'bg-amber-50 border-amber-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Business Insights</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Insights Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {insights.map((insight, index) => (
            <Card key={index} className={`${insight.color} border-2`}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  {insight.icon}
                  {insight.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {insight.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
                This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-700">24</div>
                  <div className="text-sm text-green-600">Deliveries</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">KES 4,200</div>
                  <div className="text-sm text-blue-600">Earnings</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">4.7</div>
                  <div className="text-sm text-purple-600">Rating</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-700">22min</div>
                  <div className="text-sm text-orange-600">Avg Time</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-blue-600" />
                Goals Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Weekly Deliveries</span>
                  <span className="font-medium">24/30</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Monthly Earnings</span>
                  <span className="font-medium">KES 16,800/20,000</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '84%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Rating Target</span>
                  <span className="font-medium">4.7/5.0</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
