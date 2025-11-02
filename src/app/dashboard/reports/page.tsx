'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { FileText, Download, Calendar, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';

const reports = [
  { id: 1, name: 'Monthly Revenue Report', type: 'Financial', date: '2024-05-01', status: 'Ready', size: '2.4 MB' },
  { id: 2, name: 'Customer Behavior Analysis', type: 'Analytics', date: '2024-05-15', status: 'Ready', size: '1.8 MB' },
  { id: 3, name: 'Purchase Intent Predictions', type: 'AI/ML', date: '2024-05-20', status: 'Processing', size: '3.2 MB' },
  { id: 4, name: 'Cohort Retention Report', type: 'Analytics', date: '2024-05-25', status: 'Ready', size: '1.5 MB' },
  { id: 5, name: 'Anomaly Detection Summary', type: 'Security', date: '2024-05-28', status: 'Ready', size: '890 KB' },
];

const templates = [
  { name: 'Executive Summary', description: 'High-level overview for stakeholders', icon: TrendingUp },
  { name: 'Detailed Analytics', description: 'Comprehensive data analysis', icon: FileText },
  { name: 'Custom Report', description: 'Build your own report', icon: Calendar },
];

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Reports & Insights
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Detailed analytics reports and custom insights
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templates.map((template) => {
            const Icon = template.icon;
            return (
              <button
                key={template.name}
                className="p-6 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 text-left group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{template.name}</h3>
                </div>
                <p className="text-sm text-gray-600">{template.description}</p>
              </button>
            );
          })}
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Reports</h2>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold">
              Generate New Report
            </button>
          </div>

          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{report.name}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-gray-600 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {report.date}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                        {report.type}
                      </span>
                      <span className="text-xs text-gray-600">{report.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {report.status === 'Ready' ? (
                    <>
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        Ready
                      </span>
                      <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                      <Clock className="w-3 h-3 animate-spin" />
                      Processing
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scheduled Reports */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Scheduled Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Weekly Analytics</h3>
                <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">Active</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Every Monday at 9:00 AM</p>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
                  Edit Schedule
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-semibold">
                  Pause
                </button>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Monthly Summary</h3>
                <span className="px-3 py-1 bg-green-600 text-white rounded-full text-xs font-semibold">Active</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">1st of every month at 8:00 AM</p>
              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
                  Edit Schedule
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-semibold">
                  Pause
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Advanced Report Builder</h3>
              <p className="text-blue-100">Create custom reports with drag-and-drop interface</p>
            </div>
            <button className="px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-colors font-bold">
              Launch Builder
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
