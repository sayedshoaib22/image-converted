
import React from 'react';

interface StorageMeterProps {
  used: number;
  total: number;
  plan: 'free' | 'premium';
  onUpgrade: () => void;
}

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const StorageMeter: React.FC<StorageMeterProps> = ({ used, total, plan, onUpgrade }) => {
  const percentage = total > 0 ? (used / total) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-slate-700">Storage Usage</h3>
        {plan === 'free' && (
          <button
            onClick={onUpgrade}
            className="px-4 py-2 text-sm font-medium text-white bg-amber-500 rounded-md hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-colors"
          >
            Upgrade to Premium
          </button>
        )}
      </div>
      <div className="w-full bg-slate-200 rounded-full h-4 mb-2 overflow-hidden">
        <div
          className="bg-indigo-600 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-sm text-slate-500">
        <span>{formatBytes(used)} used</span>
        <span>{formatBytes(total)} total ({plan} plan)</span>
      </div>
    </div>
  );
};
