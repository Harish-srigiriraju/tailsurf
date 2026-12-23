import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Admin";
import axios from "../../lib/axios";

const Payouts = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const res = await axios.get("/api/invoices/my-invoices");
        setInvoices(res.data || []);
      } catch (e) {
        console.error("Failed to load invoices:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  const paidInvoices = invoices.filter(inv => inv.status === "PAID");
  const lifetimeEarnings = paidInvoices.reduce((sum, inv) => sum + (parseFloat(inv.total) || 0), 0);

  const currentMonth = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
  const thisMonthEarnings = paidInvoices
    .filter(inv => {
      const d = new Date(inv.invoiceDate);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, inv) => sum + (parseFloat(inv.total) || 0), 0);

  if (loading) {
    return (
      <DashboardLayout title="Payouts">
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-3 border-[#655CBC] border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Payouts" subtitle="Track your earnings and invoice history">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
          <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Lifetime Earnings</p>
          <p className="text-[28px] font-bold text-gray-900 tracking-tight mt-1">${lifetimeEarnings.toFixed(2)}</p>
          <p className="text-[12px] text-gray-300 mt-1">{paidInvoices.length} paid invoice{paidInvoices.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6">
          <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">{currentMonth}</p>
          <p className="text-[28px] font-bold text-gray-900 tracking-tight mt-1">${thisMonthEarnings.toFixed(2)}</p>
          <p className="text-[12px] text-gray-300 mt-1">This month</p>
        </div>
      </div>

      {/* Invoice history */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-50">
          <h3 className="text-[15px] font-semibold text-gray-900">Invoice History</h3>
        </div>

        {invoices.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <span className="text-4xl mb-4 block">💰</span>
            <p className="text-sm font-semibold text-gray-900 mb-1">Your earnings will show here</p>
            <p className="text-xs text-gray-500">Once you create and send invoices to clients, they'll appear in this list.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Date</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Invoice #</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {invoices.map((inv, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-3 text-sm text-gray-600">
                      {inv.invoiceDate ? new Date(inv.invoiceDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                    </td>
                    <td className="px-6 py-3 text-sm font-medium text-gray-900">{inv.invoiceNumber || `#${inv.id}`}</td>
                    <td className="px-6 py-3 text-sm font-semibold text-gray-900">${parseFloat(inv.total || 0).toFixed(2)}</td>
                    <td className="px-6 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        inv.status === "PAID" ? "bg-green-50 text-green-600" :
                        inv.status === "SENT" ? "bg-blue-50 text-blue-600" :
                        "bg-gray-100 text-gray-500"
                      }`}>
                        {inv.status || "Draft"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Payouts;
