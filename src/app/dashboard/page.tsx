'use client';

import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { IntentDistributionChart } from '@/components/dashboard/IntentDistributionChart';
import { TimeSeriesChart } from '@/components/dashboard/TimeSeriesChart';
import { Users, DollarSign, Activity, Target, Clock, ShoppingCart, Zap, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AnalyticsDashboard } from '@/types/analytics';

export default function DashboardPage() {
  const { user, firebaseUser, loading } = useAuth();
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<AnalyticsDashboard | null>(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (firebaseUser) {
      fetchDashboardData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  const fetchDashboardData = useCallback(async () => {
    try {
      const token = await firebaseUser?.getIdToken();
      const response = await fetch('/api/analytics/dashboard?timeRange=7d', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setDataLoading(false);
    }
  }, [firebaseUser]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-gray-600 mt-2 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Real-time behavioral insights and predictions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
              Export Report
            </button>
          </div>
        </div>

        {dataLoading ? (
          <div className="flex items-center justify-center py-32">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading analytics data...</p>
            </div>
          </div>
        ) : dashboardData ? (
          <>
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>12.5%</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Total Sessions</p>
                  <p className="text-3xl font-bold text-gray-900">{dashboardData.totalSessions.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-2">+{Math.floor(dashboardData.totalSessions * 0.125).toLocaleString()} from last period</p>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>8.3%</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Conversion Rate</p>
                  <p className="text-3xl font-bold text-gray-900">{dashboardData.conversionRate.toFixed(2)}%</p>
                  <p className="text-xs text-gray-500 mt-2">Industry avg: 2.86%</p>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-red-600 text-sm font-semibold">
                    <ArrowDownRight className="w-4 h-4" />
                    <span>2.1%</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Avg Order Value</p>
                  <p className="text-3xl font-bold text-gray-900">${dashboardData.averageOrderValue.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 mt-2">Target: ${(dashboardData.averageOrderValue * 1.15).toFixed(2)}</p>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-100 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                    <Zap className="w-4 h-4" />
                    <span>Live</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Active Users</p>
                  <p className="text-3xl font-bold text-gray-900">{dashboardData.realtimeUsers.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-2">Currently browsing</p>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <IntentDistributionChart data={dashboardData.intentDistribution} />
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Top Products
                </h3>
                <div className="space-y-4">
                  {dashboardData.topProducts.slice(0, 5).map((product, index) => (
                    <div key={product.productId} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-900 mr-2">
                            {index + 1}.
                          </span>
                          <span className="text-sm text-gray-900">{product.productName}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {product.views} views • {product.purchases} purchases
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">
                          ${product.revenue.toFixed(2)}
                        </div>
                        <div className="text-xs text-green-600">
                          {product.conversionRate.toFixed(1)}% CVR
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Time Series Chart */}
            <TimeSeriesChart data={dashboardData.timeSeriesData} />
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Data Available
            </h3>
            <p className="text-gray-600">
              Start tracking user behavior to see analytics data here.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function BarChart3(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}
