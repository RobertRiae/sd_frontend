import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getResult } from '../api/client';
import { VerdictIcon } from '../components/VerdictIcon';

const filters = [
  { label: 'All', value: null, icon: '⬡' },
  { label: 'Dangerous', value: 'scam', icon: '⚠' },
  { label: 'Suspicious', value: 'suspicious', icon: '☹' },
  { label: 'Safe', value: 'safe', icon: '✓' },
];

const EmailDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getResult(id);
        setResult(data);
      } catch (err) {
        console.error('Failed to fetch result:', err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const gmailLink = result
    ? `https://mail.google.com/mail/u/0/#search/from:${encodeURIComponent(result.sender_email || result.sender)}`
    : '#';

  const scorePercent = result ? Math.round((result.final_score || 0) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#d1d2d2]">
      <main className="w-[119rem] mx-auto px-6 py-8">

        {/* White box wrap */}
        <div className="bg-[#f1f8fa] rounded-2xl shadow-sm border border-gray-200 p-6 w-full">

          {/* Header row — icon + title + search */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
              <span className="text-blue-500 text-xl">✉</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 flex-shrink-0">Monitored Gmails</h1>
            <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2.5 ml-2">
              <span className="text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-gray-700 text-sm outline-none flex-1"
                readOnly
              />
            </div>
          </div>

          {/* Main content — sidebar + right panel */}
          <div className="flex gap-4">

            {/* Sidebar */}
            <aside className="w-44 flex-shrink-0">
              <nav className="space-y-1">
                {filters.map((f) => (
                  <button
                    key={f.label}
                    onClick={() => navigate('/')}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all text-gray-600 hover:bg-gray-100"
                  >
                    <span>{f.icon}</span>{f.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Right panel */}
            <div className="flex-1 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">

              {/* Blue header — sender + time */}
              <div className="flex items-center justify-between px-6 py-4 bg-blue-700">
                <span className="text-white font-semibold text-sm">
                  {result?.sender_email || result?.sender || 'Loading...'}
                </span>
                <span className="text-white/80 text-sm font-mono">
                  {result?.timestamp ? new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </span>
              </div>

              {loading ? (
                <div className="flex items-center justify-center h-64 text-gray-400 text-sm">Loading...</div>
              ) : !result ? (
                <div className="flex items-center justify-center h-64 text-gray-400 text-sm">Result not found</div>
              ) : (
                <div className="p-6">

                  {/* Main area — verdict icon left, info boxes right */}
                  <div className="flex gap-6 mb-6">

                    {/* Left — verdict icon */}
                    <div className="flex flex-col items-center justify-center w-48 flex-shrink-0">
                      <VerdictIcon verdict={result.final_verdict} size="lg" />
                    </div>

                    {/* Right — three info boxes */}
                    <div className="flex flex-col gap-3 flex-1">

                      {/* AI Explanation box */}
                      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">AI Explanation</p>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {result.explanation || 'No explanation available.'}
                        </p>
                      </div>

                      {/* Risk Score box */}
                      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Risk Score</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                result.final_verdict === 'scam' ? 'bg-red-500' :
                                result.final_verdict === 'suspicious' ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${scorePercent}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold font-mono text-gray-700">{scorePercent}%</span>
                        </div>
                      </div>

                      {/* Verdict box */}
                      <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Verdict</p>
                        <span className={`text-sm font-bold capitalize ${
                          result.final_verdict === 'scam' ? 'text-red-600' :
                          result.final_verdict === 'suspicious' ? 'text-orange-500' : 'text-green-600'
                        }`}>
                          {result.final_verdict}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom buttons */}
                  <div className="flex items-center gap-4">

                    {/* Check details button */}
                    <button
                      onClick={() => setShowDetails(!showDetails)}
                      className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {showDetails ? 'Hide details' : 'Check details'}
                    </button>

                    {/* Open Gmail button */}
                    <a
                      href={gmailLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Open Gmail
                    </a>
                  </div>

                  {/* Expanded details section */}
                  {showDetails && (
                    <div className="mt-4 space-y-3">

                      {/* Triggered rules */}
                      {result.triggered_rules && result.triggered_rules.length > 0 && (
                        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Triggered Rules</p>
                          <div className="flex flex-wrap gap-2">
                            {result.triggered_rules.map((rule) => (
                              <span key={rule} className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded font-mono border border-red-100">
                                {rule}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Malicious URLs */}
                      {result.malicious_urls && result.malicious_urls.length > 0 && (
                        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Malicious URLs</p>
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

                      {/* Recommended action */}
                      {result.recommended_action && (
                        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Recommended Action</p>
                          <p className="text-sm text-gray-700">{result.recommended_action}</p>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmailDetailPage;
