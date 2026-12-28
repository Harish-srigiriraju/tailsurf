import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NotFound404 = () => {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);
  const path = segments.length === 1 ? segments[0] : '';
  const looksLikeUsername = segments.length === 1 && /^[a-z0-9._-]+$/.test(segments[0]) && segments[0].length >= 3 && segments[0].length <= 30;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center max-w-md py-12">
        <p className="text-6xl mb-4">🐾</p>
        <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
        {looksLikeUsername ? (
          <p className="text-gray-500 text-sm mt-2 mb-8">
            <span className="font-semibold text-gray-700">tailsurf.com/{path}</span> is available — make it yours.
          </p>
        ) : (
          <p className="text-gray-500 text-sm mt-2 mb-8">
            The page you're looking for doesn't exist.
          </p>
        )}
        <div className="flex items-center justify-center gap-3">
          {looksLikeUsername && (
            <Link to={`/register?username=${encodeURIComponent(path)}`}>
              <button className="px-6 py-3 text-sm font-semibold rounded-full shadow-sm hover:scale-[1.02] transition-all" style={{ background: '#C8F169', color: '#2a3e26' }}>
                Claim this page
              </button>
            </Link>
          )}
          <Link to="/">
            <button className={`px-6 py-3 text-sm font-semibold rounded-full transition-all ${looksLikeUsername ? 'text-gray-700 border border-gray-200 hover:bg-gray-50' : 'shadow-sm hover:scale-[1.02]'}`} style={looksLikeUsername ? {} : { background: '#C8F169', color: '#2a3e26' }}>
              Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound404;
