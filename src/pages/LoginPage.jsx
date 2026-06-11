import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl h-[500px] rounded-3xl overflow-hidden shadow-xl relative bg-gray-100">

        {/* Blue triangle — left side */}
        <div className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #2563eb 50%, transparent 50%)'
          }}
        />

        {/* Left content — on top of blue */}
        <div className="absolute top-0 left-0 p-10 z-10">
          <h1 className="text-5xl font-black text-white mb-6">Verimail</h1>
          <p className="text-xl font-bold text-white">Your Inbox protected by Intelligence</p>
        </div>

        {/* Right content — Gmail button */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 flex flex-col items-center justify-center gap-6 z-10">

          {/* Gmail M icon */}
          <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center">
            <svg viewBox="0 0 48 48" className="w-10 h-10">
              <path fill="#EA4335" d="M6 36V12l18 12z"/>
              <path fill="#FBBC05" d="M42 12v24l-18-12z"/>
              <path fill="#34A853" d="M42 36H6l18-12z"/>
              <path fill="#4285F4" d="M6 12h36L24 24z"/>
              <rect width="48" height="48" fill="none"/>
              {/* Simple M shape */}
              <path fill="#EA4335" d="M6 12l18 12 18-12H6z"/>
              <path fill="#C5221F" d="M6 12v24h6V18z"/>
              <path fill="#C5221F" d="M42 12v24h-6V18z"/>
            </svg>
          </div>

          {/* Connect button */}
          <button
            onClick={() => navigate('/warning')}
            className="px-10 py-3 bg-white border border-gray-200 rounded-full text-gray-700 font-semibold text-sm shadow-sm hover:shadow-md transition-all"
          >
            Connect with Gmail
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
