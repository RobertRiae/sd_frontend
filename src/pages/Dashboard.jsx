import React, { useState, useEffect, useCallback } from 'react';
import { getUserResults } from '../api/client';
import { VerdictDot } from '../components/VerdictIcon';
import { useNavigate } from 'react-router-dom';

const filters = [
  { label: 'All', value: null, icon: '⬡' },
  { label: 'Dangerous', value: 'scam', icon: '⚠' },
  { label: 'Suspicious', value: 'suspicious', icon: '☹' },
  { label: 'Safe', value: 'safe', icon: '✓' },
];

const EmailRow = ({ result, onClick }) => {
  const formatTime = (ts) => {
    if (!ts) return '';
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  const truncate = (str, n) => str && str.length > n ? str.slice(0, n) + '…' : str || '';

  return (
    <tr
      onClick={() => onClick(result)}
      className="border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50"
    >
      <td className="px-3 py-3 w-8 hidden sm:table-cell">
        <input type="checkbox" className="rounded border-gray-300" onClick={(e) => e.stopPropagation()} />
      </td>
      <td className="px-3 py-3 w-32 sm:w-40">
        <span className="text-xs sm:text-sm font-semibold text-gray-800 block truncate max-w-[100px] sm:max-w-[140px]">
          {truncate(result.sender_email || result.sender, 18)}
        </span>
      </td>
      <td className="px-3 py-3">
        <span className="text-xs sm:text-sm text-gray-500">
          {truncate(result.explanation || result.subject, 40)}
        </span>
      </td>
      <td className="px-3 py-3 w-16 sm:w-20 text-right hidden sm:table-cell">
        <span className="text-xs text-gray-400 font-mono">{formatTime(result.timestamp)}</span>
      </td>
      <td className="px-3 py-3 w-8 text-center">
        <VerdictDot verdict={result.final_verdict} />
      </td>
    </tr>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [activeFilter, setActiveFilter] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const LIMIT = 10;

  const userEmail = localStorage.getItem('user_email');

  const fetchResults = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUserResults(userEmail, activeFilter, LIMIT, page * LIMIT);
      setResults(data.results || []);
      setTotal(data.count || 0);
    } catch (err) {
      console.error('Failed to fetch results:', err);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, page, userEmail]);

  useEffect(() => { fetchResults(); }, [fetchResults]);

  useEffect(() => {
    const interval = setInterval(() => { fetchResults(); }, 30000);
    return () => clearInterval(interval);
  }, [fetchResults]);

  const handleRowClick = (result) => {
    navigate(`/email/${result.id}`);
  };

  const filteredResults = results.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (r.sender || '').toLowerCase().includes(q) || (r.subject || '').toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-[#d1d2d2]">
      <main className="w-full max-w-screen-2xl mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <div className="bg-[#f1f8fa] rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 w-full">

          {/* Header row */}
          <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6">

            {/* Mobile sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="sm:hidden text-gray-500 hover:text-gray-700 p-1"
            >
              ☰
            </button>

            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
              <span className="text-blue-500 text-lg sm:text-xl">✉</span>
            </div>

            <h1 className="text-lg sm:text-2xl font-bold text-gray-900 flex-shrink-0">
              Monitored Gmails
            </h1>

            <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-full px-3 sm:px-4 py-2 sm:py-2.5">
              <span className="text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-gray-700 text-sm outline-none flex-1 min-w-0"
              />
            </div>

            <button
              onClick={() => navigate('/profile')}
              className="text-gray-500 hover:text-gray-700 text-xs sm:text-sm font-semibold px-2 sm:px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              👤 <span className="hidden sm:inline">Profile</span>
            </button>
          </div>

          {/* Main content */}
          <div className="flex gap-3 sm:gap-4">

            {/* Sidebar — hidden on mobile unless toggled */}
            <aside className={`${
              sidebarOpen ? 'block' : 'hidden'
            } sm:block w-36 sm:w-44 flex-shrink-0`}>
              <nav className="space-y-1">
                {filters.map((f) => (
                  <button
                    key={f.label}
                    onClick={() => {
                      setActiveFilter(f.value);
                      setPage(0);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      activeFilter === f.value
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>{f.icon}</span>{f.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Right panel */}
            <div className="flex-1 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 min-w-0">

              {/* Blue table header */}
              <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 bg-blue-700">
                <input type="checkbox" className="rounded border-white/30 hidden sm:block" />
                <button onClick={fetchResults} className="text-white/70 hover:text-white text-sm">↻</button>
                <div className="flex-1" />
                <span className="text-white/80 text-xs sm:text-sm">
                  {total === 0 ? '0' : `${page * LIMIT + 1}–${Math.min((page + 1) * LIMIT, total)}`} of {total}
                </span>
                <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="text-white/80 disabled:opacity-30 text-sm">‹</button>
                <button onClick={() => setPage(page + 1)} disabled={(page + 1) * LIMIT >= total} className="text-white/80 disabled:opacity-30 text-sm">›</button>
              </div>

              {/* Rows */}
              {loading ? (
                <div className="flex items-center justify-center h-48 text-gray-400 text-sm">Loading...</div>
              ) : filteredResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                  <span className="text-4xl mb-2">📭</span>
                  <span className="text-sm">No emails found</span>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <tbody>
                      {filteredResults.map((result) => (
                        <EmailRow
                          key={result.id}
                          result={result}
                          onClick={handleRowClick}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
