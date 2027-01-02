import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../lib/axios";
import { Logo } from "../ui/ui/Logo";

const STARS = [1, 2, 3, 4, 5];

const ReviewPage = () => {
  const { username } = useParams();
  const [sitter, setSitter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSitter = async () => {
      try {
        const res = await axios.get(`/review/${username}`);
        setSitter(res.data);
      } catch {
        setError("This page doesn't exist");
      }
      setLoading(false);
    };
    fetchSitter();
  }, [username]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      await axios.post(`/review/${username}`, { name: name.trim(), review: review.trim() }, {
        headers: { "X-Captcha-Token": "test-token" }
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data || "Something went wrong");
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-[3px] border-[#43623D] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error && !sitter) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <p className="text-[48px] mb-4">🐾</p>
        <p className="text-[18px] font-semibold text-gray-900 mb-2">Page not found</p>
        <p className="text-[14px] text-gray-500">This review page doesn't exist.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
        <p className="text-[48px] mb-4">🎉</p>
        <h1 className="text-[24px] font-bold text-gray-900 mb-2">Thank you!</h1>
        <p className="text-[16px] text-gray-500 max-w-sm">
          Your review for {sitter?.firstName} has been submitted. It will appear on their profile shortly.
        </p>

        {sitter?.googleReviewUrl && (sitter?.reviewPreference === "google" || sitter?.reviewPreference === "both") && (
          <div className="mt-6 bg-blue-50 rounded-2xl p-5 max-w-sm">
            <p className="text-[13px] text-gray-700 mb-3">
              Would you also leave a Google review? It helps {sitter.firstName} get found by more pet owners.
            </p>
            <a href={sitter.googleReviewUrl} target="_blank" rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-blue-600 hover:bg-blue-700 transition">
              Leave a Google review
            </a>
          </div>
        )}

        <a href={`/${username}`} className="mt-6 text-[13px] text-gray-400 hover:text-gray-700 transition">
          View {sitter?.firstName}'s profile →
        </a>
      </div>
    );
  }

  const sitterName = sitter?.firstName + (sitter?.lastName ? " " + sitter.lastName : "");

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif" }}>
      <div className="max-w-lg mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <Logo />
        </div>

        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#43623D]/10 flex items-center justify-center mx-auto mb-4 text-[28px] font-bold text-[#43623D]">
            {(sitter?.firstName || "?").charAt(0).toUpperCase()}
          </div>
          <h1 className="text-[22px] font-bold text-gray-900">
            Leave a review for {sitterName}
          </h1>
          <p className="text-[14px] text-gray-500 mt-2">
            Your feedback helps {sitter?.firstName} grow their business and helps other pet owners find great care.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
          {/* Star rating */}
          <div className="mb-5 text-center">
            <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Rating</p>
            <div className="flex justify-center gap-1">
              {STARS.map(star => (
                <button key={star} type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill={(hoverRating || rating) >= star ? "#F59E0B" : "none"} stroke={(hoverRating || rating) >= star ? "#F59E0B" : "#D1D5DB"} strokeWidth="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Your name <span className="text-red-400">*</span></label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Sarah Williams"
              className="w-full px-4 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition" />
          </div>

          {/* Review */}
          <div className="mb-5">
            <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Your review <span className="text-red-400">*</span></label>
            <textarea value={review} onChange={e => setReview(e.target.value.slice(0, 1000))}
              placeholder={`How was your experience with ${sitter?.firstName}? What would you tell other pet owners?`}
              rows={5}
              className="w-full px-4 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition resize-none" />
            <p className="text-[11px] text-gray-400 mt-1 text-right">{review.length}/1000</p>
          </div>

          {error && <p className="text-[13px] text-red-500 mb-4">{error}</p>}

          <button type="submit" disabled={submitting || !name.trim() || !review.trim()}
            className="w-full py-3 rounded-xl text-[14px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] disabled:bg-gray-300 transition">
            {submitting ? "Submitting..." : "Submit review"}
          </button>

          <p className="text-[11px] text-gray-400 mt-4 text-center">
            Reviews are not verified by Tailsurf. By submitting, you confirm this review is based on your genuine experience.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ReviewPage;
