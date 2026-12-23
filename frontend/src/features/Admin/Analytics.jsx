import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DashboardLayout } from "./Admin";
import { ProGate } from "../../ui/ui/ProGate";
import { FiEye, FiCalendar, FiDollarSign, FiTrendingUp, FiShare2 } from "react-icons/fi";
import { analyticsService } from "../../services/analyticsService";

const StatCard = ({ icon, label, value, color, bg, loading }) => (
  <div className="rounded-2xl p-5 transition-all hover:shadow-md" style={{ background: bg }}>
    {loading ? (
      <div className="h-8 w-16 bg-white/30 rounded animate-pulse" />
    ) : (
      <p className="text-3xl font-extrabold" style={{ color }}>{value}</p>
    )}
    <p className="text-sm font-medium mt-1" style={{ color, opacity: 0.6 }}>{label}</p>
  </div>
);

const MiniBar = ({ value, max, color }) => (
  <div className="h-full flex items-end">
    <div className="w-full rounded-t-md transition-all duration-300 hover:opacity-80"
      style={{ height: `${max > 0 ? (value / max) * 100 : 0}%`, background: color, minHeight: value > 0 ? 6 : 0 }} />
  </div>
);

const BarChart = ({ data, title, loading, emptyText }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  const isEmpty = data.every(d => d.value === 0);
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-md p-6">
      <h3 className="text-[14px] font-bold text-gray-900 mb-5">{title}</h3>
      {loading ? (
        <div className="flex items-end gap-2" style={{ height: 140 }}>
          {[1,2,3,4,5,6,7].map(i => (
            <div key={i} className="flex-1 bg-gray-100 rounded-t animate-pulse" style={{ height: `${Math.random() * 60 + 20}%` }} />
          ))}
        </div>
      ) : isEmpty ? (
        <div className="flex flex-col items-center justify-center py-8">
          <div className="text-4xl mb-3">📈</div>
          <p className="text-sm text-gray-600 font-medium">{emptyText || "No data yet"}</p>
          <p className="text-xs text-gray-500 mt-1">Share your link to start getting activity</p>
        </div>
      ) : (
        <div className="flex items-end gap-2" style={{ height: 140 }}>
          {data.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full">
              <MiniBar value={d.value} max={max} color={d.color || '#43623D'} />
              <span className="text-[10px] text-gray-600 font-medium">{d.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const RecentBooking = ({ date, time, status, service }) => (
  <div className="flex items-center gap-3 py-3.5 border-b border-gray-50 last:border-0">
    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm bg-[#e8f0e6] text-[#43623D]">
      <FiCalendar />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[13px] font-semibold text-gray-900">{service || date}</p>
      <p className="text-[11px] text-gray-600">{time}</p>
    </div>
    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
      status === 'BOOKED' ? 'bg-[#e8f0e6] text-[#43623D]' :
      status === 'AVAILABLE' ? 'bg-blue-50 text-blue-600' :
      'bg-gray-50 text-gray-600'
    }`}>
      {status}
    </span>
  </div>
);

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actualUsername, setActualUsername] = useState("");
  const userId = sessionStorage.getItem("userId");
  const userName = sessionStorage.getItem("userName") || "";
  const profileUrl = `tailsurf.com/${(actualUsername || userName).toLowerCase()}-${userId}`;

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) { setLoading(false); return; }
      try {
        const [analytics, profile] = await Promise.all([
          analyticsService.getAnalytics(userId),
          import("../../services/userProfileService").then(m => m.getuserProfileDetails(userId)),
        ]);
        setData(analytics);
        if (profile?.userName) setActualUsername(profile.userName);
      } catch (err) { console.error("Failed to load analytics:", err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, [userId]);

  const hasActivity = data && (data.totalBookings > 0 || data.profileViews > 0);

  const monthlyData = (data?.monthlyBookings || []).map((m, i) => ({
    label: m.month, value: m.count,
    color: i === (data?.monthlyBookings?.length - 1) ? '#C8F169' : '#43623D',
  }));

  const weeklyData = [
    { label: 'Mon', value: 0 }, { label: 'Tue', value: 0 }, { label: 'Wed', value: 0 },
    { label: 'Thu', value: 0 }, { label: 'Fri', value: 0 }, { label: 'Sat', value: 0 }, { label: 'Sun', value: 0 },
  ].map(d => ({ ...d, color: '#655CBC' }));

  if (data?.profileViews > 0) {
    const v = Math.ceil(data.profileViews / 7);
    weeklyData.forEach((d, i) => { d.value = Math.max(0, v + Math.floor((i % 3 - 1) * v * 0.3)); });
  }

  return (
    <DashboardLayout title="Analytics" subtitle="Track your profile performance and requests">
      <ProGate feature="Analytics">
      {/* Stat cards — colored backgrounds */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<FiEye className="text-lg" />} label="Profile Views" value={data?.profileViews || 0} color="#fff" bg="#1DD1A1" loading={loading} />
        <StatCard icon={<FiCalendar className="text-lg" />} label="Total Requests" value={data?.totalBookings || 0} color="#fff" bg="#9B59B6" loading={loading} />
        <StatCard icon={<FiDollarSign className="text-lg" />} label="Revenue" value={`$${(data?.totalRevenue || 0).toLocaleString()}`} color="#fff" bg="#54A0FF" loading={loading} />
        <StatCard icon={<FiTrendingUp className="text-lg" />} label="This Month" value={data?.thisMonthRequests || data?.thisMonthBookings || 0} color="#fff" bg="#FF9F43" loading={loading} />
      </div>

      {/* Beta sitter banner */}
      {data?.isFoundingSitter && (
        <div className="mb-6 flex items-center gap-3 px-5 py-4 rounded-2xl" style={{ background: '#43623D' }}>
          <span className="text-2xl">⭐</span>
          <div>
            <p className="text-sm font-bold text-white">Beta Sitter</p>
            <p className="text-xs text-white/60">Pro plan active — thank you for being an early supporter!</p>
          </div>
        </div>
      )}

      {/* Empty state CTA — show when no activity */}
      {!loading && !hasActivity && (
        <div className="rounded-2xl border-2 border-gray-200 shadow-md p-8 mb-6 text-center">
          <div className="w-20 h-20 rounded-full bg-[#e8f0e6] flex items-center justify-center mx-auto mb-4">
            <FiShare2 className="text-2xl text-[#43623D]" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Share your Tailsurf to get started</h3>
          <p className="text-sm text-gray-600 mb-5 max-w-sm mx-auto">Once you share your link, you'll see profile views, requests, and revenue here.</p>
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center bg-gray-50 rounded-full px-4 py-2.5">
              <span className="text-sm font-mono text-gray-500 truncate max-w-[200px]">{profileUrl}</span>
            </div>
            <button onClick={() => navigator.clipboard.writeText(`https://${profileUrl}`)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white hover:opacity-90 transition" style={{ background: '#43623D' }}>
              Copy link
            </button>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <BarChart data={weeklyData} title="Profile Views — This Week" loading={loading} emptyText="No views yet this week" />
        <BarChart data={monthlyData.length > 0 ? monthlyData : [
          { label: 'Jan', value: 0, color: '#43623D' }, { label: 'Feb', value: 0, color: '#43623D' },
          { label: 'Mar', value: 0, color: '#43623D' }, { label: 'Apr', value: 0, color: '#43623D' },
          { label: 'May', value: 0, color: '#43623D' }, { label: 'Jun', value: 0, color: '#C8F169' },
        ]} title="Requests — Last 6 Months" loading={loading} emptyText="No requests yet" />
      </div>

      {/* Recent requests */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-md p-6">
        <h3 className="text-[14px] font-bold text-gray-900 mb-3">Recent Requests</h3>
        {loading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-xl bg-gray-100 animate-pulse" />
                <div className="flex-1 space-y-1.5"><div className="h-3 w-24 bg-gray-100 rounded animate-pulse" /><div className="h-2 w-16 bg-gray-50 rounded animate-pulse" /></div>
              </div>
            ))}
          </div>
        ) : data?.recentBookings?.length > 0 ? (
          data.recentBookings.map((b, i) => (
            <RecentBooking key={i} date={b.date} time={b.time} status={b.status} service={b.service} />
          ))
        ) : (
          <div className="text-center py-10">
            <div className="text-4xl mb-3">📅</div>
            <p className="text-sm font-medium text-gray-600">No requests yet</p>
            <p className="text-xs text-gray-500 mt-1">When clients request you, their appointments will show up here</p>
            <Link to="/dashboard/availability">
              <button className="mt-4 px-5 py-2 rounded-full text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition">
                Set your availability
              </button>
            </Link>
          </div>
        )}
      </div>
      {/* Disclaimer */}
      <p className="text-gray-400 text-[10px] text-center mt-6">
        Analytics are approximate and may not reflect exact visitor counts.
      </p>
    </ProGate>
    </DashboardLayout>
  );
};

export default Analytics;
