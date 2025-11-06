import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Clock, TrendingUp, Star } from 'lucide-react';

interface InsightsData {
  peakHours: string;
  avgDeliveryTime: number;
  weekendBonus: number;
  rating: number;
  weeklyDeliveries: number;
  weeklyEarnings: number;
  monthlyEarnings: number;
  monthlyTarget: number;
  weeklyTarget: number;
  ratingTarget: number;
}

export default function RiderBusinessInsights() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [insightsData, setInsightsData] = useState<InsightsData>({
    peakHours: '12-2 PM, 6-8 PM',
    avgDeliveryTime: 22,
    weekendBonus: 35,
    rating: 4.7,
    weeklyDeliveries: 24,
    weeklyEarnings: 4200,
    monthlyEarnings: 16800,
    monthlyTarget: 20000,
    weeklyTarget: 30,
    ratingTarget: 5.0
  });

  useEffect(() => {
    if (user) {
      fetchInsightsData();
    }
  }, [user]);

  const fetchInsightsData = async () => {
    // Use hardcoded dummy data as requested
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const insights = [
    {
      icon: <Target className="h-5 w-5 text-blue-600" />,
      title: 'Peak Hours',
      description: `Most deliveries happen around ${insightsData.peakHours}. Focus on these times to maximize earnings.`,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      icon: <Clock className="h-5 w-5 text-green-600" />,
      title: 'Fast Deliveries',
      description: `Your average delivery time is ${insightsData.avgDeliveryTime} minutes. Deliveries under 25 minutes typically get better ratings.`,
      color: 'bg-green-50 border-green-200'
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-purple-600" />,
      title: 'Weekend Bonus',
      description: `Weekend deliveries earn ${insightsData.weekendBonus}% more than weekdays. Consider working weekends to boost your income.`,
      color: 'bg-purple-50 border-purple-200'
    },
    {
      icon: <Star className="h-5 w-5 text-amber-600" />,
      title: 'Customer Satisfaction',
      description: `Maintain your ${insightsData.rating} rating by staying responsive and delivering on time. Good ratings lead to more orders.`,
      color: 'bg-amber-50 border-amber-200'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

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
                  <div className="text-2xl font-bold text-green-700">{insightsData.weeklyDeliveries}</div>
                  <div className="text-sm text-green-600">Deliveries</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-700">KES {insightsData.weeklyEarnings.toLocaleString()}</div>
                  <div className="text-sm text-blue-600">Earnings</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700">{insightsData.rating}</div>
                  <div className="text-sm text-purple-600">Rating</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-700">{insightsData.avgDeliveryTime}min</div>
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
                  <span className="font-medium">{insightsData.weeklyDeliveries}/{insightsData.weeklyTarget}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${Math.min((insightsData.weeklyDeliveries / insightsData.weeklyTarget) * 100, 100)}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Monthly Earnings</span>
                  <span className="font-medium">KES {insightsData.monthlyEarnings.toLocaleString()}/{insightsData.monthlyTarget.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${Math.min((insightsData.monthlyEarnings / insightsData.monthlyTarget) * 100, 100)}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Rating Target</span>
                  <span className="font-medium">{insightsData.rating}/{insightsData.ratingTarget}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: `${(insightsData.rating / insightsData.ratingTarget) * 100}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
