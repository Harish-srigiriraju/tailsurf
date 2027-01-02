import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import axios from "../../lib/axios";
import { toastr } from "../../utils/toastr";
import { FiUser, FiSearch, FiMail, FiFileText, FiCreditCard, FiStar, FiCalendar } from "react-icons/fi";
import { ManagePlanContent } from "./ManagePlan";

const sections = [
  { id: "account", label: "Account Information", icon: <FiUser /> },
  { id: "plan", label: "Manage Plan", icon: <FiCreditCard /> },
  { id: "seo", label: "SEO", icon: <FiSearch /> },
  { id: "notifications", label: "Email Notifications", icon: <FiMail /> },
  { id: "reviews", label: "Reviews", icon: <FiStar /> },
  { id: "calendar", label: "Calendar Sync", icon: <FiCalendar /> },
  { id: "terms", label: "Terms & Conditions", icon: <FiFileText /> },
];

const Toggle = ({ checked, onChange }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-[#43623D]' : 'bg-gray-300'}`}
  >
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
  </button>
);

const Settings = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("account");
  const [saving, setSaving] = useState(false);
  const [editingUsername, setEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [profilePicUrl, setProfilePicUrl] = useState(null);

  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [emailBooking, setEmailBooking] = useState(true);
  const [emailContact, setEmailContact] = useState(true);
  const [sitterTerms, setSitterTerms] = useState("");
  const [showTerms, setShowTerms] = useState(false);
  const [googleReviewUrl, setGoogleReviewUrl] = useState("");
  const [reviewPreference, setReviewPreference] = useState("tailsurf");

  const userId = sessionStorage.getItem("userId");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`/api/users/${userId}`);
        const data = res.data;
        setProfile(data);
        setNewUsername(data.userName || "");
        setSeoTitle(data.seoTitle || "");
        setSeoDescription(data.seoDescription || "");
        setEmailBooking(data.emailBookingNotifications !== false);
        setEmailContact(data.emailContactNotifications !== false);
        setSitterTerms(data.sitterTerms || "");
        setShowTerms(data.showSitterTerms || false);
        setGoogleReviewUrl(data.googleReviewUrl || "");
        setReviewPreference(data.reviewPreference || "tailsurf");

        if (data.profilePhoto) {
          const { fetchImgs } = await import("../../services/userProfileService");
          const url = await fetchImgs(data.profilePhoto);
          if (url) setProfilePicUrl(url);
        }
      } catch (e) {
        console.error("Failed to load profile:", e);
      } finally {
        setLoading(false);
      }
    };
    if (userId) fetchProfile();
  }, [userId]);

  const saveField = async (fields) => {
    setSaving(true);
    try {
      await axios.put(`/api/users/${userId}`, fields);
      setProfile(prev => ({ ...prev, ...fields }));
      toastr.success("Settings saved");
    } catch (e) {
      toastr.error("Couldn't save your settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Settings">
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-3 border-[#655CBC] border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Settings" subtitle="Manage your account and preferences">
      <div className="flex gap-16">
        {/* Section sidebar */}
        <div className="hidden md:block w-48 flex-shrink-0">
          <nav className="space-y-1 sticky top-20">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all flex items-center gap-2.5 ${
                  activeSection === s.id
                    ? "bg-gray-100 text-gray-900 font-semibold"
                    : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <span className="text-xs">{s.icon}</span>
                {s.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile section selector */}
        <div className="md:hidden w-full mb-4">
          <div className="relative">
            <select
              value={activeSection}
              onChange={(e) => setActiveSection(e.target.value)}
              className="w-full px-3 py-2 pr-9 border border-gray-200 rounded-lg text-sm appearance-none cursor-pointer bg-white"
            >
              {sections.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 min-w-0">
          {/* Account Information */}
          {activeSection === "account" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Account Information</h2>
              <p className="text-sm text-gray-500 mb-6">Manage your personal details</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
                <div className="px-6 py-8 flex flex-col items-center border-b border-gray-100">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 shadow-sm">
                    {profilePicUrl ? (
                      <img src={profilePicUrl} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🐾</div>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  <div className="px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Name</p>
                      <p className="text-sm text-gray-500 mt-0.5">{profile?.firstName} {profile?.lastName}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Username</p>
                      {editingUsername ? (
                        <div className="flex items-center gap-2 mt-1">
                          <input
                            type="text"
                            value={newUsername}
                            onChange={(e) => setNewUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
                            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 outline-none focus:border-[#655CBC] w-48"
                          />
                          <button
                            onClick={async () => {
                              await saveField({ userName: newUsername });
                              setEditingUsername(false);
                            }}
                            disabled={saving || !newUsername.trim()}
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#655CBC] text-white hover:bg-[#574faa] transition disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => { setEditingUsername(false); setNewUsername(profile?.userName || ""); }}
                            className="text-xs text-gray-500 hover:text-gray-700"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 mt-0.5">{profile?.userName}</p>
                      )}
                    </div>
                    {!editingUsername && (
                      <button
                        onClick={() => setEditingUsername(true)}
                        className="text-sm font-medium text-gray-600 border border-gray-200 rounded-full px-4 py-1.5 hover:bg-gray-50 transition"
                      >
                        Change
                      </button>
                    )}
                  </div>

                  <div className="px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Email</p>
                      <p className="text-sm text-gray-500 mt-0.5">{profile?.email}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Password</p>
                      <p className="text-sm text-gray-500 mt-0.5">••••••••••</p>
                    </div>
                    <a
                      href="/forgot-password"
                      className="text-sm font-medium text-gray-600 border border-gray-200 rounded-full px-4 py-1.5 hover:bg-gray-50 transition"
                    >
                      Reset
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Manage Plan */}
          {activeSection === "plan" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Manage Plan</h2>
              <p className="text-sm text-gray-500 mb-6">View and manage your subscription</p>
              <ManagePlanContent />
            </div>
          )}

          {/* SEO */}
          {activeSection === "seo" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">SEO</h2>
              <p className="text-sm text-gray-500 mb-6">Improve how your page appears in search results</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
                <div className="mb-5">
                  <label className="block text-[14px] font-semibold text-gray-900 mb-1">Site title</label>
                  <input
                    type="text"
                    value={seoTitle}
                    onChange={(e) => setSeoTitle(e.target.value.slice(0, 60))}
                    placeholder={`${profile?.firstName || "Your"} ${profile?.lastName || "Name"} — Pet Care`}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition"
                  />
                  <p className="text-xs text-gray-400 mt-1">{seoTitle.length}/60</p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-1">Description</label>
                  <textarea
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value.slice(0, 155))}
                    placeholder="Describe your pet care services for search engines..."
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">{seoDescription.length}/155</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Search Engine Results Preview</p>
                  <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-[#655CBC] flex items-center justify-center">
                        <span className="text-white text-[8px] font-bold">T</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tailsurf</p>
                        <p className="text-[11px] text-gray-400">tailsurf.com/{profile?.userName}</p>
                      </div>
                    </div>
                    <p className="text-base font-medium text-[#1a0dab]">
                      {seoTitle || `${profile?.firstName || "Your"} ${profile?.lastName || "Name"} — Tailsurf`}
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5">
                      {seoDescription || `${profile?.firstName || "Your"} ${profile?.lastName || "Name"} — Pet care services. View services, pricing, and book directly.`}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => saveField({ seoTitle, seoDescription })}
                  disabled={saving}
                  className="px-6 py-2.5 text-sm font-semibold rounded-full bg-[#655CBC] text-white hover:bg-[#574faa] transition disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save SEO settings"}
                </button>
              </div>
            </div>
          )}

          {/* Email Notifications */}
          {activeSection === "notifications" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Email Notifications</h2>
              <p className="text-sm text-gray-500 mb-6">Choose which emails you receive</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Booking request emails</p>
                      <p className="text-xs text-gray-500 mt-0.5">Get notified when a client sends you a request</p>
                    </div>
                    <Toggle
                      checked={emailBooking}
                      onChange={(val) => {
                        setEmailBooking(val);
                        saveField({ emailBookingNotifications: val });
                      }}
                    />
                  </div>

                  <div className="border-t border-gray-100" />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Contact form emails</p>
                      <p className="text-xs text-gray-500 mt-0.5">Get notified when someone contacts you through your profile</p>
                    </div>
                    <Toggle
                      checked={emailContact}
                      onChange={(val) => {
                        setEmailContact(val);
                        saveField({ emailContactNotifications: val });
                      }}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-6 pt-4 border-t border-gray-100">
                  Critical emails, like password resets and account alerts, can't be turned off.
                </p>
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeSection === "reviews" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Review Requests</h2>
              <p className="text-sm text-gray-500 mb-6">Automatically ask clients for reviews after each visit</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
                <div className="mb-6">
                  <label className="block text-[14px] font-semibold text-gray-900 mb-3">Where should reviews go?</label>
                  <div className="space-y-2">
                    {[
                      { value: "tailsurf", label: "Tailsurf", desc: "Reviews appear on your Tailsurf profile", icon: "🏄" },
                      { value: "google", label: "Google", desc: "Clients are sent to your Google Business page", icon: "🔍" },
                      { value: "both", label: "Both", desc: "Tailsurf review link + Google review link in the same email", icon: "✨" },
                      { value: "none", label: "Off", desc: "Don't send review request emails", icon: "⏸️" },
                    ].map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setReviewPreference(opt.value);
                          saveField({ reviewPreference: opt.value });
                        }}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border transition ${
                          reviewPreference === opt.value
                            ? 'border-[#43623D] bg-[#43623D]/5'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="text-lg">{opt.icon}</span>
                        <div className="flex-1">
                          <p className={`text-sm font-semibold ${reviewPreference === opt.value ? 'text-[#43623D]' : 'text-gray-900'}`}>{opt.label}</p>
                          <p className="text-xs text-gray-500">{opt.desc}</p>
                        </div>
                        {reviewPreference === opt.value && (
                          <div className="w-5 h-5 rounded-full bg-[#43623D] flex items-center justify-center">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tailsurf review link preview */}
                {(reviewPreference === "tailsurf" || reviewPreference === "both") && (
                  <div className="bg-green-50 rounded-xl p-4 mb-5">
                    <p className="text-xs font-semibold text-green-700 mb-1">Your Tailsurf review page</p>
                    <p className="text-sm text-green-800 font-mono">tailsurf.com/review/{profile?.userName?.toLowerCase()}</p>
                    <p className="text-xs text-green-600 mt-2">Clients can leave reviews here. They'll appear in your testimonials section automatically.</p>
                  </div>
                )}

                {/* Google review link */}
                {(reviewPreference === "google" || reviewPreference === "both") && (
                  <div className="mb-5">
                    <label className="block text-[14px] font-semibold text-gray-900 mb-1">Your Google review link</label>
                    <input
                      type="url"
                      value={googleReviewUrl}
                      onChange={(e) => setGoogleReviewUrl(e.target.value)}
                      placeholder="https://g.page/r/your-business/review"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition"
                    />

                    <div className="bg-gray-50 rounded-xl p-4 mt-3">
                      <p className="text-xs font-semibold text-gray-700 mb-2">How to get your Google review link:</p>
                      <ol className="text-xs text-gray-500 space-y-1 list-decimal list-inside">
                        <li>Go to <strong>business.google.com</strong> (create a free profile if you don't have one)</li>
                        <li>Click "Ask for reviews" on your business profile</li>
                        <li>Copy the link and paste it above</li>
                      </ol>
                    </div>

                    <button
                      onClick={() => saveField({ googleReviewUrl })}
                      disabled={saving}
                      className="mt-3 px-6 py-2.5 text-sm font-semibold rounded-full bg-[#655CBC] text-white hover:bg-[#574faa] transition disabled:opacity-50"
                    >
                      {saving ? "Saving..." : "Save Google link"}
                    </button>
                  </div>
                )}

                {reviewPreference !== "none" && (
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <FiStar className="text-[10px]" /> Review requests are active — clients will be emailed the day after each visit.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Calendar Sync */}
          {activeSection === "calendar" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Calendar Sync</h2>
              <p className="text-sm text-gray-500 mb-6">See your Tailsurf bookings in Google Calendar, Apple Calendar, or Outlook</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
                <div className="mb-5">
                  <label className="block text-[14px] font-semibold text-gray-900 mb-2">Your calendar feed URL</label>
                  <p className="text-xs text-gray-500 mb-3">Subscribe to this URL in any calendar app. Your bookings will appear automatically and stay up to date.</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`https://api.tailsurf.com/calendar/feed/${(profile?.userName || "").toLowerCase()}.ics`}
                      className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-700 font-mono outline-none"
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`https://api.tailsurf.com/calendar/feed/${(profile?.userName || "").toLowerCase()}.ics`);
                        toastr.success("Feed URL copied!");
                      }}
                      className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#43623D] text-white hover:bg-[#3a5535] transition flex-shrink-0"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white border-2 border-[#43623D] rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <svg width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" fill="#4285F4"/><rect x="3" y="4" width="18" height="6" fill="#EA4335"/><text x="12" y="18" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">31</text></svg>
                      <p className="text-[15px] font-bold text-gray-900">Add to Google Calendar</p>
                      <span className="text-[10px] font-semibold text-[#43623D] bg-[#e8f0e6] px-2 py-0.5 rounded ml-1">Recommended</span>
                    </div>
                    <ol className="text-[13px] text-gray-600 space-y-2 list-decimal list-inside mb-4">
                      <li>Open <strong>Google Calendar</strong> on your computer</li>
                      <li>Click the <strong>+</strong> next to "Other calendars" on the left sidebar</li>
                      <li>Select <strong>"From URL"</strong></li>
                      <li>Paste the feed URL above and click <strong>"Add calendar"</strong></li>
                    </ol>
                    <p className="text-xs text-gray-400">Your bookings will appear in Google Calendar within a few hours and stay in sync automatically.</p>
                  </div>

                  <details className="group">
                    <summary className="text-[13px] text-gray-400 cursor-pointer hover:text-gray-700 transition">Other calendar apps (Apple, Outlook)</summary>
                    <div className="mt-3 space-y-3">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Apple Calendar (iPhone / Mac)</p>
                        <ol className="text-xs text-gray-500 space-y-1 list-decimal list-inside">
                          <li>Mac: Calendar app → File → New Calendar Subscription → paste URL</li>
                          <li>iPhone: Settings → Calendar → Accounts → Add Account → Other → Add Subscribed Calendar</li>
                        </ol>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Outlook</p>
                        <ol className="text-xs text-gray-500 space-y-1 list-decimal list-inside">
                          <li>Outlook Calendar → Add calendar → Subscribe from web → paste URL</li>
                        </ol>
                      </div>
                    </div>
                  </details>
                </div>

                <div className="mt-5 p-4 bg-blue-50 rounded-xl">
                  <p className="text-xs text-blue-700">
                    <strong>How it works:</strong> Your calendar app checks this feed periodically (usually every few hours) and adds any new or updated bookings. Cancelled bookings are automatically hidden.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Terms & Conditions */}
          {activeSection === "terms" && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-1">Terms & Conditions</h2>
              <p className="text-sm text-gray-500 mb-6">Add your own terms that clients see on your profile</p>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Show terms on my profile</p>
                    <p className="text-xs text-gray-500 mt-0.5">Display your terms & conditions on your public profile page</p>
                  </div>
                  <Toggle checked={showTerms} onChange={setShowTerms} />
                </div>

                <textarea
                  value={sitterTerms}
                  onChange={(e) => setSitterTerms(e.target.value)}
                  placeholder="Add your terms and conditions, cancellation policy, payment terms, etc."
                  rows={8}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition resize-none leading-relaxed"
                />

                <button
                  onClick={() => saveField({ sitterTerms, showSitterTerms: showTerms })}
                  disabled={saving}
                  className="mt-4 px-6 py-2.5 text-sm font-semibold rounded-full bg-[#655CBC] text-white hover:bg-[#574faa] transition disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save terms"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
