'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Bell, CheckCircle2, AlertTriangle, Info, TrendingUp } from 'lucide-react';

const notifications = [
  { id: 1, type: 'success', title: 'High Intent User Detected', message: 'User user_8472 shows 92% purchase intent', time: '2 minutes ago', read: false },
  { id: 2, type: 'warning', title: 'Anomaly Detected', message: 'Unusual activity from IP 192.168.1.1', time: '15 minutes ago', read: false },
  { id: 3, type: 'info', title: 'Weekly Report Ready', message: 'Your analytics report is ready for download', time: '1 hour ago', read: true },
  { id: 4, type: 'success', title: 'Conversion Goal Achieved', message: 'You reached 1,000 conversions this month', time: '3 hours ago', read: true },
  { id: 5, type: 'info', title: 'New Feature Available', message: 'Check out our new cohort analysis tool', time: '1 day ago', read: true },
];

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Notifications</h1>
            <p className="text-gray-600 mt-2 flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Stay updated with your analytics
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold">
            Mark All as Read
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-colors ${
                  notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className={`p-3 rounded-lg ${
                  notification.type === 'success' ? 'bg-green-100' :
                  notification.type === 'warning' ? 'bg-orange-100' :
                  'bg-blue-100'
                }`}>
                  {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                  {notification.type === 'warning' && <AlertTriangle className="w-5 h-5 text-orange-600" />}
                  {notification.type === 'info' && <Info className="w-5 h-5 text-blue-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                    {!notification.read && <span className="w-2 h-2 bg-blue-600 rounded-full"></span>}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
