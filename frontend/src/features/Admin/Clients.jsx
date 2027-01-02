import React, { useEffect, useState, useMemo } from "react";
import { DashboardLayout } from "./Admin";
import axios from "../../lib/axios";
import { toastr } from "../../utils/toastr";
import { FiSearch, FiPlus, FiChevronRight, FiPhone, FiMail, FiMapPin, FiEdit2, FiTrash2, FiAlertCircle, FiX, FiPrinter } from "react-icons/fi";

const SPECIES_EMOJI = { Dog: "🐕", Cat: "🐈", Bird: "🐦", Rabbit: "🐇", Fish: "🐟", Reptile: "🦎", Hamster: "🐹", "Guinea Pig": "🐹" };
const getSpeciesEmoji = (s) => SPECIES_EMOJI[s] || "🐾";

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

const Field = ({ label, value, onChange, type = "text", placeholder, textarea, required }) => (
  <div className="mb-4">
    <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">{label}{required && <span className="text-red-400"> *</span>}</label>
    {textarea ? (
      <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition resize-none" rows={3} />
    ) : (
      <input type={type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition" />
    )}
  </div>
);

const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-3 cursor-pointer mb-3">
    <button type="button" onClick={() => onChange(!checked)}
      className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 ${checked ? 'bg-[#43623D]' : 'bg-gray-300'}`} style={{ width: 40, height: 22 }}>
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-[18px]' : ''}`} style={{ width: 18, height: 18 }} />
    </button>
    <span className="text-[13px] text-gray-700">{label}</span>
  </label>
);

const ClientForm = ({ client, onSave, onCancel, saving }) => {
  const [form, setForm] = useState({
    name: "", email: "", contactNumber: "", address: "",
    emergencyContactName: "", emergencyContactPhone: "",
    accessNotes: "", internalNotes: "", ...client
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form); }}>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Name" value={form.name} onChange={v => set("name", v)} placeholder="Sarah Williams" required />
        <Field label="Email" value={form.email} onChange={v => set("email", v)} type="email" placeholder="sarah@email.com" />
        <Field label="Phone" value={form.contactNumber} onChange={v => set("contactNumber", v)} placeholder="(555) 123-4567" />
        <Field label="Address" value={form.address} onChange={v => set("address", v)} placeholder="123 Main St, Spring, TX" />
      </div>
      <div className="border-t border-gray-100 pt-4 mt-2">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Emergency Contact</p>
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Name" value={form.emergencyContactName} onChange={v => set("emergencyContactName", v)} placeholder="Emergency contact name" />
          <Field label="Phone" value={form.emergencyContactPhone} onChange={v => set("emergencyContactPhone", v)} placeholder="(555) 999-0000" />
        </div>
      </div>
      <Field label="Access Notes" value={form.accessNotes} onChange={v => set("accessNotes", v)} textarea placeholder="Door code, key location, gate info..." />
      <Field label="Internal Notes" value={form.internalNotes} onChange={v => set("internalNotes", v)} textarea placeholder="Private notes only you can see..." />
      <div className="flex gap-3 mt-2">
        <button type="submit" disabled={saving || !form.name?.trim()} className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] disabled:bg-gray-300 transition">{saving ? "Saving..." : "Save client"}</button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-xl text-[13px] font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition">Cancel</button>
      </div>
    </form>
  );
};

