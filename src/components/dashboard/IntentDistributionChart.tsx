'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { IntentDistribution } from '@/types/analytics';

interface IntentDistributionChartProps {
  data: IntentDistribution;
}

const COLORS = {
  high: '#10b981',
  medium: '#f59e0b',
  low: '#ef4444',
};

export function IntentDistributionChart({ data }: IntentDistributionChartProps) {
  const chartData = [
    { name: 'High Intent (70-100)', value: data.high, color: COLORS.high },
    { name: 'Medium Intent (40-69)', value: data.medium, color: COLORS.medium },
    { name: 'Low Intent (0-39)', value: data.low, color: COLORS.low },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Purchase Intent Distribution
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{data.high}</div>
          <div className="text-sm text-gray-600">High Intent</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-600">{data.medium}</div>
          <div className="text-sm text-gray-600">Medium Intent</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-red-600">{data.low}</div>
          <div className="text-sm text-gray-600">Low Intent</div>
        </div>
      </div>
    </div>
  );
}
