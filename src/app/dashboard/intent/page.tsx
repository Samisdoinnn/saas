'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Target, TrendingUp, AlertCircle, CheckCircle2, Brain } from 'lucide-react';

export default function PurchaseIntentPage() {
  const highIntentSessions = [
    { id: 1, user: 'user_8472', score: 92, confidence: 'High', products: 3, timeOnSite: '8m 32s', lastAction: 'Viewing checkout' },
    { id: 2, user: 'user_3291', score: 88, confidence: 'High', products: 2, timeOnSite: '12m 15s', lastAction: 'Added to cart' },
    { id: 3, user: 'user_5647', score: 85, confidence: 'High', products: 4, timeOnSite: '6m 48s', lastAction: 'Comparing products' },
    { id: 4, user: 'user_9123', score: 78, confidence: 'Medium', products: 2, timeOnSite: '4m 22s', lastAction: 'Product page view' },
    { id: 5, user: 'user_2847', score: 75, confidence: 'Medium', products: 1, timeOnSite: '9m 10s', lastAction: 'Reading reviews' },
  ];

  const featureImportance = [
    { feature: 'Cart Activity', importance: 95, color: 'bg-blue-500' },
    { feature: 'Time on Site', importance: 88, color: 'bg-green-500' },
    { feature: 'Product Views', importance: 82, color: 'bg-purple-500' },
    { feature: 'Checkout Initiated', importance: 78, color: 'bg-orange-500' },
    { feature: 'Search Queries', importance: 65, color: 'bg-pink-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Purchase Intent Dashboard
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <Brain className="w-4 h-4" />
            AI-powered purchase intent predictions and insights
          </p>
        </div>

        {/* ML Model Performance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Model Accuracy</p>
            <p className="text-4xl font-bold text-gray-900">95.2%</p>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Predictions Today</p>
            <p className="text-4xl font-bold text-gray-900">1,247</p>
            <p className="text-xs text-gray-500 mt-2">+18% from yesterday</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Conversion Rate</p>
            <p className="text-4xl font-bold text-gray-900">68%</p>
            <p className="text-xs text-gray-500 mt-2">High intent sessions</p>
          </div>
        </div>

        {/* Feature Importance */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Feature Importance</h2>
          <div className="space-y-4">
            {featureImportance.map((item) => (
              <div key={item.feature}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.feature}</span>
                  <span className="text-sm font-bold text-gray-900">{item.importance}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`${item.color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${item.importance}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Intent Sessions */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">High Intent Sessions</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Intent Score</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Confidence</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Products Viewed</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Time on Site</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Last Action</th>
                </tr>
              </thead>
              <tbody>
                {highIntentSessions.map((session) => (
                  <tr key={session.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm text-gray-900">{session.user}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              session.score >= 85 ? 'bg-green-500' : 
                              session.score >= 70 ? 'bg-yellow-500' : 
                              'bg-orange-500'
                            }`}
                            style={{ width: `${session.score}%` }}
                          ></div>
                        </div>
                        <span className="font-bold text-gray-900">{session.score}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                        session.confidence === 'High' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {session.confidence === 'High' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {session.confidence}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-700">{session.products}</td>
                    <td className="py-4 px-4 text-gray-700">{session.timeOnSite}</td>
                    <td className="py-4 px-4 text-gray-600 text-sm">{session.lastAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
