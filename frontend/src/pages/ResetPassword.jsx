import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Logo } from "../ui/ui/Logo";
import axios from "../lib/axios";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }
    if (password !== confirm) { setError("Passwords don't match"); return; }
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/auth/reset-password", { token, password });
      setDone(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password. The link may have expired.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <Logo />
        <h1 className="text-xl font-bold text-gray-900 mt-6 mb-2">Invalid reset link</h1>
        <p className="text-sm text-gray-500 mb-6">This link is missing or malformed.</p>
        <Link to="/forgot-password" className="text-sm font-semibold text-[#655CBC] hover:underline">Request a new link</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen min-h-[100dvh] bg-white flex flex-col px-5 sm:px-12 lg:px-20 py-5 lg:py-8">
      <div className="mb-4"><Logo /></div>
      <div className="flex-1 flex items-start lg:items-center justify-center">
        <div className="w-full max-w-md">
          {!done ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Set new password</h1>
              <p className="text-gray-500 text-sm mt-2 mb-6">Enter your new password below.</p>

              {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="text-sm font-semibold text-gray-700 block mb-1.5">New password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-300"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="text-sm font-semibold text-gray-700 block mb-1.5">Confirm password</label>
                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Repeat your password"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-300"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition disabled:opacity-40"
                >
                  {loading ? "Resetting..." : "Reset password"}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Password reset!</h1>
              <p className="text-gray-500 text-sm mt-2 mb-6">You can now log in with your new password.</p>
              <Link to="/register" className="text-sm font-semibold text-white bg-[#655CBC] px-8 py-3 rounded-full hover:opacity-90 transition">
                Go to login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
