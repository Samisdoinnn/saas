'use client';

import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  gradient: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo';
}

const gradientClasses = {
  blue: 'from-blue-50 to-indigo-50 border-blue-100',
  green: 'from-green-50 to-emerald-50 border-green-100',
  purple: 'from-purple-50 to-pink-50 border-purple-100',
  orange: 'from-orange-50 to-red-50 border-orange-100',
  red: 'from-red-50 to-orange-50 border-red-100',
  indigo: 'from-indigo-50 to-blue-50 border-indigo-100',
};

const iconGradients = {
  blue: 'from-blue-500 to-indigo-600',
  green: 'from-green-500 to-emerald-600',
  purple: 'from-purple-500 to-pink-600',
  orange: 'from-orange-500 to-red-600',
  red: 'from-red-500 to-orange-600',
  indigo: 'from-indigo-500 to-blue-600',
};

export function MetricCard({ title, value, subtitle, icon: Icon, trend, gradient }: MetricCardProps) {
  return (
    <div className={`group bg-gradient-to-br ${gradientClasses[gradient]} p-6 rounded-2xl border card-hover animate-fade-in`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-gradient-to-br ${iconGradients[gradient]} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
            trend.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {trend.isPositive ? '↑' : '↓'} {trend.value}
          </div>
        )}
      </div>
      <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
      <p className="text-4xl font-bold text-gray-900 mb-2">{value}</p>
      {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
    </div>
  );
}