const PetForm = ({ pet, onSave, onCancel, saving }) => {
  const [form, setForm] = useState({
    name: "", species: "Dog", breed: "", weight: "", gender: "",
    spayedNeutered: false,
    vetName: "", vetPhone: "",
    medications: "", allergies: "", feedingSchedule: "", specialNotes: "", behaviorNotes: "",
    friendlyWithDogs: null, friendlyWithCats: null, friendlyWithChildren: null, ...pet,
    dateOfBirth: pet?.dateOfBirth ?? "",
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <form onSubmit={e => { e.preventDefault(); onSave({ ...form, dateOfBirth: form.dateOfBirth || null }); }}>
      <div className="grid grid-cols-2 gap-x-4">
        <Field label="Pet Name" value={form.name} onChange={v => set("name", v)} placeholder="Max" required />
        <div className="mb-4">
          <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Species<span className="text-red-400"> *</span></label>
          <select value={form.species} onChange={e => set("species", e.target.value)}
            className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] outline-none transition bg-white">
            {["Dog", "Cat", "Bird", "Rabbit", "Fish", "Reptile", "Hamster", "Guinea Pig", "Other"].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <Field label="Breed" value={form.breed} onChange={v => set("breed", v)} placeholder="Golden Retriever" />
        <Field label="Weight" value={form.weight} onChange={v => set("weight", v)} placeholder="45 lbs" />
        <div className="mb-4">
          <label className="block text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Gender</label>
          <select value={form.gender || ""} onChange={e => set("gender", e.target.value)}
            className="w-full px-3 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] outline-none transition bg-white">
            <option value="">Not specified</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <Field label="Date of Birth" value={form.dateOfBirth} onChange={v => set("dateOfBirth", v)} type="date" />
      </div>
      <Toggle label="Spayed / Neutered" checked={form.spayedNeutered || false} onChange={v => set("spayedNeutered", v)} />

      <div className="border-t border-gray-100 pt-4 mt-2 mb-2">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Veterinarian</p>
        <div className="grid grid-cols-2 gap-x-4">
          <Field label="Vet Name" value={form.vetName} onChange={v => set("vetName", v)} placeholder="Dr. Smith, Spring Animal Clinic" />
          <Field label="Vet Phone" value={form.vetPhone} onChange={v => set("vetPhone", v)} placeholder="(555) 555-5555" />
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4 mt-2 mb-2">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Health & Care</p>
        <Field label="Medications" value={form.medications} onChange={v => set("medications", v)} textarea placeholder="Medication name, dosage, schedule..." />
        <Field label="Allergies" value={form.allergies} onChange={v => set("allergies", v)} textarea placeholder="Any known allergies..." />
        <Field label="Feeding Schedule" value={form.feedingSchedule} onChange={v => set("feedingSchedule", v)} textarea placeholder="What food, how much, how often..." />
      </div>

      <div className="border-t border-gray-100 pt-4 mt-2 mb-2">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Behavior</p>
        <Toggle label="Friendly with dogs" checked={form.friendlyWithDogs || false} onChange={v => set("friendlyWithDogs", v)} />
        <Toggle label="Friendly with cats" checked={form.friendlyWithCats || false} onChange={v => set("friendlyWithCats", v)} />
        <Toggle label="Friendly with children" checked={form.friendlyWithChildren || false} onChange={v => set("friendlyWithChildren", v)} />
        <Field label="Behavior Notes" value={form.behaviorNotes} onChange={v => set("behaviorNotes", v)} textarea placeholder="Leash behavior, reactivity, fears..." />
      </div>

      <Field label="Special Notes" value={form.specialNotes} onChange={v => set("specialNotes", v)} textarea placeholder="Anything else to know about this pet..." />

      <div className="flex gap-3 mt-2">
        <button type="submit" disabled={saving || !form.name?.trim()} className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] disabled:bg-gray-300 transition">{saving ? "Saving..." : "Save pet"}</button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-xl text-[13px] font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition">Cancel</button>
      </div>
    </form>
  );
};

