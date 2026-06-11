import React from 'react';

const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000';

const WarningPage = () => {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl h-[500px] rounded-3xl overflow-hidden shadow-xl relative bg-gray-100">

        {/* Blue triangle */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #2563eb 50%, transparent 50%)' }}
        />

        {/* Left content */}
        <div className="absolute top-0 left-0 p-10 z-10">
          <h1 className="text-5xl font-black text-white mb-6">Verimail</h1>
          <p className="text-xl font-bold text-white">Your Inbox protected by Intelligence</p>
        </div>

        {/* Right content */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 flex flex-col items-center justify-center gap-6 z-10 px-8">

          {/* Warning box */}
          <div className="bg-white border border-gray-300 rounded-2xl p-6 text-center shadow-sm">
            <p className="text-sm text-gray-700 leading-relaxed">
              ⚠️ Before you connect — Verimail will read your incoming emails including sender details and message content to analyze them for scams and phishing. This data passes through our detection pipeline. Do not connect if you are uncomfortable with this. You can disconnect at any time from your account settings.
            </p>
          </div>

          {/* Connect button — goes directly to Google OAuth */}
          <a
            href={`${BACKEND_URL}/auth/google`}
            className="px-10 py-3 bg-white border border-gray-200 rounded-full text-gray-700 font-semibold text-sm shadow-sm hover:shadow-md transition-all"
          >
            Connect
          </a>
        </div>
      </div>
    </div>
  );
};

export default WarningPage;
