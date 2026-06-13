import React, { useState } from "react";
import { FiCheck, FiCopy, FiExternalLink, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Logo } from "../../ui/ui/Logo";

const ProfileSuccess = () => {
  const [copied, setCopied] = useState(false);

  const userName = sessionStorage.getItem("userName");
  const userID = sessionStorage.getItem("userId");
  const isFoundingSitter = sessionStorage.getItem("couponCode") === "PETSITTER10" ||
                           sessionStorage.getItem("plan") === "pro_beta_founding";

  const storeUrl = `${userName}-${userID}`;
  const profileLink = `${window.location.origin}/profile/${storeUrl}`;

  const handleCopy = () => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(profileLink).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = profileLink;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try { document.execCommand("copy"); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch (e) {}
      document.body.removeChild(textArea);
    }
  };

  const handleBtn = () => {
    sessionStorage.setItem("isNewUser", false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="mb-10"><Logo /></div>

      <div className="max-w-lg w-full text-center">
        {/* Founding Sitter Badge */}
        {isFoundingSitter && (
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: '#43623D', color: '#C8F169' }}>
            <span>&#11088;</span> Founding Sitter
          </div>
        )}

        {/* Success icon */}
        <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5" style={{ background: isFoundingSitter ? 'rgba(67,98,61,0.1)' : '#f0fdf4' }}>
          <FiCheck className="text-3xl" style={{ color: '#43623D' }} strokeWidth={3} />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {isFoundingSitter ? "Welcome, Founding Sitter!" : "Your profile is live!"}
        </h1>
        <p className="text-[14px] text-gray-400 mb-8">
          {isFoundingSitter
            ? "You're one of our first 10 sitters. Your Pro plan is active for 6 months — thank you for believing in us early."
            : "Your pet sitter profile has been created and is now visible to clients."
          }
        </p>

        {/* Founding sitter perks */}
        {isFoundingSitter && (
          <div className="rounded-xl border-2 p-5 mb-6 text-left" style={{ borderColor: '#43623D', background: 'rgba(67,98,61,0.04)' }}>
            <h3 className="text-[13px] font-bold mb-3" style={{ color: '#43623D' }}>Your founding sitter perks</h3>
            <div className="space-y-2">
              {[
                { icon: "&#9889;", text: "6 months Pro — free" },
                { icon: "&#11088;", text: "Founding Sitter badge on your profile" },
                { icon: "&#128640;", text: "Featured on our launch page" },
                { icon: "&#128172;", text: "Direct line to the founders for feedback" },
              ].map((perk, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm" dangerouslySetInnerHTML={{ __html: perk.icon }} />
                  <span className="text-[13px] text-gray-700">{perk.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* URL card */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 mb-6">
          <p className="text-[11px] text-gray-400 uppercase font-semibold mb-2">Your public profile URL</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2.5 bg-white rounded-lg border border-gray-200 text-[13px] text-gray-600 font-mono truncate">
              {profileLink}
            </div>
            <button
              onClick={handleCopy}
              className={`px-3 py-2.5 rounded-lg border text-[12px] font-medium transition-all ${
                copied ? "bg-green-50 border-green-200 text-green-600" : "border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
        </div>

        {/* What's next */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 text-left mb-8">
          <h3 className="text-[14px] font-semibold text-gray-900 mb-1">What's next?</h3>
          <p className="text-[12px] text-gray-400 leading-relaxed">
            Share your profile link on Instagram, Facebook, or text it to clients. You can edit your profile anytime from the dashboard.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3">
          <Link to="/profile" onClick={handleBtn}>
            <button className="flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
              <FiExternalLink className="text-sm" /> View Profile
            </button>
          </Link>
          <Link to="/dashboard" onClick={handleBtn}>
            <button className="flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white rounded-lg hover:opacity-90 transition" style={{ background: '#43623D' }}>
              Go to Dashboard <FiArrowRight className="text-sm" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfileSuccess;
