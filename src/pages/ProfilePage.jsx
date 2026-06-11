import React from 'react';
import { useNavigate } from 'react-router-dom';

const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000';

const ProfilePage = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem('user_email');
  const name = localStorage.getItem('user_name') || email;

  const handleDisconnect = async () => {
    try {
      await fetch(`${BACKEND_URL}/auth/logout?email=${email}`, { method: 'POST' });
    } catch (err) {
      console.error('Logout failed:', err);
    }
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_name');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl h-[500px] rounded-3xl overflow-hidden shadow-xl relative bg-gray-100">

        {/* Blue triangle */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #2563eb 50%, transparent 50%)' }}
        />

        {/* Left content */}
        <div className="absolute top-0 left-0 p-10 z-10">
          <h1 className="text-5xl font-black text-white mb-4">Verimail</h1>
          <p className="text-lg font-bold text-white">Profile</p>
        </div>

        {/* Profile section — sits across the diagonal */}
        <div className="absolute left-10 bottom-16 z-10 flex items-center gap-6">
          {/* Avatar circle */}
          <div className="w-28 h-28 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
            <span className="text-4xl text-gray-500">👤</span>
          </div>

          {/* Name box */}
          <div className="bg-white border border-gray-200 rounded-2xl px-8 py-3 shadow-sm">
            <span className="text-gray-800 font-semibold text-sm">{name || 'Unknown'}</span>
          </div>
        </div>

        {/* Disconnect button — bottom right */}
        <div className="absolute bottom-10 right-10 z-10">
          <button
            onClick={handleDisconnect}
            className="px-8 py-3 bg-white border border-gray-300 rounded-2xl text-gray-700 font-semibold text-sm shadow-sm hover:shadow-md transition-all"
          >
            disconnect
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
