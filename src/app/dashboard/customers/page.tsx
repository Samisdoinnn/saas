'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Users, Smartphone, Globe, Chrome, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const deviceData = [
  { name: 'Desktop', value: 45, color: '#3B82F6' },
  { name: 'Mobile', value: 35, color: '#10B981' },
  { name: 'Tablet', value: 20, color: '#F59E0B' },
];

const countryData = [
  { country: 'United States', users: 12500, revenue: 45000 },
  { country: 'United Kingdom', users: 8300, revenue: 32000 },
  { country: 'Germany', users: 6200, revenue: 28000 },
  { country: 'France', users: 5100, revenue: 22000 },
  { country: 'Canada', users: 4800, revenue: 19000 },
];

const browserData = [
  { browser: 'Chrome', percentage: 65, users: 32500 },
  { browser: 'Safari', percentage: 20, users: 10000 },
  { browser: 'Firefox', percentage: 10, users: 5000 },
  { browser: 'Edge', percentage: 5, users: 2500 },
];

export default function CustomerAnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Customer Analytics
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Customer behavior and demographic insights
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
            <p className="text-gray-600 text-sm font-medium mb-1">Total Customers</p>
            <p className="text-4xl font-bold text-gray-900">50,000</p>
            <p className="text-xs text-gray-500 mt-2">+2,500 this month</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Active Users</p>
            <p className="text-4xl font-bold text-gray-900">12,847</p>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <Globe className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Countries</p>
            <p className="text-4xl font-bold text-gray-900">127</p>
            <p className="text-xs text-gray-500 mt-2">Global reach</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Mobile Users</p>
            <p className="text-4xl font-bold text-gray-900">35%</p>
            <p className="text-xs text-gray-500 mt-2">17,500 users</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Device Breakdown */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Device Breakdown</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {deviceData.map((device) => (
                <div key={device.name} className="text-center">
                  <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: device.color }}></div>
                  <p className="text-sm font-semibold text-gray-900">{device.name}</p>
                  <p className="text-xs text-gray-600">{device.value}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Countries */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top Countries</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={countryData}>
                  <XAxis dataKey="country" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="users" fill="#3B82F6" name="Users" />
                  <Bar dataKey="revenue" fill="#10B981" name="Revenue ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Browser Statistics */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Chrome className="w-5 h-5 text-blue-500" />
            Browser Statistics
          </h2>
          <div className="space-y-4">
            {browserData.map((browser) => (
              <div key={browser.browser}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">{browser.browser}</span>
                    <span className="text-xs text-gray-600">{browser.users.toLocaleString()} users</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{browser.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${browser.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Segments */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Customer Segments</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <h3 className="text-lg font-bold text-gray-900 mb-2">High Value</h3>
              <p className="text-3xl font-extrabold text-blue-600 mb-2">8,500</p>
              <p className="text-sm text-gray-600">Customers with $1000+ lifetime value</p>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <p className="text-xs text-gray-600">Avg. Order Value: <span className="font-bold text-gray-900">$1,250</span></p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Regular</h3>
              <p className="text-3xl font-extrabold text-green-600 mb-2">25,300</p>
              <p className="text-sm text-gray-600">Customers with 2-5 purchases</p>
              <div className="mt-4 pt-4 border-t border-green-200">
                <p className="text-xs text-gray-600">Avg. Order Value: <span className="font-bold text-gray-900">$450</span></p>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border border-orange-100">
              <h3 className="text-lg font-bold text-gray-900 mb-2">New</h3>
              <p className="text-3xl font-extrabold text-orange-600 mb-2">16,200</p>
              <p className="text-sm text-gray-600">First-time customers</p>
              <div className="mt-4 pt-4 border-t border-orange-200">
                <p className="text-xs text-gray-600">Avg. Order Value: <span className="font-bold text-gray-900">$180</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
