
import React from 'react';

interface HealthGaugeProps {
  label: string;
  value: number;
}

const HealthGauge: React.FC<HealthGaugeProps> = ({ label, value }) => {
  // Logic: 
  // Green: < 40% (Healthy expenses)
  // Amber: 40-80% (Moderate)
  // Red: > 80% (Warning)
  const getStatusColor = () => {
    if (value <= 40) return 'bg-emerald-500';
    if (value <= 80) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const getStatusText = () => {
    if (value <= 40) return 'ممتاز';
    if (value <= 80) return 'تحت المراقبة';
    return 'خطر مالي';
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold dark:text-gray-300">
        <span>{label}</span>
        <span className={value > 80 ? 'text-red-500' : 'text-gray-500'}>{Math.round(value)}%</span>
      </div>
      <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden flex border dark:border-gray-700">
        <div 
          className={`h-full transition-all duration-1000 ${getStatusColor()}`} 
          style={{ width: `${Math.min(100, value)}%` }} 
        />
      </div>
      <div className="flex justify-between items-center px-1">
        <span className="text-[10px] text-gray-400">الحالة: {getStatusText()}</span>
        <div className={`w-2 h-2 rounded-full ${getStatusColor()} animate-pulse`} />
      </div>
    </div>
  );
};

export default HealthGauge;
