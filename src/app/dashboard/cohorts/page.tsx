'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { GitBranch, TrendingUp, Users, Calendar } from 'lucide-react';

const cohortData = [
  { cohort: 'Jan 2024', week0: 100, week1: 85, week2: 72, week3: 65, week4: 58 },
  { cohort: 'Feb 2024', week0: 100, week1: 88, week2: 75, week3: 68, week4: 62 },
  { cohort: 'Mar 2024', week0: 100, week1: 90, week2: 78, week3: 72, week4: 65 },
  { cohort: 'Apr 2024', week0: 100, week1: 92, week2: 82, week3: 75, week4: 70 },
  { cohort: 'May 2024', week0: 100, week1: 94, week2: 85, week3: 78, week4: 73 },
];

const lifecycleStages = [
  { stage: 'New Users', count: 12500, percentage: 25, color: 'blue' },
  { stage: 'Active', count: 25000, percentage: 50, color: 'green' },
  { stage: 'At Risk', count: 7500, percentage: 15, color: 'yellow' },
  { stage: 'Churned', count: 5000, percentage: 10, color: 'red' },
];

export default function CohortAnalysisPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Cohort Analysis
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <GitBranch className="w-4 h-4" />
            User retention and lifecycle analysis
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
            <p className="text-gray-600 text-sm font-medium mb-1">Total Cohorts</p>
            <p className="text-4xl font-bold text-gray-900">24</p>
            <p className="text-xs text-gray-500 mt-2">Last 24 months</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Avg Retention</p>
            <p className="text-4xl font-bold text-gray-900">73%</p>
            <p className="text-xs text-gray-500 mt-2">After 4 weeks</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Best Cohort</p>
            <p className="text-4xl font-bold text-gray-900">May</p>
            <p className="text-xs text-gray-500 mt-2">94% week 1 retention</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                <GitBranch className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Churn Rate</p>
            <p className="text-4xl font-bold text-gray-900">10%</p>
            <p className="text-xs text-gray-500 mt-2">Monthly average</p>
          </div>
        </div>

        {/* Cohort Retention Table */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Cohort Retention Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Cohort</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Week 0</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Week 1</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Week 2</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Week 3</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Week 4</th>
                </tr>
              </thead>
              <tbody>
                {cohortData.map((cohort, index) => (
                  <tr key={cohort.cohort} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-gray-900">{cohort.cohort}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        {cohort.week0}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        cohort.week1 >= 90 ? 'bg-green-100 text-green-700' :
                        cohort.week1 >= 80 ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cohort.week1}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        cohort.week2 >= 80 ? 'bg-green-100 text-green-700' :
                        cohort.week2 >= 70 ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cohort.week2}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        cohort.week3 >= 75 ? 'bg-green-100 text-green-700' :
                        cohort.week3 >= 65 ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cohort.week3}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        cohort.week4 >= 70 ? 'bg-green-100 text-green-700' :
                        cohort.week4 >= 60 ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {cohort.week4}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lifecycle Stage Distribution */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Lifecycle Stage Distribution</h2>
          <div className="space-y-6">
            {lifecycleStages.map((stage) => (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-gray-900">{stage.stage}</span>
                    <span className="text-xs text-gray-600">{stage.count.toLocaleString()} users</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{stage.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className={`h-4 rounded-full transition-all duration-500 ${
                      stage.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-indigo-600' :
                      stage.color === 'green' ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                      stage.color === 'yellow' ? 'bg-gradient-to-r from-yellow-500 to-orange-600' :
                      'bg-gradient-to-r from-red-500 to-pink-600'
                    }`}
                    style={{ width: `${stage.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <h3 className="text-lg font-bold text-gray-900 mb-3">📈 Key Insight</h3>
            <p className="text-gray-700 mb-4">
              May 2024 cohort shows the highest retention rate at 94% after week 1, indicating successful onboarding improvements.
            </p>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
              View Details
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Recommendation</h3>
            <p className="text-gray-700 mb-4">
              Focus on at-risk users (15%) with targeted re-engagement campaigns to reduce churn rate below 10%.
            </p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
              Create Campaign
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
