import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../ui/ui/Logo';

const NotFound404 = () => {
  const location = useLocation();
  const path = location.pathname.replace(/\//g, '');

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="text-6xl mb-6">🐾</div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          The page you're looking for doesn't exist.
        </h1>

        <p className="text-gray-400 text-sm mb-8">
          Want <span className="font-semibold text-gray-600">petreach.io/{path || 'yourname'}</span> to be yours?
        </p>

        {/* CTA — claim this username */}
        <Link to={`/register?username=${encodeURIComponent(path)}`}>
          <button className="px-8 py-3.5 text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200" style={{ background: '#43623D' }}>
            Create your Petreach now
          </button>
        </Link>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-gray-300 text-xs">or</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <Link to="/" className="text-sm text-gray-400 hover:text-gray-600 transition">
          Go to homepage
        </Link>
      </div>

      {/* Bottom branding */}
      <div className="absolute bottom-8">
        <Logo size="sm" />
      </div>
    </div>
  );
};

export default NotFound404;
