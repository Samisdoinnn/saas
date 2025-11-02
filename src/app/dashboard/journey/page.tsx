'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Map, TrendingDown, Users, ShoppingCart, CreditCard, CheckCircle2 } from 'lucide-react';

const funnelStages = [
  { stage: 'Landing Page', users: 10000, percentage: 100, dropoff: 0, icon: Users },
  { stage: 'Product View', users: 7500, percentage: 75, dropoff: 25, icon: ShoppingCart },
  { stage: 'Add to Cart', users: 4500, percentage: 45, dropoff: 30, icon: ShoppingCart },
  { stage: 'Checkout', users: 2700, percentage: 27, dropoff: 18, icon: CreditCard },
  { stage: 'Purchase', users: 1890, percentage: 18.9, dropoff: 8.1, icon: CheckCircle2 },
];

const touchpoints = [
  { name: 'Email Campaign', visits: 3500, conversions: 420, rate: 12 },
  { name: 'Social Media', visits: 2800, conversions: 280, rate: 10 },
  { name: 'Organic Search', visits: 2200, conversions: 330, rate: 15 },
  { name: 'Paid Ads', visits: 1500, conversions: 225, rate: 15 },
];

export default function CustomerJourneyPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Customer Journey
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <Map className="w-4 h-4" />
            User flow mapping and conversion funnels
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Total Visitors</p>
            <p className="text-4xl font-bold text-gray-900">10,000</p>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Conversion Rate</p>
            <p className="text-4xl font-bold text-gray-900">18.9%</p>
            <p className="text-xs text-gray-500 mt-2">+2.3% from last month</p>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl border border-red-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Avg Drop-off</p>
            <p className="text-4xl font-bold text-gray-900">20.3%</p>
            <p className="text-xs text-gray-500 mt-2">Per stage</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <Map className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Avg Journey Time</p>
            <p className="text-4xl font-bold text-gray-900">8.5m</p>
            <p className="text-xs text-gray-500 mt-2">From visit to purchase</p>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Conversion Funnel</h2>
          <div className="space-y-4">
            {funnelStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div key={stage.stage} className="relative">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{stage.stage}</h3>
                          <p className="text-sm text-gray-600">{stage.users.toLocaleString()} users • {stage.percentage}%</p>
                        </div>
                        {index > 0 && (
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                            -{stage.dropoff}% drop-off
                          </span>
                        )}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-6 relative overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-6 rounded-full flex items-center justify-end pr-3 transition-all duration-500"
                          style={{ width: `${stage.percentage}%` }}
                        >
                          <span className="text-white text-xs font-bold">{stage.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {index < funnelStages.length - 1 && (
                    <div className="ml-6 h-4 w-0.5 bg-gray-300"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Touchpoint Analysis */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Touchpoint Analysis</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Channel</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Visits</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Conversions</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Conv. Rate</th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Performance</th>
                </tr>
              </thead>
              <tbody>
                {touchpoints.map((touchpoint) => (
                  <tr key={touchpoint.name} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-gray-900">{touchpoint.name}</td>
                    <td className="py-4 px-4 text-right text-gray-700">{touchpoint.visits.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right text-gray-700">{touchpoint.conversions.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        touchpoint.rate >= 15 ? 'bg-green-100 text-green-700' :
                        touchpoint.rate >= 10 ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {touchpoint.rate}%
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            touchpoint.rate >= 15 ? 'bg-green-500' :
                            touchpoint.rate >= 10 ? 'bg-blue-500' :
                            'bg-yellow-500'
                          }`}
                          style={{ width: `${(touchpoint.rate / 20) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Journey Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="text-lg font-bold text-gray-900 mb-3">🎯 Biggest Drop-off</h3>
            <p className="text-gray-700 mb-2">
              <span className="font-bold">Product View → Add to Cart</span>
            </p>
            <p className="text-sm text-gray-600 mb-4">30% of users drop off at this stage</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
              Optimize Stage
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <h3 className="text-lg font-bold text-gray-900 mb-3">✨ Best Performer</h3>
            <p className="text-gray-700 mb-2">
              <span className="font-bold">Organic Search</span>
            </p>
            <p className="text-sm text-gray-600 mb-4">15% conversion rate - highest among all channels</p>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
              Scale Channel
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Recommendation</h3>
            <p className="text-gray-700 mb-2">
              <span className="font-bold">Reduce Cart Abandonment</span>
            </p>
            <p className="text-sm text-gray-600 mb-4">Add exit-intent popups with discount offers</p>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-semibold">
              Implement
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
