'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { AlertTriangle, Shield, TrendingUp, Activity, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

const anomalies = [
  { id: 1, type: 'Suspicious Activity', severity: 'high', description: 'Unusual spike in failed login attempts from IP 192.168.1.1', time: '2 minutes ago', status: 'active' },
  { id: 2, type: 'Payment Fraud', severity: 'critical', description: 'Multiple declined transactions from same user', time: '5 minutes ago', status: 'investigating' },
  { id: 3, type: 'Bot Detection', severity: 'medium', description: 'Automated behavior detected on product pages', time: '12 minutes ago', status: 'resolved' },
  { id: 4, type: 'Data Breach Attempt', severity: 'high', description: 'SQL injection attempt blocked', time: '18 minutes ago', status: 'blocked' },
  { id: 5, type: 'Rate Limiting', severity: 'low', description: 'API rate limit exceeded by user_8472', time: '25 minutes ago', status: 'resolved' },
];

const threatLevels = [
  { level: 'Critical', count: 3, color: 'red', percentage: 15 },
  { level: 'High', count: 8, color: 'orange', percentage: 40 },
  { level: 'Medium', count: 12, color: 'yellow', percentage: 60 },
  { level: 'Low', count: 5, color: 'green', percentage: 25 },
];

export default function AnomalyDetectionPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Anomaly Detection
          </h1>
          <p className="text-gray-600 mt-2 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            AI-powered anomaly detection and threat monitoring
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl border border-red-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-red-600">Active</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Active Threats</p>
            <p className="text-4xl font-bold text-gray-900">11</p>
            <p className="text-xs text-gray-500 mt-2">Requires attention</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Resolved Today</p>
            <p className="text-4xl font-bold text-gray-900">47</p>
            <p className="text-xs text-gray-500 mt-2">Automatically handled</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Detection Rate</p>
            <p className="text-4xl font-bold text-gray-900">99.8%</p>
            <p className="text-xs text-gray-500 mt-2">AI accuracy</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-gray-600 text-sm font-medium mb-1">Avg Response Time</p>
            <p className="text-4xl font-bold text-gray-900">1.2s</p>
            <p className="text-xs text-gray-500 mt-2">Real-time detection</p>
          </div>
        </div>

        {/* Threat Levels */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Threat Level Distribution</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {threatLevels.map((threat) => (
              <div key={threat.level} className="text-center">
                <div className={`w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center bg-${threat.color}-100`}>
                  <span className={`text-2xl font-bold text-${threat.color}-600`}>{threat.count}</span>
                </div>
                <p className="text-sm font-semibold text-gray-900 mb-1">{threat.level}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`bg-${threat.color}-500 h-2 rounded-full`}
                    style={{ width: `${threat.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600">{threat.percentage}% of total</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Anomalies */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Anomalies</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live Monitoring</span>
            </div>
          </div>

          <div className="space-y-4">
            {anomalies.map((anomaly) => (
              <div 
                key={anomaly.id} 
                className="flex items-start justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className={`
                    p-3 rounded-lg
                    ${anomaly.severity === 'critical' ? 'bg-red-100' : 
                      anomaly.severity === 'high' ? 'bg-orange-100' : 
                      anomaly.severity === 'medium' ? 'bg-yellow-100' : 
                      'bg-green-100'}
                  `}>
                    <AlertTriangle className={`w-5 h-5 ${
                      anomaly.severity === 'critical' ? 'text-red-600' : 
                      anomaly.severity === 'high' ? 'text-orange-600' : 
                      anomaly.severity === 'medium' ? 'text-yellow-600' : 
                      'text-green-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-gray-900">{anomaly.type}</h3>
                      <span className={`
                        px-2 py-1 rounded-full text-xs font-semibold
                        ${anomaly.severity === 'critical' ? 'bg-red-100 text-red-700' : 
                          anomaly.severity === 'high' ? 'bg-orange-100 text-orange-700' : 
                          anomaly.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-green-100 text-green-700'}
                      `}>
                        {anomaly.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{anomaly.description}</p>
                    <p className="text-xs text-gray-500">{anomaly.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {anomaly.status === 'active' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                      <AlertCircle className="w-3 h-3" />
                      Active
                    </span>
                  )}
                  {anomaly.status === 'investigating' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                      <Activity className="w-3 h-3" />
                      Investigating
                    </span>
                  )}
                  {anomaly.status === 'resolved' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      Resolved
                    </span>
                  )}
                  {anomaly.status === 'blocked' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                      <XCircle className="w-3 h-3" />
                      Blocked
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-Detection Status */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">AI Auto-Detection Active</h3>
              <p className="text-blue-100">Monitoring 50,000+ events per minute for anomalies</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">24/7</p>
                <p className="text-sm text-blue-100">Protection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
