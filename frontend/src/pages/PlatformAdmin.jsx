import React, { useState, useEffect } from "react";
import axios from "../lib/axios";
import { Logo } from "../ui/ui/Logo";
import { FiUsers, FiAlertTriangle, FiActivity, FiTrendingUp, FiLogIn, FiEye, FiMail, FiCalendar, FiChevronDown, FiRefreshCw, FiSearch, FiShield, FiClock, FiTarget, FiPlus, FiPhone, FiMessageSquare, FiX, FiEdit2, FiTrash2 } from "react-icons/fi";

const ADMIN_PASSWORD = "tailsurf2026admin";

const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm" style={{ background: color }}>
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold text-gray-900">{value ?? "—"}</p>
        <p className="text-[11px] text-gray-500">{label}</p>
      </div>
    </div>
    {sub && <p className="text-[10px] text-gray-400 mt-1 ml-12">{sub}</p>}
  </div>
);

const Badge = ({ text, color }) => (
  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: color + '20', color }}>{text}</span>
);

const PlatformAdmin = () => {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [tab, setTab] = useState("overview");
  const [overview, setOverview] = useState(null);
  const [errors, setErrors] = useState([]);
  const [activity, setActivity] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorFilter, setErrorFilter] = useState("all");
  const [activityFilter, setActivityFilter] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [topPaths, setTopPaths] = useState([]);
  const [actionBreakdown, setActionBreakdown] = useState([]);
  const [leads, setLeads] = useState([]);
  const [pipeline, setPipeline] = useState(null);
  const [leadForm, setLeadForm] = useState(null);
  const [leadDetail, setLeadDetail] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [noteType, setNoteType] = useState("NOTE");

  const load = async (section) => {
    setLoading(true);
    try {
      if (section === "overview" || !section) {
        const [ov, tp, ab] = await Promise.all([
          axios.get("/platform-admin/overview"),
          axios.get("/platform-admin/errors/top-paths"),
          axios.get("/platform-admin/activity/breakdown"),
        ]);
        setOverview(ov.data);
        setTopPaths(tp.data);
        setActionBreakdown(ab.data);
      }
      if (section === "errors" || !section) {
        const type = errorFilter !== "all" ? `?type=${errorFilter}` : "";
        const res = await axios.get(`/platform-admin/errors${type}`);
        setErrors(res.data.content || []);
      }
      if (section === "activity" || !section) {
        const param = activityFilter ? `?action=${activityFilter}` : "";
        const res = await axios.get(`/platform-admin/activity${param}`);
        setActivity(res.data.content || []);
      }
      if (section === "users" || !section) {
        const res = await axios.get("/platform-admin/users");
        setUsers(res.data);
      }
      if (section === "leads" || !section) {
        const [lr, pr] = await Promise.all([
          axios.get("/platform-admin/leads"),
          axios.get("/platform-admin/leads/pipeline"),
        ]);
        setLeads(lr.data);
        setPipeline(pr.data);
      }
    } catch (e) {
      console.error("Admin load error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) load(tab);
  }, [authed, tab, errorFilter, activityFilter]);

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
          <div className="flex justify-center mb-4"><Logo /></div>
          <h1 className="text-lg font-bold text-gray-900 text-center mb-6">Platform Admin</h1>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && pw === ADMIN_PASSWORD && setAuthed(true)}
            placeholder="Admin password"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition"
          />
          <button
            onClick={() => pw === ADMIN_PASSWORD ? setAuthed(true) : alert("Wrong password")}
            className="mt-4 w-full py-3 rounded-full text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition"
          >
            Access Admin Panel
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { key: "overview", label: "Overview", icon: <FiTrendingUp /> },
    { key: "errors", label: "Error Logs", icon: <FiAlertTriangle /> },
    { key: "activity", label: "Activity", icon: <FiActivity /> },
    { key: "users", label: "Users & Leads", icon: <FiUsers /> },
    { key: "leads", label: "Sales Pipeline", icon: <FiTarget /> },
  ];

  const statusColor = (code) => {
    if (code >= 500) return "#ef4444";
    if (code === 401 || code === 403) return "#f59e0b";
    if (code >= 400) return "#f97316";
    return "#6b7280";
  };

  const actionIcon = (action) => {
    const map = { SIGNUP: <FiUsers />, LOGIN: <FiLogIn />, LOGIN_FAILED: <FiShield />, PROFILE_VIEW: <FiEye />, CONTACT_FORM: <FiMail />, BOOKING: <FiCalendar /> };
    return map[action] || <FiActivity />;
  };

  const actionColor = (action) => {
    const map = { SIGNUP: "#43623D", LOGIN: "#3B5AE6", LOGIN_FAILED: "#ef4444", PROFILE_VIEW: "#655CBC", CONTACT_FORM: "#FF6600", BOOKING: "#1DD1A1" };
    return map[action] || "#6b7280";
  };

  const planBadge = (plan) => {
    if (!plan || plan === "free") return <Badge text="FREE" color="#6b7280" />;
    if (plan === "pro_beta_founding") return <Badge text="DAY ONE" color="#43623D" />;
    if (plan === "pro_trial") return <Badge text="TRIAL" color="#3B5AE6" />;
    if (plan === "pro") return <Badge text="PRO" color="#655CBC" />;
    return <Badge text={plan} color="#6b7280" />;
  };

  const filteredUsers = users.filter(u =>
    !userSearch || (u.name + " " + u.email + " " + u.storeName).toLowerCase().includes(userSearch.toLowerCase())
  );

  const fmtTime = (ts) => {
    if (!ts) return "";
    const d = new Date(ts.endsWith("Z") ? ts : ts + "Z");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <span className="text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">ADMIN</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => load(tab)} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition" disabled={loading}>
            <FiRefreshCw className={`text-sm ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button onClick={() => { setAuthed(false); setPw(""); }} className="text-sm text-red-500 hover:text-red-700">Logout</button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 border border-gray-100 shadow-sm w-fit">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${tab === t.key ? "bg-[#655CBC] text-white" : "text-gray-500 hover:bg-gray-50"}`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === "overview" && overview && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Platform Overview</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
              <StatCard icon={<FiUsers />} label="Total Users" value={overview.totalUsers} color="#655CBC" />
              <StatCard icon={<FiUsers />} label="Pro Users" value={overview.proUsers} color="#43623D" sub={`${overview.freeUsers} free`} />
              <StatCard icon={<FiUsers />} label="Signups Today" value={overview.signupsToday} color="#3B5AE6" sub={`${overview.signupsWeek} this week`} />
              <StatCard icon={<FiLogIn />} label="Logins Today" value={overview.loginsToday} color="#1DD1A1" />
              <StatCard icon={<FiEye />} label="Profile Views Today" value={overview.profileViewsToday} color="#FF6600" sub={`${overview.profileViewsWeek} this week`} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
              <StatCard icon={<FiMail />} label="Contact Forms Today" value={overview.contactFormsToday} color="#9B59B6" />
              <StatCard icon={<FiCalendar />} label="Bookings Today" value={overview.bookingsToday} color="#1DD1A1" sub={`${overview.bookingsWeek} this week`} />
              <StatCard icon={<FiAlertTriangle />} label="Errors Today" value={overview.errorsToday} color={overview.errorsToday > 0 ? "#ef4444" : "#22c55e"} sub={`${overview.errorsWeek} this week`} />
              <StatCard icon={<FiShield />} label="5xx Errors Today" value={overview.errors5xxToday} color={overview.errors5xxToday > 0 ? "#ef4444" : "#22c55e"} />
              <StatCard icon={<FiClock />} label="4xx Errors Today" value={overview.errors4xxToday} color={overview.errors4xxToday > 0 ? "#f59e0b" : "#22c55e"} />
            </div>

            {/* Activity breakdown + Top error paths side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <h3 className="text-sm font-bold text-gray-900 mb-3">Activity This Week</h3>
                {actionBreakdown.length === 0 ? (
                  <p className="text-sm text-gray-400">No activity yet</p>
                ) : (
                  <div className="space-y-2">
                    {actionBreakdown.map((a, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded flex items-center justify-center text-white text-xs" style={{ background: actionColor(a.action) }}>{actionIcon(a.action)}</div>
                          <span className="text-sm text-gray-700">{a.action}</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">{a.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <h3 className="text-sm font-bold text-gray-900 mb-3">Top Error Paths (7 days)</h3>
                {topPaths.length === 0 ? (
                  <p className="text-sm text-gray-400">No errors this week</p>
                ) : (
                  <div className="space-y-2">
                    {topPaths.map((p, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <span className="text-xs font-mono text-gray-600 truncate flex-1 mr-3">{p.path}</span>
                        <span className="text-sm font-bold text-red-500">{p.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        {tab === "overview" && !overview && (
          <div className="text-center py-20 text-gray-400">
            <FiRefreshCw className="text-3xl mx-auto mb-3 animate-spin" />
            <p>Loading overview...</p>
          </div>
        )}

        {/* Error Logs */}
        {tab === "errors" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Error Logs</h2>
              <select
                value={errorFilter}
                onChange={(e) => setErrorFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none"
              >
                <option value="all">All Errors</option>
                <option value="5xx">5xx Only</option>
                <option value="4xx">4xx Only</option>
              </select>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Time</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Status</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Method</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Path</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Type</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {errors.length === 0 ? (
                    <tr><td colSpan={6} className="text-center py-10 text-gray-400">No errors found</td></tr>
                  ) : errors.map((e, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-xs text-gray-500 whitespace-nowrap">{fmtTime(e.timestamp)}</td>
                      <td className="px-4 py-2.5">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: statusColor(e.statusCode) }}>{e.statusCode}</span>
                      </td>
                      <td className="px-4 py-2.5 text-xs font-mono text-gray-700">{e.method}</td>
                      <td className="px-4 py-2.5 text-xs font-mono text-gray-600 max-w-[200px] truncate">{e.path}</td>
                      <td className="px-4 py-2.5 text-xs text-gray-500">{e.errorType}</td>
                      <td className="px-4 py-2.5 text-xs text-gray-500 max-w-[300px] truncate">{e.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activity Feed */}
        {tab === "activity" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Activity Feed</h2>
              <select
                value={activityFilter}
                onChange={(e) => setActivityFilter(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none"
              >
                <option value="">All Activity</option>
                <option value="SIGNUP">Signups</option>
                <option value="LOGIN">Logins</option>
                <option value="LOGIN_FAILED">Failed Logins</option>
                <option value="PROFILE_VIEW">Profile Views</option>
                <option value="CONTACT_FORM">Contact Forms</option>
                <option value="BOOKING">Bookings</option>
              </select>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              {activity.length === 0 ? (
                <div className="text-center py-10 text-gray-400">No activity yet</div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {activity.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs flex-shrink-0" style={{ background: actionColor(a.action) }}>
                        {actionIcon(a.action)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">{a.action}</span>
                          {a.userName && <span className="text-xs text-gray-500">by {a.userName}</span>}
                        </div>
                        {a.details && <p className="text-xs text-gray-500 truncate">{a.details}</p>}
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0">{fmtTime(a.timestamp)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Users & Leads */}
        {tab === "users" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Users & Leads ({users.length})</h2>
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search users..."
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] transition w-64"
                />
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">ID</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Name</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Email</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Username</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Plan</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Location</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Profile</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr><td colSpan={7} className="text-center py-10 text-gray-400">No users found</td></tr>
                  ) : filteredUsers.map((u, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-xs text-gray-500">{u.id}</td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2.5">
                          {u.profilePhoto ? (
                            <img
                              src={u.profilePhoto.startsWith('/') ? u.profilePhoto : `${process.env.REACT_APP_API_BASE_URL}/api/images/${u.profilePhoto}`}
                              alt=""
                              className="w-8 h-8 rounded-full object-cover flex-shrink-0 cursor-pointer hover:ring-2 hover:ring-[#655CBC] transition"
                              onClick={(e) => { e.stopPropagation(); window.open(e.target.src, '_blank'); }}
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-[#655CBC] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{u.name?.charAt(0)?.toUpperCase()}</div>
                          )}
                          <span className="text-sm font-medium text-gray-900">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-xs text-gray-600">{u.email}</td>
                      <td className="px-4 py-2.5 text-xs font-mono text-[#655CBC]">{u.storeName || "—"}</td>
                      <td className="px-4 py-2.5">{planBadge(u.planType)}</td>
                      <td className="px-4 py-2.5 text-xs text-gray-500">{u.city ? `${u.city}, ${u.state}` : "—"}</td>
                      <td className="px-4 py-2.5">
                        <div className="flex gap-1">
                          {u.bio && <span title="Has bio" className="w-4 h-4 rounded bg-green-100 text-green-600 text-[8px] flex items-center justify-center">B</span>}
                          {u.hasServices && <span title="Has services" className="w-4 h-4 rounded bg-blue-100 text-blue-600 text-[8px] flex items-center justify-center">S</span>}
                          {u.hasPhotos && <span title="Has photos" className="w-4 h-4 rounded bg-purple-100 text-purple-600 text-[8px] flex items-center justify-center">P</span>}
                          {u.hasTestimonials && <span title="Has testimonials" className="w-4 h-4 rounded bg-amber-100 text-amber-600 text-[8px] flex items-center justify-center">T</span>}
                          {u.profileComplete && <span className="text-[8px] font-bold text-green-600 ml-1">100%</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Sales Pipeline */}
        {tab === "leads" && (
          <div>
            {/* Pipeline summary */}
            {pipeline && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <StatCard icon={<FiTarget />} label="Total Leads" value={pipeline.totalLeads} color="#655CBC" />
                <StatCard icon={<FiUsers />} label="Converted" value={pipeline.converted} color="#43623D" />
                <StatCard icon={<FiClock />} label="Overdue Follow-ups" value={pipeline.overdueFollowUps} color={pipeline.overdueFollowUps > 0 ? "#ef4444" : "#22c55e"} />
                <StatCard icon={<FiTrendingUp />} label="Conversion Rate" value={pipeline.totalLeads > 0 ? Math.round((pipeline.converted / pipeline.totalLeads) * 100) + "%" : "0%"} color="#3B5AE6" />
              </div>
            )}

            {/* Pipeline + Sources side by side */}
            {pipeline && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Pipeline Stages</h3>
                  {(pipeline.stages || []).length === 0 ? <p className="text-sm text-gray-400">No leads yet</p> : (
                    <div className="space-y-2">
                      {pipeline.stages.map((s, i) => {
                        const colors = { NEW: "#3B5AE6", CONTACTED: "#FF6600", DEMO: "#655CBC", TRIAL: "#9B59B6", NEGOTIATION: "#f59e0b", CONVERTED: "#43623D", LOST: "#ef4444" };
                        return (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ background: colors[s.stage] || "#6b7280" }} />
                              <span className="text-sm text-gray-700">{s.stage}</span>
                            </div>
                            <span className="text-sm font-bold text-gray-900">{s.count}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Lead Sources</h3>
                  {(pipeline.sources || []).length === 0 ? <p className="text-sm text-gray-400">No data yet</p> : (
                    <div className="space-y-2">
                      {pipeline.sources.map((s, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{s.source || "Unknown"}</span>
                          <span className="text-sm font-bold text-gray-900">{s.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions bar */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">All Leads ({leads.length})</h2>
              <button
                onClick={() => setLeadForm({ name: "", email: "", phone: "", city: "", state: "", source: "REFERRAL", stage: "NEW", priority: "MEDIUM", businessInfo: "", estimatedPets: "", currentTool: "", notes: "", nextFollowUp: "" })}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition"
              >
                <FiPlus /> Add Lead
              </button>
            </div>

            {/* Leads table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Name</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Contact</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Source</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Stage</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Priority</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Location</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Follow-up</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.length === 0 ? (
                    <tr><td colSpan={8} className="text-center py-10 text-gray-400">No leads yet. Click "Add Lead" to start tracking.</td></tr>
                  ) : leads.map((l, i) => {
                    const stageColors = { NEW: "#3B5AE6", CONTACTED: "#FF6600", DEMO: "#655CBC", TRIAL: "#9B59B6", NEGOTIATION: "#f59e0b", CONVERTED: "#43623D", LOST: "#ef4444" };
                    const prioColors = { HIGH: "#ef4444", MEDIUM: "#f59e0b", LOW: "#6b7280" };
                    const isOverdue = l.nextFollowUp && new Date(l.nextFollowUp) < new Date() && l.stage !== "CONVERTED" && l.stage !== "LOST";
                    return (
                      <tr key={i} className={`border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${isOverdue ? "bg-red-50/50" : ""}`} onClick={() => setLeadDetail(l)}>
                        <td className="px-4 py-2.5 text-sm font-medium text-gray-900">{l.name}</td>
                        <td className="px-4 py-2.5">
                          <p className="text-xs text-gray-600">{l.email}</p>
                          {l.phone && <p className="text-xs text-gray-400">{l.phone}</p>}
                        </td>
                        <td className="px-4 py-2.5"><Badge text={l.source || "—"} color="#655CBC" /></td>
                        <td className="px-4 py-2.5"><Badge text={l.stage} color={stageColors[l.stage] || "#6b7280"} /></td>
                        <td className="px-4 py-2.5"><Badge text={l.priority} color={prioColors[l.priority] || "#6b7280"} /></td>
                        <td className="px-4 py-2.5 text-xs text-gray-500">{l.city ? `${l.city}, ${l.state}` : "—"}</td>
                        <td className="px-4 py-2.5 text-xs">
                          {l.nextFollowUp ? (
                            <span className={isOverdue ? "text-red-500 font-bold" : "text-gray-500"}>
                              {isOverdue ? "OVERDUE " : ""}{new Date(l.nextFollowUp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          ) : "—"}
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex gap-1">
                            <button onClick={(e) => { e.stopPropagation(); setLeadForm(l); }} className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition"><FiEdit2 className="text-xs" /></button>
                            <button onClick={(e) => { e.stopPropagation(); if (window.confirm("Delete this lead?")) { axios.delete(`/platform-admin/leads/${l.id}`).then(() => load("leads")); } }} className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-400 hover:bg-red-100 transition"><FiTrash2 className="text-xs" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Add/Edit Lead Modal */}
            {leadForm && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setLeadForm(null)}>
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">{leadForm.id ? "Edit Lead" : "Add New Lead"}</h3>
                    <button onClick={() => setLeadForm(null)} className="text-gray-400 hover:text-gray-600"><FiX /></button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Name *</label>
                        <input value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Email</label>
                        <input value={leadForm.email} onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Phone</label>
                        <input value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Source</label>
                        <select value={leadForm.source} onChange={(e) => setLeadForm({ ...leadForm, source: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]">
                          {["REFERRAL", "INSTAGRAM", "FACEBOOK", "GOOGLE", "TIKTOK", "NEXTDOOR", "WORD_OF_MOUTH", "COLD_OUTREACH", "WEBSITE", "OTHER"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">City</label>
                        <input value={leadForm.city} onChange={(e) => setLeadForm({ ...leadForm, city: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">State</label>
                        <input value={leadForm.state} onChange={(e) => setLeadForm({ ...leadForm, state: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Stage</label>
                        <select value={leadForm.stage} onChange={(e) => setLeadForm({ ...leadForm, stage: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]">
                          {["NEW", "CONTACTED", "DEMO", "TRIAL", "NEGOTIATION", "CONVERTED", "LOST"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Priority</label>
                        <select value={leadForm.priority} onChange={(e) => setLeadForm({ ...leadForm, priority: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]">
                          {["HIGH", "MEDIUM", "LOW"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-600 mb-1 block">Est. Pets</label>
                        <input type="number" value={leadForm.estimatedPets} onChange={(e) => setLeadForm({ ...leadForm, estimatedPets: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Current Tool</label>
                      <input value={leadForm.currentTool || ""} onChange={(e) => setLeadForm({ ...leadForm, currentTool: e.target.value })} placeholder="e.g. Rover, spreadsheet, nothing" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Business Info</label>
                      <textarea value={leadForm.businessInfo || ""} onChange={(e) => setLeadForm({ ...leadForm, businessInfo: e.target.value })} rows={2} placeholder="Services offered, years experience, etc." className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] resize-none" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Next Follow-up</label>
                      <input type="datetime-local" value={leadForm.nextFollowUp ? leadForm.nextFollowUp.slice(0, 16) : ""} onChange={(e) => setLeadForm({ ...leadForm, nextFollowUp: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 mb-1 block">Notes</label>
                      <textarea value={leadForm.notes || ""} onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC] resize-none" />
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
                    <button onClick={() => setLeadForm(null)} className="px-5 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Cancel</button>
                    <button
                      onClick={async () => {
                        try {
                          if (leadForm.id) {
                            await axios.put(`/platform-admin/leads/${leadForm.id}`, leadForm);
                          } else {
                            await axios.post("/platform-admin/leads", leadForm);
                          }
                          setLeadForm(null);
                          load("leads");
                        } catch (e) { alert("Failed to save lead"); }
                      }}
                      className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition"
                    >
                      {leadForm.id ? "Update" : "Create"} Lead
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Lead Detail Modal */}
            {leadDetail && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setLeadDetail(null)}>
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{leadDetail.name}</h3>
                      <p className="text-xs text-gray-500">{leadDetail.email} {leadDetail.phone && `· ${leadDetail.phone}`}</p>
                    </div>
                    <button onClick={() => setLeadDetail(null)} className="text-gray-400 hover:text-gray-600"><FiX /></button>
                  </div>
                  <div className="px-6 py-4">
                    <div className="flex gap-2 mb-4">
                      {(() => { const sc = { NEW: "#3B5AE6", CONTACTED: "#FF6600", DEMO: "#655CBC", TRIAL: "#9B59B6", NEGOTIATION: "#f59e0b", CONVERTED: "#43623D", LOST: "#ef4444" }; return <Badge text={leadDetail.stage} color={sc[leadDetail.stage] || "#6b7280"} />; })()}
                      <Badge text={leadDetail.priority} color={leadDetail.priority === "HIGH" ? "#ef4444" : leadDetail.priority === "MEDIUM" ? "#f59e0b" : "#6b7280"} />
                      <Badge text={leadDetail.source || "Unknown"} color="#655CBC" />
                    </div>
                    {leadDetail.businessInfo && <p className="text-sm text-gray-600 mb-2">{leadDetail.businessInfo}</p>}
                    {leadDetail.currentTool && <p className="text-xs text-gray-500 mb-2">Currently uses: <span className="font-semibold">{leadDetail.currentTool}</span></p>}
                    {leadDetail.notes && <p className="text-xs text-gray-500 mb-4 bg-gray-50 rounded-lg p-3">{leadDetail.notes}</p>}

                    {/* Quick stage update */}
                    <div className="flex gap-1 mb-5 flex-wrap">
                      {["NEW", "CONTACTED", "DEMO", "TRIAL", "NEGOTIATION", "CONVERTED", "LOST"].map(s => (
                        <button
                          key={s}
                          onClick={async () => {
                            await axios.put(`/platform-admin/leads/${leadDetail.id}`, { stage: s });
                            setLeadDetail({ ...leadDetail, stage: s });
                            load("leads");
                          }}
                          className={`text-[10px] font-bold px-2 py-1 rounded-full border transition ${leadDetail.stage === s ? "bg-[#655CBC] text-white border-[#655CBC]" : "border-gray-200 text-gray-500 hover:border-gray-400"}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    {/* Add note */}
                    <h4 className="text-sm font-bold text-gray-900 mb-2">Add Touchpoint</h4>
                    <div className="flex gap-2 mb-3">
                      {[{ key: "NOTE", icon: <FiMessageSquare />, label: "Note" }, { key: "CALL", icon: <FiPhone />, label: "Call" }, { key: "EMAIL", icon: <FiMail />, label: "Email" }].map(t => (
                        <button
                          key={t.key}
                          onClick={() => setNoteType(t.key)}
                          className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border transition ${noteType === t.key ? "bg-[#655CBC] text-white border-[#655CBC]" : "border-gray-200 text-gray-500"}`}
                        >
                          {t.icon} {t.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2 mb-4">
                      <input
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="What happened?"
                        className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#655CBC]"
                        onKeyDown={async (e) => {
                          if (e.key === "Enter" && noteText.trim()) {
                            await axios.post(`/platform-admin/leads/${leadDetail.id}/notes`, { type: noteType, content: noteText });
                            setNoteText("");
                            const res = await axios.get(`/platform-admin/leads/${leadDetail.id}`);
                            setLeadDetail(res.data);
                            load("leads");
                          }
                        }}
                      />
                      <button
                        onClick={async () => {
                          if (!noteText.trim()) return;
                          await axios.post(`/platform-admin/leads/${leadDetail.id}/notes`, { type: noteType, content: noteText });
                          setNoteText("");
                          const res = await axios.get(`/platform-admin/leads/${leadDetail.id}`);
                          setLeadDetail(res.data);
                          load("leads");
                        }}
                        className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#655CBC] hover:opacity-90 transition"
                      >
                        Add
                      </button>
                    </div>

                    {/* Touchpoint history */}
                    <h4 className="text-sm font-bold text-gray-900 mb-2">History</h4>
                    {(!leadDetail.touchpoints || leadDetail.touchpoints.length === 0) ? (
                      <p className="text-xs text-gray-400">No touchpoints yet</p>
                    ) : (
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {leadDetail.touchpoints.map((tp, i) => {
                          const typeIcon = { NOTE: <FiMessageSquare />, CALL: <FiPhone />, EMAIL: <FiMail />, MEETING: <FiUsers /> };
                          const typeColor = { NOTE: "#6b7280", CALL: "#3B5AE6", EMAIL: "#FF6600", MEETING: "#43623D" };
                          return (
                            <div key={i} className="flex items-start gap-2 text-xs">
                              <div className="w-5 h-5 rounded flex items-center justify-center text-white flex-shrink-0 mt-0.5" style={{ background: typeColor[tp.type] || "#6b7280", fontSize: 8 }}>{typeIcon[tp.type] || <FiActivity />}</div>
                              <div className="flex-1">
                                <p className="text-gray-700">{tp.content}</p>
                                <p className="text-gray-400 mt-0.5">{fmtTime(tp.createdAt)}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlatformAdmin;
