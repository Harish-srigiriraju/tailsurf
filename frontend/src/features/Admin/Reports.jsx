import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import axios from "../../lib/axios";
import { toastr } from "../../utils/toastr";
import { FiPlus, FiSend, FiCheck, FiX } from "react-icons/fi";

const MOOD_EMOJI = { Happy: "😊", Calm: "😌", Playful: "🤪", Anxious: "😰", Tired: "😴" };

const Field = ({ label, value, onChange, placeholder, textarea }) => (
  <div className="mb-4">
    <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">{label}</label>
    {textarea ? (
      <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition resize-none" rows={3} />
    ) : (
      <input type="text" value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition" />
    )}
  </div>
);

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-[17px] font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition"><FiX className="text-gray-400" /></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
};

const ReportForm = ({ slot, onClose, onSaved }) => {
  const [report, setReport] = useState({ notes: "", highlights: "", mood: "Happy", ate: true, drank: true, pottied: true, exercised: true });
  const [saving, setSaving] = useState(false);
  const [existing, setExisting] = useState(false);

  useEffect(() => {
    const fetchExisting = async () => {
      try {
        const res = await axios.get(`/api/visit-reports/slot/${slot.id}`);
        if (res.data?.id) { setReport(res.data); setExisting(true); }
      } catch {}
    };
    fetchExisting();
  }, [slot.id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (existing && report.id) {
        await axios.put(`/api/visit-reports/${report.id}`, report);
      } else {
        const res = await axios.post(`/api/visit-reports/slot/${slot.id}`, report);
        setReport(res.data);
        setExisting(true);
      }
      toastr.success("Report saved");
      onSaved();
    } catch { toastr.error("Couldn't save report"); }
    setSaving(false);
  };

  const handleSend = async () => {
    if (!report.id) { toastr.error("Save the report first"); return; }
    try {
      await axios.post(`/api/visit-reports/${report.id}/send`);
      toastr.success("Report sent to owner");
      setReport(r => ({ ...r, sentToOwner: true }));
      onSaved();
    } catch (err) { toastr.error(err.response?.data || "Couldn't send"); }
  };

  return (
    <div>
      <div className="bg-gray-50 rounded-xl p-3 mb-4 text-[13px] text-gray-600">
        <p><strong>{slot.serviceType || "Visit"}</strong> — {slot.startTime ? new Date(slot.startTime).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""}</p>
        {slot.client && <p className="text-gray-400 mt-0.5">Client: {slot.client.name}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { key: "ate", label: "Ate", emoji: "🍽️" },
          { key: "drank", label: "Drank water", emoji: "💧" },
          { key: "pottied", label: "Potty break", emoji: "🚽" },
          { key: "exercised", label: "Exercise", emoji: "🏃" },
        ].map(item => (
          <button key={item.key} type="button"
            onClick={() => setReport(r => ({ ...r, [item.key]: !r[item.key] }))}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-[13px] font-medium border transition ${
              report[item.key] ? 'border-green-200 bg-green-50 text-green-700' : 'border-gray-200 bg-white text-gray-400'
            }`}
          >
            <span>{item.emoji}</span>{item.label}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Mood</label>
        <div className="flex gap-2">
          {["Happy", "Calm", "Playful", "Anxious", "Tired"].map(m => (
            <button key={m} type="button" onClick={() => setReport(r => ({ ...r, mood: m }))}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition ${
                report.mood === m ? 'bg-[#43623D] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >{MOOD_EMOJI[m]} {m}</button>
          ))}
        </div>
      </div>

      <Field label="Highlights" value={report.highlights} onChange={v => setReport(r => ({ ...r, highlights: v }))} textarea placeholder="What went well? Any fun moments?" />
      <Field label="Notes" value={report.notes} onChange={v => setReport(r => ({ ...r, notes: v }))} textarea placeholder="Anything the owner should know..." />

      <div className="flex gap-3 mt-4">
        <button onClick={handleSave} disabled={saving}
          className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] disabled:bg-gray-300 transition">
          {saving ? "Saving..." : existing ? "Update report" : "Save report"}
        </button>
        {report.id && (
          <button onClick={handleSend} disabled={report.sentToOwner}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-semibold transition flex items-center gap-1.5 ${
              report.sentToOwner ? 'text-green-600 bg-green-50' : 'text-[#655CBC] bg-purple-50 hover:bg-purple-100'
            }`}>
            {report.sentToOwner ? <><FiCheck className="text-[11px]" />Sent</> : <><FiSend className="text-[11px]" />Send to owner</>}
          </button>
        )}
      </div>
    </div>
  );
};