const EmergencyCard = ({ pet, client, onClose }) => {
  const handlePrint = () => window.print();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-[17px] font-semibold text-gray-900">Emergency Care Card</h3>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="p-1.5 rounded-lg hover:bg-gray-100 transition" title="Print"><FiPrinter className="text-gray-500" /></button>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition"><FiX className="text-gray-400" /></button>
          </div>
        </div>
        <div className="px-6 py-5 print:px-2" id="emergency-card">
          <div className="border-2 border-red-200 rounded-xl p-5 bg-red-50/30">
            <div className="flex items-center gap-2 mb-4">
              <FiAlertCircle className="text-red-500" />
              <h4 className="text-[15px] font-bold text-red-700">EMERGENCY CARE CARD</h4>
            </div>
            <div className="space-y-3 text-[13px]">
              <div className="bg-white rounded-lg p-3">
                <p className="font-bold text-gray-900 text-[15px] mb-1">{getSpeciesEmoji(pet?.species)} {pet?.name}</p>
                <p className="text-gray-500">{[pet?.species, pet?.breed, pet?.weight, pet?.gender].filter(Boolean).join(" · ")}</p>
                {pet?.dateOfBirth && <p className="text-gray-400 text-[11px] mt-1">DOB: {pet.dateOfBirth}</p>}
              </div>
              {(pet?.medications || pet?.allergies) && (
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-700 mb-1">Medical</p>
                  {pet?.medications && <p className="text-gray-600"><span className="font-medium">Medications:</span> {pet.medications}</p>}
                  {pet?.allergies && <p className="text-gray-600 mt-1"><span className="font-medium">Allergies:</span> {pet.allergies}</p>}
                </div>
              )}
              {pet?.feedingSchedule && (
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-700 mb-1">Feeding</p>
                  <p className="text-gray-600">{pet.feedingSchedule}</p>
                </div>
              )}
              {(pet?.vetName || pet?.vetPhone) && (
                <div className="bg-white rounded-lg p-3">
                  <p className="font-semibold text-gray-700 mb-1">Veterinarian</p>
                  {pet?.vetName && <p className="text-gray-600">{pet.vetName}</p>}
                  {pet?.vetPhone && <p className="text-gray-600">{pet.vetPhone}</p>}
                </div>
              )}
              <div className="bg-white rounded-lg p-3">
                <p className="font-semibold text-gray-700 mb-1">Owner</p>
                <p className="text-gray-600">{client?.name}</p>
                {client?.contactNumber && <p className="text-gray-600">{client.contactNumber}</p>}
                {client?.email && <p className="text-gray-600">{client.email}</p>}
              </div>
              {(client?.emergencyContactName || client?.emergencyContactPhone) && (
                <div className="bg-white rounded-lg p-3 border border-red-100">
                  <p className="font-semibold text-red-700 mb-1">Emergency Contact</p>
                  {client?.emergencyContactName && <p className="text-gray-600">{client.emergencyContactName}</p>}
                  {client?.emergencyContactPhone && <p className="text-gray-600">{client.emergencyContactPhone}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VaccinationSection = ({ clientId, petId }) => {
  const [vaxes, setVaxes] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ vaccineName: "", dateGiven: "", dueDate: "", notes: "" });
  const [saving, setSaving] = useState(false);

  const fetchVax = async () => {
    try {
      const res = await axios.get(`/api/clients/${clientId}/pets/${petId}/vaccinations`);
      setVaxes(res.data || []);
    } catch {}
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchVax(); }, [clientId, petId]);

  const handleSave = async () => {
    if (!form.vaccineName.trim()) return;
    setSaving(true);
    try {
      await axios.post(`/api/clients/${clientId}/pets/${petId}/vaccinations`, {
        ...form, dateGiven: form.dateGiven || null, dueDate: form.dueDate || null
      });
      setForm({ vaccineName: "", dateGiven: "", dueDate: "", notes: "" });
      setShowAdd(false);
      fetchVax();
    } catch { toastr.error("Couldn't save vaccination"); }
    setSaving(false);
  };

  const handleDelete = async (vaxId) => {
    try {
      await axios.delete(`/api/clients/${clientId}/pets/${petId}/vaccinations/${vaxId}`);
      fetchVax();
    } catch { toastr.error("Couldn't delete vaccination"); }
  };

  const handleToggleVerified = async (vax) => {
    try {
      await axios.put(`/api/clients/${clientId}/pets/${petId}/vaccinations/${vax.id}`, { verified: !vax.verified });
      fetchVax();
    } catch { toastr.error("Couldn't update vaccination"); }
  };

  const isOverdue = (dueDate) => dueDate && new Date(dueDate) < new Date();
  const isDueSoon = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const now = new Date();
    const diff = (due - now) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 30;
  };

  return (
    <div className="mt-3 pt-3 border-t border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Vaccinations</p>
        <button onClick={() => setShowAdd(!showAdd)} className="text-[11px] text-[#43623D] font-medium hover:underline">
          {showAdd ? "Cancel" : "+ Add"}
        </button>
      </div>
      {showAdd && (
        <div className="bg-gray-50 rounded-lg p-3 mb-2 space-y-2">
          <input type="text" value={form.vaccineName} onChange={e => setForm(f => ({ ...f, vaccineName: e.target.value }))}
            placeholder="Vaccine name (e.g. Rabies, DHPP)" className="w-full px-2.5 py-1.5 text-[12px] border border-gray-200 rounded-lg outline-none focus:border-[#655CBC]" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-gray-400">Date given</label>
              <input type="date" value={form.dateGiven} onChange={e => setForm(f => ({ ...f, dateGiven: e.target.value }))}
                className="w-full px-2.5 py-1.5 text-[12px] border border-gray-200 rounded-lg outline-none" />
            </div>
            <div>
              <label className="text-[10px] text-gray-400">Due date</label>
              <input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))}
                className="w-full px-2.5 py-1.5 text-[12px] border border-gray-200 rounded-lg outline-none" />
            </div>
          </div>
          <button onClick={handleSave} disabled={saving || !form.vaccineName.trim()}
            className="w-full py-1.5 text-[11px] font-semibold text-white bg-[#43623D] rounded-lg disabled:bg-gray-300">
            {saving ? "Saving..." : "Add vaccination"}
          </button>
        </div>
      )}
      {vaxes.length === 0 && !showAdd && (
        <p className="text-[11px] text-gray-400 italic">No vaccination records</p>
      )}
      {vaxes.map(v => (
        <div key={v.id} className="flex items-center gap-2 py-1.5 group">
          <button onClick={() => handleToggleVerified(v)} className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center ${v.verified ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300'}`}>
            {v.verified && <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>}
          </button>
          <div className="flex-1 min-w-0">
            <span className="text-[12px] text-gray-700 font-medium">{v.vaccineName}</span>
            {v.dateGiven && <span className="text-[10px] text-gray-400 ml-2">{new Date(v.dateGiven).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>}
            {isOverdue(v.dueDate) && <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold text-red-600 bg-red-50">OVERDUE</span>}
            {isDueSoon(v.dueDate) && !isOverdue(v.dueDate) && <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold text-yellow-700 bg-yellow-50">DUE SOON</span>}
            {v.verified && <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-bold text-green-600 bg-green-50">VERIFIED</span>}
          </div>
          <button onClick={() => handleDelete(v.id)} className="opacity-0 group-hover:opacity-100 transition p-1">
            <FiX className="text-gray-300 text-[10px]" />
          </button>
        </div>
      ))}
    </div>
  );
};

const ClientCard = ({ client, onClick }) => {
  const pets = client.pets || [];
  return (
    <button onClick={onClick} className="w-full text-left bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 p-5 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#43623D]/10 flex items-center justify-center text-[#43623D] text-[15px] font-bold">
            {(client.name || "?").charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="text-[15px] font-semibold text-gray-900">{client.name}</h4>
            {client.address && <p className="text-[12px] text-gray-400 mt-0.5 flex items-center gap-1"><FiMapPin className="text-[10px]" />{client.address}</p>}
          </div>
        </div>
        <FiChevronRight className="text-gray-300 group-hover:text-gray-500 transition mt-2" />
      </div>

      {pets.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {pets.map(p => (
            <span key={p.id} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-50 text-[12px] text-gray-600">
              {getSpeciesEmoji(p.species)} {p.name}
              {p.breed && <span className="text-gray-400">· {p.breed}</span>}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-[11px] text-gray-400">
        {client.bookingCount > 0 && <span>{client.bookingCount} booking{client.bookingCount !== 1 ? "s" : ""}</span>}
        {client.lastBooking && <span>Last: {new Date(client.lastBooking).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>}
        {client.email && <span className="flex items-center gap-1"><FiMail className="text-[10px]" />{client.email}</span>}
      </div>
    </button>
  );
};

const ClientDetail = ({ clientId, onBack, onRefresh }) => {
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditClient, setShowEditClient] = useState(false);
  const [showAddPet, setShowAddPet] = useState(false);
  const [editingPet, setEditingPet] = useState(null);
  const [emergencyPet, setEmergencyPet] = useState(null);
  const [saving, setSaving] = useState(false);
  const [reportSlot, setReportSlot] = useState(null);
  const [reportData, setReportData] = useState(null);
  const [reportSaving, setReportSaving] = useState(false);

  const fetchClient = async () => {
    try {
      const res = await axios.get(`/api/clients/${clientId}`);
      setClient(res.data);
    } catch { toastr.error("Couldn't load client"); }
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchClient(); }, [clientId]);

  const handleSaveClient = async (form) => {
    setSaving(true);
    try {
      await axios.put(`/api/clients/${clientId}`, form);
      toastr.success("Client updated");
      setShowEditClient(false);
      fetchClient();
      onRefresh();
    } catch { toastr.error("Couldn't save client"); }
    setSaving(false);
  };

  const handleSavePet = async (form) => {
    setSaving(true);
    try {
      if (editingPet?.id) {
        await axios.put(`/api/clients/${clientId}/pets/${editingPet.id}`, form);
        toastr.success("Pet updated");
      } else {
        await axios.post(`/api/clients/${clientId}/pets`, form);
        toastr.success("Pet added");
      }
      setShowAddPet(false);
      setEditingPet(null);
      fetchClient();
    } catch { toastr.error("Couldn't save pet"); }
    setSaving(false);
  };

  const handleArchivePet = async (petId, petName) => {
    if (!window.confirm(`Remove ${petName} from this client?`)) return;
    try {
      await axios.delete(`/api/clients/${clientId}/pets/${petId}`);
      toastr.success("Pet removed");
      fetchClient();
    } catch { toastr.error("Couldn't remove pet"); }
  };

  const handleArchiveClient = async () => {
    if (!window.confirm(`Archive ${client.name}? Their booking history will be preserved.`)) return;
    try {
      await axios.delete(`/api/clients/${clientId}`);
      toastr.success("Client archived");
      onBack();
      onRefresh();
    } catch { toastr.error("Couldn't archive client"); }
  };

  const openReport = async (booking) => {
    setReportSlot(booking);
    try {
      const res = await axios.get(`/api/visit-reports/slot/${booking.id}`);
      setReportData(res.data || { notes: "", highlights: "", mood: "Happy", ate: true, drank: true, pottied: true, exercised: true });
    } catch {
      setReportData({ notes: "", highlights: "", mood: "Happy", ate: true, drank: true, pottied: true, exercised: true });
    }
  };

  const saveReport = async () => {
    if (!reportSlot) return;
    setReportSaving(true);
    try {
      if (reportData.id) {
        await axios.put(`/api/visit-reports/${reportData.id}`, reportData);
        toastr.success("Report updated");
      } else {
        const res = await axios.post(`/api/visit-reports/slot/${reportSlot.id}`, reportData);
        setReportData(res.data);
        toastr.success("Report saved");
      }
    } catch { toastr.error("Couldn't save report"); }
    setReportSaving(false);
  };

  const sendReport = async () => {
    if (!reportData?.id) { toastr.error("Save the report first"); return; }
    try {
      await axios.post(`/api/visit-reports/${reportData.id}/send`);
      toastr.success("Report sent to " + client.name);
      setReportData(d => ({ ...d, sentToOwner: true }));
    } catch (err) { toastr.error(err.response?.data || "Couldn't send report"); }
  };

  if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-[3px] border-[#43623D] border-t-transparent rounded-full animate-spin" /></div>;
  if (!client) return <p className="text-gray-500 text-center py-10">Client not found</p>;

  const pets = client.pets || [];
  const bookings = client.bookings || [];

  return (
    <div>
      <button onClick={onBack} className="text-[13px] text-gray-400 hover:text-gray-700 transition mb-6 flex items-center gap-1">← Back to clients</button>

      {/* Client header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#43623D]/10 flex items-center justify-center text-[#43623D] text-[22px] font-bold">
              {(client.name || "?").charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-[22px] font-bold text-gray-900">{client.name}</h2>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-[13px] text-gray-500">
                {client.email && <span className="flex items-center gap-1"><FiMail className="text-[11px]" />{client.email}</span>}
                {client.contactNumber && <span className="flex items-center gap-1"><FiPhone className="text-[11px]" />{client.contactNumber}</span>}
                {client.address && <span className="flex items-center gap-1"><FiMapPin className="text-[11px]" />{client.address}</span>}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowEditClient(true)} className="px-3 py-2 rounded-xl text-[12px] font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 transition flex items-center gap-1.5"><FiEdit2 className="text-[11px]" />Edit</button>
            <button onClick={handleArchiveClient} className="px-3 py-2 rounded-xl text-[12px] font-medium text-red-500 bg-red-50 hover:bg-red-100 transition flex items-center gap-1.5"><FiTrash2 className="text-[11px]" />Archive</button>
          </div>
        </div>

        {/* Extra info */}
        {(client.emergencyContactName || client.accessNotes || client.internalNotes) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100">
            {(client.emergencyContactName || client.emergencyContactPhone) && (
              <div className="bg-red-50/50 rounded-xl p-3">
                <p className="text-[11px] font-semibold text-red-600 uppercase mb-1">Emergency Contact</p>
                <p className="text-[13px] text-gray-700">{client.emergencyContactName}</p>
                {client.emergencyContactPhone && <p className="text-[12px] text-gray-500">{client.emergencyContactPhone}</p>}
              </div>
            )}
            {client.accessNotes && (
              <div className="bg-blue-50/50 rounded-xl p-3">
                <p className="text-[11px] font-semibold text-blue-600 uppercase mb-1">Access Notes</p>
                <p className="text-[13px] text-gray-700 whitespace-pre-wrap">{client.accessNotes}</p>
              </div>
            )}
            {client.internalNotes && (
              <div className="bg-yellow-50/50 rounded-xl p-3">
                <p className="text-[11px] font-semibold text-yellow-700 uppercase mb-1">Internal Notes</p>
                <p className="text-[13px] text-gray-700 whitespace-pre-wrap">{client.internalNotes}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pets */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-gray-900">Pets ({pets.length})</h3>
        <button onClick={() => { setEditingPet(null); setShowAddPet(true); }} className="px-3 py-2 rounded-xl text-[12px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] transition flex items-center gap-1.5"><FiPlus className="text-[11px]" />Add pet</button>
      </div>

      {pets.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl py-10 text-center mb-6">
          <p className="text-[28px] mb-2">🐾</p>
          <p className="text-[14px] font-medium text-gray-500">No pets yet</p>
          <p className="text-[12px] text-gray-400 mt-1">Add their pets to keep track of care details</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {pets.map(pet => (
            <div key={pet.id} className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8945A]/10 flex items-center justify-center text-[20px]">
                    {getSpeciesEmoji(pet.species)}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-semibold text-gray-900">{pet.name}</h4>
                    <p className="text-[12px] text-gray-400">{[pet.species, pet.breed, pet.weight, pet.gender].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setEmergencyPet(pet)} className="p-1.5 rounded-lg hover:bg-red-50 transition" title="Emergency card"><FiAlertCircle className="text-red-400 text-[13px]" /></button>
                  <button onClick={() => { setEditingPet(pet); setShowAddPet(true); }} className="p-1.5 rounded-lg hover:bg-gray-100 transition" title="Edit"><FiEdit2 className="text-gray-400 text-[13px]" /></button>
                  <button onClick={() => handleArchivePet(pet.id, pet.name)} className="p-1.5 rounded-lg hover:bg-red-50 transition" title="Remove"><FiTrash2 className="text-gray-300 text-[13px]" /></button>
                </div>
              </div>
              <div className="space-y-1.5 text-[12px]">
                {pet.vetName && <p className="text-gray-500"><span className="font-medium text-gray-600">Vet:</span> {pet.vetName} {pet.vetPhone && `· ${pet.vetPhone}`}</p>}
                {pet.medications && <p className="text-gray-500"><span className="font-medium text-gray-600">Meds:</span> {pet.medications}</p>}
                {pet.allergies && <p className="text-red-500"><span className="font-medium">Allergies:</span> {pet.allergies}</p>}
                {pet.feedingSchedule && <p className="text-gray-500"><span className="font-medium text-gray-600">Feeding:</span> {pet.feedingSchedule}</p>}
                {(pet.friendlyWithDogs || pet.friendlyWithCats || pet.friendlyWithChildren) && (
                  <div className="flex gap-2 mt-1">
                    {pet.friendlyWithDogs && <span className="px-2 py-0.5 rounded bg-green-50 text-green-600 text-[11px]">🐕 Dog-friendly</span>}
                    {pet.friendlyWithCats && <span className="px-2 py-0.5 rounded bg-green-50 text-green-600 text-[11px]">🐈 Cat-friendly</span>}
                    {pet.friendlyWithChildren && <span className="px-2 py-0.5 rounded bg-green-50 text-green-600 text-[11px]">👶 Kid-friendly</span>}
                  </div>
                )}
              </div>
              <VaccinationSection clientId={clientId} petId={pet.id} />
            </div>
          ))}
        </div>
      )}

      {/* Booking history */}
      <h3 className="text-[15px] font-semibold text-gray-900 mb-4">Booking History ({bookings.length})</h3>
      {bookings.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl py-8 text-center">
          <p className="text-[14px] text-gray-500">No bookings yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase">Date</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase">Service</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase">Status</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase">Report</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id} className="border-b border-gray-50 last:border-0">
                  <td className="px-5 py-3 text-[13px] text-gray-700">
                    {b.startTime ? new Date(b.startTime).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : "—"}
                    {b.startTime && <span className="text-gray-400 ml-2">{new Date(b.startTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</span>}
                  </td>
                  <td className="px-5 py-3 text-[13px] text-gray-700">{b.serviceType || "—"}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      b.status === "APPOINTED" ? "bg-green-50 text-green-600" :
                      b.status === "CANCELLED" ? "bg-red-50 text-red-500" :
                      "bg-gray-100 text-gray-500"
                    }`}>{b.status || "—"}</span>
                  </td>
                  <td className="px-5 py-3">
                    {b.status === "APPOINTED" && (
                      <button onClick={() => openReport(b)} className="text-[11px] font-medium text-[#655CBC] hover:underline">
                        Write report
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modals */}
      <Modal open={showEditClient} onClose={() => setShowEditClient(false)} title="Edit Client">
        <ClientForm client={client} onSave={handleSaveClient} onCancel={() => setShowEditClient(false)} saving={saving} />
      </Modal>

      <Modal open={showAddPet} onClose={() => { setShowAddPet(false); setEditingPet(null); }} title={editingPet?.id ? `Edit ${editingPet.name}` : "Add Pet"}>
        <PetForm pet={editingPet || {}} onSave={handleSavePet} onCancel={() => { setShowAddPet(false); setEditingPet(null); }} saving={saving} />
      </Modal>

      {emergencyPet && <EmergencyCard pet={emergencyPet} client={client} onClose={() => setEmergencyPet(null)} />}

      {/* Visit Report Modal */}
      <Modal open={!!reportSlot} onClose={() => { setReportSlot(null); setReportData(null); }} title={`Visit Report — ${reportSlot?.serviceType || "Visit"}`}>
        {reportData && (
          <div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { key: "ate", label: "Ate", emoji: "🍽️" },
                { key: "drank", label: "Drank water", emoji: "💧" },
                { key: "pottied", label: "Potty break", emoji: "🚽" },
                { key: "exercised", label: "Exercise", emoji: "🏃" },
              ].map(item => (
                <button key={item.key} type="button"
                  onClick={() => setReportData(d => ({ ...d, [item.key]: !d[item.key] }))}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-[13px] font-medium border transition ${
                    reportData[item.key] ? 'border-green-200 bg-green-50 text-green-700' : 'border-gray-200 bg-white text-gray-400'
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
                  <button key={m} type="button" onClick={() => setReportData(d => ({ ...d, mood: m }))}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition ${
                      reportData.mood === m ? 'bg-[#43623D] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >{m}</button>
                ))}
              </div>
            </div>

            <Field label="Highlights" value={reportData.highlights} onChange={v => setReportData(d => ({ ...d, highlights: v }))} textarea placeholder="What went well? Any fun moments?" />
            <Field label="Notes" value={reportData.notes} onChange={v => setReportData(d => ({ ...d, notes: v }))} textarea placeholder="Anything the owner should know..." />

            <div className="flex gap-3 mt-4">
              <button onClick={saveReport} disabled={reportSaving}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] disabled:bg-gray-300 transition">
                {reportSaving ? "Saving..." : reportData.id ? "Update report" : "Save report"}
              </button>
              {reportData.id && (
                <button onClick={sendReport} disabled={reportData.sentToOwner}
                  className={`px-5 py-2.5 rounded-xl text-[13px] font-semibold transition ${
                    reportData.sentToOwner
                      ? 'text-green-600 bg-green-50 cursor-default'
                      : 'text-[#655CBC] bg-purple-50 hover:bg-purple-100'
                  }`}>
                  {reportData.sentToOwner ? "Sent ✓" : "Send to owner"}
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAddClient, setShowAddClient] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchClients = async () => {
    try {
      const res = await axios.get("/api/clients");
      setClients(res.data);
    } catch { toastr.error("Couldn't load clients"); }
    setLoading(false);
  };

  useEffect(() => { fetchClients(); }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return clients;
    const q = search.toLowerCase();
    return clients.filter(c =>
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.pets?.some(p => p.name?.toLowerCase().includes(q))
    );
  }, [clients, search]);

  const handleAddClient = async (form) => {
    setSaving(true);
    try {
      const res = await axios.post("/api/clients", form);
      toastr.success("Client added");
      setShowAddClient(false);
      setSelectedClient(res.data.id);
      fetchClients();
    } catch (err) {
      toastr.error(err.response?.data || "Couldn't add client");
    }
    setSaving(false);
  };

  if (selectedClient) {
    return (
      <DashboardLayout title="Clients" subtitle="Manage your pet owners and their pets">
        <ClientDetail clientId={selectedClient} onBack={() => setSelectedClient(null)} onRefresh={fetchClients} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Clients" subtitle="Manage your pet owners and their pets">
      {/* Header actions */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[14px]" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients or pets..."
            className="w-full pl-10 pr-4 py-2.5 text-[14px] border border-gray-200 rounded-xl focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition" />
        </div>
        <button onClick={() => setShowAddClient(true)} className="px-4 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] transition flex items-center gap-2 flex-shrink-0">
          <FiPlus className="text-[13px]" />Add client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-[22px] font-bold text-gray-900">{clients.length}</p>
          <p className="text-[11px] text-gray-400 font-medium mt-1">Total Clients</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-[22px] font-bold text-gray-900">{clients.reduce((sum, c) => sum + (c.petCount || 0), 0)}</p>
          <p className="text-[11px] text-gray-400 font-medium mt-1">Total Pets</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-[22px] font-bold text-gray-900">{clients.reduce((sum, c) => sum + (c.bookingCount || 0), 0)}</p>
          <p className="text-[11px] text-gray-400 font-medium mt-1">Total Bookings</p>
        </div>
      </div>

      {/* Client list */}
      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-[3px] border-[#43623D] border-t-transparent rounded-full animate-spin" /></div>
      ) : filtered.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl py-16 text-center">
          <p className="text-[36px] mb-3">🐾</p>
          <p className="text-[16px] font-medium text-gray-500 mb-2">{search ? "No clients found" : "No clients yet"}</p>
          <p className="text-[13px] text-gray-400 mb-5">{search ? "Try a different search" : "Clients are added automatically when someone books with you, or you can add them manually."}</p>
          {!search && (
            <button onClick={() => setShowAddClient(true)} className="px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white bg-[#43623D] hover:bg-[#3a5535] transition">
              Add your first client
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(c => <ClientCard key={c.id} client={c} onClick={() => setSelectedClient(c.id)} />)}
        </div>
      )}

      {/* Add client modal */}
      <Modal open={showAddClient} onClose={() => setShowAddClient(false)} title="Add Client">
        <ClientForm client={{}} onSave={handleAddClient} onCancel={() => setShowAddClient(false)} saving={saving} />
      </Modal>
    </DashboardLayout>
  );
};

export default Clients;
