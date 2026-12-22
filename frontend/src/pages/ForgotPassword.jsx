import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../ui/ui/Logo";
import axios from "../lib/axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    try {
      await axios.post("/auth/forgot-password", { email });
      setSent(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-white flex flex-col px-5 sm:px-12 lg:px-20 py-5 lg:py-8">
      <div className="mb-4"><Logo /></div>
      <div className="flex-1 flex items-start lg:items-center justify-center">
        <div className="w-full max-w-md">
          {!sent ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Reset your password</h1>
              <p className="text-gray-500 text-sm mt-2 mb-6">Enter your email and we'll send you a reset link.</p>

              {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

              <form onSubmit={handleSubmit}>
                <label className="text-sm font-semibold text-gray-700 block mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 transition placeholder:text-gray-300"
                  required
                />
                <button
                  type="submit"
                  disabled={loading || !email.trim()}
                  className="mt-5 w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#3B5AE6] hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send reset link"}
                </button>
              </form>

              <Link to="/register" className="block text-center mt-5 text-sm text-[#655CBC] hover:underline">
                Back to login
              </Link>
            </>
          ) : (
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✉️</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Check your email</h1>
              <p className="text-gray-500 text-sm mt-2 mb-6 max-w-sm mx-auto">
                If an account exists for <strong>{email}</strong>, we've sent a password reset link. Check your inbox and spam folder.
              </p>
              <Link to="/register" className="text-sm font-semibold text-[#3B5AE6] hover:underline">
                Back to login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
