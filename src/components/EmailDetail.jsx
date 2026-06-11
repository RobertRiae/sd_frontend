import React from 'react';
import { VerdictIcon, VerdictBadge } from './VerdictIcon';

const EmailDetail = ({ result, onClose }) => {
  if (!result) return null;

  const gmailLink = `https://mail.google.com/mail/u/0/#search/from:${encodeURIComponent(result.sender_email || result.sender)}`;
  const scorePercent = Math.round((result.final_score || 0) * 100);
  const scoreColor = result.final_verdict === 'scam' ? 'bg-red-500' : result.final_verdict === 'suspicious' ? 'bg-orange-500' : 'bg-green-500';

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-start gap-4 p-6 border-b border-gray-100">
          <VerdictIcon verdict={result.final_verdict} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <VerdictBadge verdict={result.final_verdict} />
              <span className="text-xs text-gray-400 font-mono">{result.timestamp}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900 truncate">{result.subject || '(No Subject)'}</h2>
            <p className="text-sm text-gray-500 truncate">{result.sender}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">

          {/* Risk Score */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">Risk Score</span>
              <span className="text-sm font-bold font-mono text-gray-800">{scorePercent}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-500 ${scoreColor}`} style={{ width: `${scorePercent}%` }} />
            </div>
          </div>

          {/* AI Explanation */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">AI Explanation</p>
            <p className="text-sm text-gray-700 leading-relaxed">{result.explanation || 'No explanation available.'}</p>
          </div>

          {/* Triggered Rules */}
          {result.triggered_rules && result.triggered_rules.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Triggered Rules</p>
              <div className="flex flex-wrap gap-2">
                {result.triggered_rules.map((rule) => (
                  <span key={rule} className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded font-mono border border-red-100">{rule}</span>
                ))}
              </div>
            </div>
          )}

          {/* Malicious URLs */}
          {result.malicious_urls && result.malicious_urls.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Malicious URLs Detected</p>
              <div className="space-y-1">
                {result.malicious_urls.map((url) => (
                  <div key={url} className="flex items-center gap-2 px-3 py-2 bg-red-50 rounded-lg border border-red-100">
                    <span className="text-red-500 text-xs">⚠</span>
                    <span className="text-xs text-red-700 font-mono break-all">{url}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Action */}
          {result.recommended_action && (
            <div className="py-3 border-t border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Recommended Action</p>
              <p className="text-sm text-gray-800">{result.recommended_action}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 p-6 pt-0">
          <a href={gmailLink} target="_blank" rel="noopener noreferrer"
            className="flex-1 text-center py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
            Open in Gmail
          </a>
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailDetail;
