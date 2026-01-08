import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  max: number;
  colorClass?: string;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, max, colorClass = 'bg-blue-500', label }) => {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs mb-1 font-bold tracking-wider text-slate-400 uppercase">
          <span>{label}</span>
          <span>{current} / {max}</span>
        </div>
      )}
      <div className="h-4 bg-slate-700 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className={`h-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 15 }}
        />
      </div>
    </div>
  );
};
