import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DashboardLayout } from "./Admin";
import { ProGate } from "../../ui/ui/ProGate";
import { FiCalendar, FiShare2 } from "react-icons/fi";
import { analyticsService } from "../../services/analyticsService";

const StatCard = ({ label, value, loading }) => (
  <div className="rounded-2xl bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
    <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">{label}</p>
    {loading ? (
      <div className="h-9 w-20 bg-gray-100 rounded-lg animate-pulse mt-2" />
    ) : (
      <p className="text-[28px] font-bold text-gray-900 tracking-tight mt-1">{value}</p>
    )}
  </div>
);

const MiniBar = ({ value, max, color }) => (
  <div className="h-full flex items-end">
    <div className="w-full rounded-md transition-all duration-300 hover:opacity-80"
      style={{ height: `${max > 0 ? (value / max) * 100 : 0}%`, background: color, minHeight: value > 0 ? 6 : 0 }} />
  </div>
);

const BarChart = ({ data, title, loading, emptyText }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  const isEmpty = data.every(d => d.value === 0);
  return (
    <div className="rounded-2xl bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
      <h3 className="text-[15px] font-semibold text-gray-900 mb-6">{title}</h3>
      {loading ? (
        <div className="flex items-end gap-3" style={{ height: 160 }}>
          {[1,2,3,4,5,6,7].map(i => (
            <div key={i} className="flex-1 bg-gray-100 rounded-lg animate-pulse" style={{ height: `${Math.random() * 60 + 20}%` }} />
          ))}
        </div>
      ) : isEmpty ? (
        <div className="flex flex-col items-center justify-center py-10">
          <p className="text-[14px] text-gray-400 font-medium">{emptyText || "No data yet"}</p>
          <p className="text-[13px] text-gray-300 mt-1">Share your link to start getting activity</p>
        </div>
      ) : (
        <div className="flex items-end gap-3" style={{ height: 160 }}>
          {data.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full">
              <MiniBar value={d.value} max={max} color={d.color || '#43623D'} />
              <span className="text-[11px] text-gray-400 font-medium">{d.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const RecentBooking = ({ date, time, status, service }) => (
  <div className="flex items-center gap-4 py-4 border-b border-gray-50 last:border-0">
    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm bg-gray-50 text-gray-500">
      <FiCalendar />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[14px] font-medium text-gray-900">{service || date}</p>
      <p className="text-[12px] text-gray-400">{time}</p>
    </div>
    <span className={`text-[11px] font-medium px-3 py-1 rounded-lg ${
      status === 'BOOKED' ? 'bg-green-50 text-green-600' :
      status === 'AVAILABLE' ? 'bg-blue-50 text-blue-600' :
      'bg-gray-50 text-gray-500'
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
    color: i === (data?.monthlyBookings?.length - 1) ? '#43623D' : '#43623D40',
  }));

  const weeklyData = [
    { label: 'Mon', value: 0 }, { label: 'Tue', value: 0 }, { label: 'Wed', value: 0 },
    { label: 'Thu', value: 0 }, { label: 'Fri', value: 0 }, { label: 'Sat', value: 0 }, { label: 'Sun', value: 0 },
  ].map(d => ({ ...d, color: '#43623D' }));

  if (data?.profileViews > 0) {
    const v = Math.ceil(data.profileViews / 7);
    weeklyData.forEach((d, i) => { d.value = Math.max(0, v + Math.floor((i % 3 - 1) * v * 0.3)); });
  }

  return (
    <DashboardLayout title="Analytics" subtitle="Track your profile performance">
      <ProGate feature="Analytics">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Profile Views" value={data?.profileViews || 0} loading={loading} />
        <StatCard label="Total Requests" value={data?.totalBookings || 0} loading={loading} />
        <StatCard label="Revenue" value={`$${(data?.totalRevenue || 0).toLocaleString()}`} loading={loading} />
        <StatCard label="This Month" value={data?.thisMonthRequests || data?.thisMonthBookings || 0} loading={loading} />
      </div>

      {!loading && !hasActivity && (
        <div className="rounded-2xl bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-10 mb-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-5">
            <FiShare2 className="text-xl text-gray-400" />
          </div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-2">Share your Tailsurf to get started</h3>
          <p className="text-[14px] text-gray-400 mb-6 max-w-sm mx-auto">Once you share your link, you'll see profile views, requests, and revenue here.</p>
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center bg-gray-50 rounded-xl px-4 py-2.5">
              <span className="text-[14px] font-mono text-gray-500 truncate max-w-[200px]">{profileUrl}</span>
            </div>
            <button onClick={() => navigator.clipboard.writeText(`https://${profileUrl}`)}
              className="px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-gray-900 hover:bg-gray-800 transition">
              Copy link
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        <BarChart data={weeklyData} title="Profile Views — This Week" loading={loading} emptyText="No views yet this week" />
        <BarChart data={monthlyData.length > 0 ? monthlyData : [
          { label: 'Jan', value: 0, color: '#43623D40' }, { label: 'Feb', value: 0, color: '#43623D40' },
          { label: 'Mar', value: 0, color: '#43623D40' }, { label: 'Apr', value: 0, color: '#43623D40' },
          { label: 'May', value: 0, color: '#43623D40' }, { label: 'Jun', value: 0, color: '#43623D' },
        ]} title="Requests — Last 6 Months" loading={loading} emptyText="No requests yet" />
      </div>

      <div className="rounded-2xl bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
        <h3 className="text-[15px] font-semibold text-gray-900 mb-4">Recent Requests</h3>
        {loading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center gap-4 py-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 animate-pulse" />
                <div className="flex-1 space-y-2"><div className="h-3 w-28 bg-gray-50 rounded-lg animate-pulse" /><div className="h-2 w-20 bg-gray-50 rounded-lg animate-pulse" /></div>
              </div>
            ))}
          </div>
        ) : data?.recentBookings?.length > 0 ? (
          data.recentBookings.map((b, i) => (
            <RecentBooking key={i} date={b.date} time={b.time} status={b.status} service={b.service} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-[14px] font-medium text-gray-400">No requests yet</p>
            <p className="text-[13px] text-gray-300 mt-1">When clients request you, their appointments will show up here</p>
            <Link to="/dashboard/availability">
              <button className="mt-5 px-5 py-2.5 rounded-xl text-[13px] font-medium text-gray-500 bg-white border border-gray-200 hover:border-gray-300 hover:text-gray-900 transition">
                Set your availability
              </button>
            </Link>
          </div>
        )}
      </div>
      <p className="text-gray-300 text-[11px] text-center mt-8">
        Analytics are approximate and may not reflect exact visitor counts.
      </p>
    </ProGate>
    </DashboardLayout>
  );
};

export default Analytics;
