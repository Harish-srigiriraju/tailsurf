import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Logo } from "../ui/ui/Logo";
import { resetHomeState } from "../store/slice/homeSliceNew";

export default function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const is_Logged_in = sessionStorage.getItem("jwt_token");
  const location = useLocation();
  const path = location.pathname;

  const isBookingPage = path.startsWith("/booking");
  const isProfilePage = path.startsWith("/profile/") && !path.startsWith("/profile/create") && !path.startsWith("/profile/edit");
  const userId = sessionStorage.getItem("userId");
  const userName = sessionStorage.getItem("userName");
  const profileId = path.match(/-(\d+)$/)?.[1];
  const isSitter = !!(is_Logged_in && userName);
  const isOwner = (isBookingPage || isProfilePage) ? (userId && userId === profileId) : true;

  const knownPrefixes = ['/', '/register', '/dashboard', '/admin', '/profile/create', '/profile/edit', '/profile-success', '/platform-admin', '/terms', '/privacy', '/forgot-password', '/reset-password', '/booking', '/contact'];
  const isUsernameRoute = !is_Logged_in && !knownPrefixes.some(p => p === path || (p !== '/' && path.startsWith(p)));
  const isViewingProfile = !is_Logged_in && (isProfilePage || isUsernameRoute);

  const hideCompletely =
    path === '/' ||
    path.startsWith('/register') ||
    path.startsWith('/dashboard') ||
    path.startsWith('/admin') ||
    path === '/profile/create' ||
    path === '/profile/edit' ||
    path === '/profile-success' ||
    path.startsWith('/platform-admin') ||
    path === '/terms' ||
    path === '/privacy' ||
    path === '/forgot-password' ||
    path === '/reset-password' ||
    isViewingProfile;

  if (hideCompletely) return null;

  const handleLogout = () => {
    dispatch(resetHomeState());
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <nav className="h-14">
      <div className="w-full bg-white border-b border-gray-100 fixed top-0 left-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          <Logo size="md" />

          <div className="flex items-center gap-2">
            {is_Logged_in && isSitter && isOwner ? (
              <>
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-block text-[13px] font-semibold px-4 py-2 rounded-full border border-gray-200 text-gray-700 hover:border-[#43623D] hover:text-[#43623D] transition-all"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-[13px] font-medium px-4 py-2 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  Log out
                </button>
              </>
            ) : isBookingPage ? (
              <button
                onClick={() => navigate(-1)}
                className="text-[13px] font-medium px-4 py-2 text-gray-500 hover:text-gray-800 transition"
              >
                ← Back to profile
              </button>
            ) : !is_Logged_in ? (
              <>
                <Link to="/register" className="text-[13px] font-medium px-4 py-2 text-gray-600 hover:text-gray-900 transition">
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="text-[13px] font-semibold text-white px-5 py-2 rounded-full hover:opacity-90 transition-all"
                  style={{ background: '#43623D' }}
                >
                  Sign up
                </Link>
              </>
            ) : is_Logged_in && isSitter ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-[13px] font-semibold px-4 py-2 rounded-full border border-gray-200 text-gray-700 hover:border-[#43623D] hover:text-[#43623D] transition-all"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-[13px] font-medium px-4 py-2 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
                >
                  Log out
                </button>
              </>
            ) : is_Logged_in ? (
              <button
                onClick={handleLogout}
                className="text-[13px] font-medium px-4 py-2 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all"
              >
                Log out
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}