const Reports = () => {
  const userId = sessionStorage.getItem("userId");
  const [reports, setReports] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportSlot, setReportSlot] = useState(null);
  const [tab, setTab] = useState("pending");

  const fetchData = async () => {
    try {
      const [reportsRes, slotsRes] = await Promise.all([
        axios.get("/api/visit-reports"),
        axios.get(`/api/schedule/user/${userId}`)
      ]);

      setReports(reportsRes.data || []);

      const slots = slotsRes.data || [];
      const now = new Date();
      const reportedSlotIds = new Set((reportsRes.data || []).map(r => r.slotId));
      const pending = slots.filter(s =>
        s.status === "APPOINTED" &&
        s.clientId &&
        new Date(s.endTime) < now &&
        !reportedSlotIds.has(s.id)
      ).sort((a, b) => new Date(b.startTime) - new Date(a.startTime));

      setPendingBookings(pending);
    } catch {}
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchData(); }, [userId]);

  if (loading) {
    return (
      <DashboardLayout title="Report Cards" subtitle="Log visit details and send report cards to pet owners">
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-[3px] border-[#43623D] border-t-transparent rounded-full animate-spin" /></div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Report Cards" subtitle="Log visit details and send report cards to pet owners">
      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
        {[
          { id: "pending", label: `Needs report (${pendingBookings.length})` },
          { id: "sent", label: `Sent (${reports.filter(r => r.sentToOwner).length})` },
          { id: "all", label: `All (${reports.length})` },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-[13px] font-medium transition ${
              tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >{t.label}</button>
        ))}
      </div>

      {/* Pending — bookings needing reports */}
      {tab === "pending" && (
        pendingBookings.length === 0 ? (
          <div className="bg-gray-50 rounded-2xl py-16 text-center">
            <p className="text-[36px] mb-3">📋</p>
            <p className="text-[16px] font-medium text-gray-500">All caught up!</p>
            <p className="text-[13px] text-gray-400 mt-1">No visits need a report card right now</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingBookings.map(slot => (
              <div key={slot.id} className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-5 flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-semibold text-gray-900">
                    {slot.serviceType || "Visit"} — {slot.startTime ? new Date(slot.startTime).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : ""}
                  </p>
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    {slot.startTime ? new Date(slot.startTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : ""}
                  </p>
                </div>
                <button onClick={() => setReportSlot(slot)}
                  className="px-4 py-2 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] transition flex items-center gap-1.5">
                  <FiPlus className="text-[11px]" />Write report
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {/* Sent reports */}
      {tab === "sent" && (
        <div className="space-y-3">
          {reports.filter(r => r.sentToOwner).length === 0 ? (
            <div className="bg-gray-50 rounded-2xl py-16 text-center">
              <p className="text-[36px] mb-3">📬</p>
              <p className="text-[16px] font-medium text-gray-500">No reports sent yet</p>
              <p className="text-[13px] text-gray-400 mt-1">Write a report card after a visit and send it to the pet owner</p>
            </div>
          ) : (
            reports.filter(r => r.sentToOwner).map(r => (
              <ReportCard key={r.id} report={r} />
            ))
          )}
        </div>
      )}

      {/* All reports */}
      {tab === "all" && (
        <div className="space-y-3">
          {reports.length === 0 ? (
            <div className="bg-gray-50 rounded-2xl py-16 text-center">
              <p className="text-[36px] mb-3">📋</p>
              <p className="text-[16px] font-medium text-gray-500">No report cards yet</p>
              <p className="text-[13px] text-gray-400 mt-1">Complete a visit to start writing report cards</p>
            </div>
          ) : (
            reports.map(r => <ReportCard key={r.id} report={r} />)
          )}
        </div>
      )}

      {/* Report form modal */}
      <Modal open={!!reportSlot} onClose={() => setReportSlot(null)} title="Write Report Card">
        {reportSlot && <ReportForm slot={reportSlot} onClose={() => setReportSlot(null)} onSaved={() => { setReportSlot(null); fetchData(); }} />}
      </Modal>
    </DashboardLayout>
  );
};

const ReportCard = ({ report }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-5">
    <div className="flex items-center justify-between mb-3">
      <div>
        <p className="text-[14px] font-semibold text-gray-900">
          {report.createdAt ? new Date(report.createdAt).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) : ""}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {report.mood && <span className="px-2 py-0.5 rounded-lg bg-gray-50 text-[12px]">{MOOD_EMOJI[report.mood]} {report.mood}</span>}
        {report.sentToOwner ? (
          <span className="px-2 py-0.5 rounded-lg bg-green-50 text-green-600 text-[11px] font-semibold flex items-center gap-1"><FiCheck className="text-[9px]" />Sent</span>
        ) : (
          <span className="px-2 py-0.5 rounded-lg bg-yellow-50 text-yellow-700 text-[11px] font-semibold">Draft</span>
        )}
      </div>
    </div>

    <div className="flex gap-3 mb-3">
      {[
        { key: "ate", label: "Ate", emoji: "🍽️" },
        { key: "drank", label: "Water", emoji: "💧" },
        { key: "pottied", label: "Potty", emoji: "🚽" },
        { key: "exercised", label: "Exercise", emoji: "🏃" },
      ].map(item => (
        <span key={item.key} className={`text-[11px] px-2 py-0.5 rounded ${report[item.key] ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
          {item.emoji} {report[item.key] ? "Yes" : "No"}
        </span>
      ))}
    </div>

    {report.highlights && <p className="text-[13px] text-gray-700 mb-1"><span className="font-medium">Highlights:</span> {report.highlights}</p>}
    {report.notes && <p className="text-[13px] text-gray-500">{report.notes}</p>}
  </div>
);

export default Reports;
