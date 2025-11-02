'use client';

interface StatusBadgeProps {
  status: 'active' | 'success' | 'warning' | 'error' | 'info';
  label: string;
  pulse?: boolean;
}

const statusStyles = {
  active: 'bg-blue-100 text-blue-700 border-blue-200',
  success: 'bg-green-100 text-green-700 border-green-200',
  warning: 'bg-orange-100 text-orange-700 border-orange-200',
  error: 'bg-red-100 text-red-700 border-red-200',
  info: 'bg-gray-100 text-gray-700 border-gray-200',
};

const dotColors = {
  active: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-orange-500',
  error: 'bg-red-500',
  info: 'bg-gray-500',
};

export function StatusBadge({ status, label, pulse = false }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${statusStyles[status]}`}>
      <span className={`w-2 h-2 rounded-full ${dotColors[status]} ${pulse ? 'animate-pulse' : ''}`}></span>
      {label}
    </span>
  );
}
