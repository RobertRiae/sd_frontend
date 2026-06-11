import React from 'react';

const ScamIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    <path d="M12 3L2 21h20L12 3z" fill="#E53E3E" stroke="#E53E3E" strokeWidth="1" />
    <path d="M12 9v5" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1" fill="white" />
  </svg>
);

const SuspiciousIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    <path d="M12 2L3 7v6c0 5 3.9 9.7 9 11 5.1-1.3 9-6 9-11V7L12 2z" fill="#DD6B20" stroke="#DD6B20" strokeWidth="1" />
    <path d="M12 8v4" stroke="white" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="15" r="1" fill="white" />
  </svg>
);

const SafeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
    <path d="M12 2L3 7v6c0 5 3.9 9.7 9 11 5.1-1.3 9-6 9-11V7L12 2z" fill="#38A169" stroke="#38A169" strokeWidth="1" />
    <path d="M8 12l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const VerdictDot = ({ verdict }) => {
  const colors = { scam: 'bg-red-500', suspicious: 'bg-orange-500', safe: 'bg-green-500' };
  return <span className={`inline-block w-3 h-3 rounded-full ${colors[verdict] || 'bg-gray-400'}`} />;
};

export const VerdictIcon = ({ verdict, size = 'md' }) => {
  const sizes = { sm: 'w-8 h-8', md: 'w-16 h-16', lg: 'w-24 h-24' };
  const icons = { scam: <ScamIcon />, suspicious: <SuspiciousIcon />, safe: <SafeIcon /> };
  return <div className={`${sizes[size]} flex-shrink-0`}>{icons[verdict] || icons.safe}</div>;
};

export const VerdictBadge = ({ verdict }) => {
  const styles = {
    scam: 'bg-red-100 text-red-700 border border-red-200',
    suspicious: 'bg-orange-100 text-orange-700 border border-orange-200',
    safe: 'bg-green-100 text-green-700 border border-green-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide ${styles[verdict] || 'bg-gray-100 text-gray-600'}`}>
      {verdict}
    </span>
  );
};
