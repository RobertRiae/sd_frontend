import React from 'react';

const StatCard = ({ label, value, color }) => (
  <div className="flex flex-col items-center px-6 py-3">
    <span className={`text-2xl font-bold ${color}`}>{value ?? '—'}</span>
    <span className="text-xs text-gray-500 mt-0.5 uppercase tracking-widest">{label}</span>
  </div>
);

const StatsBar = ({ stats }) => {
  if (!stats) return null;
  return (
    <div className="flex items-center divide-x divide-gray-200 bg-white rounded-xl shadow-sm border border-gray-100 px-2 py-1 mb-6">
      <StatCard label="Total Analyzed" value={stats.total_analyzed} color="text-blue-600" />
      <StatCard label="Scams Caught" value={stats.scam_count} color="text-red-500" />
      <StatCard label="Suspicious" value={stats.suspicious_count} color="text-orange-500" />
      <StatCard label="Safe" value={stats.safe_count} color="text-green-500" />
      <StatCard
        label="Avg Risk Score"
        value={stats.avg_risk_score ? `${(stats.avg_risk_score * 100).toFixed(0)}%` : '0%'}
        color="text-gray-700"
      />
    </div>
  );
};

export default StatsBar;
