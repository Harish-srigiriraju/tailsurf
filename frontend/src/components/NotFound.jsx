import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../ui/ui/Logo';

const NotFound404 = () => {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);
  const path = segments.join('');
  const looksLikeUsername = segments.length === 1 && /^[a-z0-9._-]+$/.test(segments[0]) && segments[0].length >= 3 && segments[0].length <= 30;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center max-w-sm py-12">
        <span className="text-3xl">🐾</span>
        <h1 className="text-lg font-bold text-gray-900 mt-3">Page not found</h1>
        {looksLikeUsername ? (
          <>
            <p className="text-gray-400 text-xs mt-1 mb-5">
              <span className="font-semibold text-gray-600">tailsurf.com/{path}</span> is available!
            </p>
            <Link to={`/register?username=${encodeURIComponent(path)}`}>
              <button className="px-6 py-2.5 text-white text-xs font-bold rounded-full shadow hover:scale-105 transition-all" style={{ background: '#43623D' }}>
                Claim this name
              </button>
            </Link>
            <span className="text-gray-300 text-[10px] mx-3">or</span>
          </>
        ) : (
          <p className="text-gray-400 text-xs mt-1 mb-5">
            The page you're looking for doesn't exist.
          </p>
        )}
        <Link to="/" className="text-xs text-gray-400 hover:text-gray-600 transition underline">
          go home
        </Link>
        <div className="mt-8">
          <Logo size="sm" />
        </div>
      </div>
    </div>
  );
};

export default NotFound404;
