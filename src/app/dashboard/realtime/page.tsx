'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Activity, Zap, Users, Eye, Clock, TrendingUp } from 'lucide-react';

export default function RealtimePage() {
  const [liveUsers, setLiveUsers] = useState(0);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLiveUsers(Math.floor(Math.random() * 50) + 10);
      
      // Add new event
      const eventTypes = ['page_view', 'product_view', 'add_to_cart', 'checkout_start', 'purchase'];
      const newEvent = {
        id: Date.now(),
        type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
        user: `User ${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toLocaleTimeString(),
        page: `/product/${Math.floor(Math.random() * 100)}`,
      };
      
      setEvents(prev => [newEvent, ...prev].slice(0, 10));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Real-time Analytics
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Live system monitoring and event streaming
          </p>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-500" />
            System Health
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-3">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{liveUsers}</p>
              <p className="text-sm text-gray-600 mt-1">Active Users</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">99.9%</p>
              <p className="text-sm text-gray-600 mt-1">Uptime</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-3">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">45ms</p>
              <p className="text-sm text-gray-600 mt-1">Avg Response</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-3">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">2.4K</p>
              <p className="text-sm text-gray-600 mt-1">Events/min</p>
            </div>
          </div>
        </div>

        {/* Live Events Stream */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-500" />
              Live Events Stream
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live</span>
            </div>
          </div>

          <div className="space-y-3">
            {events.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Waiting for events...</p>
              </div>
            ) : (
              events.map((event) => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors animate-fadeIn"
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center
                      ${event.type === 'purchase' ? 'bg-green-100' : 
                        event.type === 'add_to_cart' ? 'bg-blue-100' : 
                        event.type === 'checkout_start' ? 'bg-purple-100' : 
                        'bg-gray-100'}
                    `}>
                      <Activity className={`w-5 h-5 ${
                        event.type === 'purchase' ? 'text-green-600' : 
                        event.type === 'add_to_cart' ? 'text-blue-600' : 
                        event.type === 'checkout_start' ? 'text-purple-600' : 
                        'text-gray-600'
                      }`} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{event.type.replace('_', ' ').toUpperCase()}</p>
                      <p className="text-sm text-gray-600">{event.user} • {event.page}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{event.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
