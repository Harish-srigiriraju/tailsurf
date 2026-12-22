"use client";

import React, { useEffect, useState } from "react";
import DropdownMenu from "./DropdownMenu";
import { toastr } from "../../../utils/toastr";
import { useSelector, useDispatch } from "react-redux";
import { addService, deleteService } from "../../../store/slice/formSlice";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { setIsFreshEdit } from "../../../store/slice/profileSlice";

const EXAMPLE_SERVICES = ["Dog Walking", "Pet Sitting", "Pet Boarding", "Drop-in Visits", "Pet Taxi", "House Sitting", "Overnight Stay"];

const ServicesPricingForm = () => {
  const dispatch = useDispatch();
  const services = useSelector((state) => state.form.services);
  const profileData = useSelector((state) => state.profile);
  const valueTag = profileData?.updateNewData;

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [price, setPrice] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const handleUnitSelect = (unit) => { setSelectedUnit(unit); setShowDropdown(false); };

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === "serviceName") setServiceName(value);
    if (name === "price") setPrice(value);
  };

  useEffect(() => {
    if (profileData?.isFreshEdit && valueTag?.serviceCatalog?.length) {
      dispatch(addService(valueTag.serviceCatalog));
    }
  }, [dispatch, profileData?.isFreshEdit, valueTag]);

  const handleAddOrUpdate = () => {
    if (!serviceName || !price || !selectedUnit) {
      toastr.error('Please fill all fields');
      return;
    }
    if (!isEditing && services.length >= 5) {
      toastr.error("Maximum 5 services allowed");
      return;
    }
    if (!isEditing && services.some(s => s.serviceName.toLowerCase() === serviceName.toLowerCase())) {
      toastr.error("This service already exists");
      return;
    }
    dispatch(setIsFreshEdit(false));
    const updatedService = { serviceName, price, priceType: selectedUnit };

    if (isEditing && editingIndex !== null) {
      const updatedServices = services.map((service, index) =>
        index === editingIndex ? updatedService : service
      );
      dispatch(addService(updatedServices));
      setIsEditing(false);
      setEditingIndex(null);
    } else {
      dispatch(addService([...services, updatedService]));
    }
    setServiceName(""); setPrice(""); setSelectedUnit(null);
  };

  const handleEditService = (index) => {
    const service = services[index];
    setServiceName(service.serviceName);
    setPrice(service.price);
    setSelectedUnit(service.priceType);
    setIsEditing(true);
    setEditingIndex(index);
  };

  const handleDeleteService = (index) => {
    dispatch(deleteService(index));
    if (isEditing && editingIndex === index) {
      setIsEditing(false); setEditingIndex(null);
      setServiceName(""); setPrice(""); setSelectedUnit(null);
    }
  };

  const formatUnit = (u) => u === "THIRTY_MIN" ? "30 min" : u === "Hourly" ? "hour" : u === "Day" ? "day" : u === "Night" ? "night" : u;

  return (
    <section className="px-6 sm:px-8 py-8 bg-white rounded-2xl border border-gray-100">
      <header className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-extrabold text-gray-900" style={{ fontFamily: "'DM Sans', sans-serif" }}>Services & Pricing</h2>
        <span className={`${profileData?.isEdit ? "hidden" : ""} text-[11px] font-bold px-3 py-1 rounded-full`} style={{ background: '#655CBC', color: '#fff' }}>
          Step 2 of 6
        </span>
      </header>
      <p className="text-gray-500 text-sm mb-8">
        Add up to 5 services you offer with pricing. At least one is required.
      </p>

      {/* Quick-add chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {EXAMPLE_SERVICES.filter(s => !services.some(x => x.serviceName === s)).map((name) => (
          <button
            key={name}
            onClick={() => setServiceName(name)}
            className={`text-[12px] px-3 py-1.5 rounded-full border transition-all ${
              serviceName === name
                ? "bg-[#655CBC] text-white border-[#655CBC]"
                : "border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Input form */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 mb-8">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">Service Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              name="serviceName"
              value={serviceName}
              onChange={onChange}
              placeholder="e.g., Dog Walking"
              maxLength={30}
              className="w-full px-4 py-3 mt-1 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all"
            />
            <p className={`text-[10px] mt-1 ${serviceName.length >= 25 ? 'text-orange-500' : 'text-gray-400'}`}>{serviceName.length}/30</p>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-semibold text-gray-700">Price ($) <span className="text-red-400">*</span></label>
              <input
                type="number"
                name="price"
                value={price}
                onChange={onChange}
                placeholder="25"
                className="w-full px-4 py-3 mt-1 text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 placeholder:text-gray-300 focus:border-[#655CBC] focus:ring-1 focus:ring-[#655CBC]/20 outline-none transition-all"
              />
            </div>
            <div className="flex-1 relative">
              <label className="text-sm font-semibold text-gray-700">Per <span className="text-red-400">*</span></label>
              <button
                type="button"
                onClick={toggleDropdown}
                className="w-full px-4 py-3 mt-1 flex justify-between items-center text-[15px] bg-white rounded-xl border-2 border-gray-200 text-gray-900 hover:border-gray-300 transition"
              >
                {selectedUnit ? formatUnit(selectedUnit) : <span className="text-gray-300">Select</span>}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
              </button>
              {showDropdown && (
                <DropdownMenu
                  options={["THIRTY_MIN", "Hourly", "Day", "Night"]}
                  onSelect={handleUnitSelect}
                />
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleAddOrUpdate}
          className="mt-4 flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#43623D] rounded-full hover:opacity-90 transition-all"
        >
          <FiPlus className="text-sm" />
          {isEditing ? "Update Service" : "Add Service"}
        </button>
      </div>

      {/* Added services */}
      {services.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Added Services ({services.length})</h3>
          <div className="space-y-2">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-4 py-3 bg-white rounded-xl border border-gray-200 hover:border-[#655CBC]/30 transition"
              >
                <div className="min-w-0 flex-1 mr-3">
                  <span className="text-[14px] font-medium text-gray-900 capitalize truncate block max-w-[300px]">{service.serviceName}</span>
                  <span className="text-[12px] text-gray-400">${service.price} / {formatUnit(service.priceType)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditService(index)}
                    className="w-8 h-8 rounded-lg hover:bg-[#655CBC]/10 flex items-center justify-center text-gray-400 hover:text-[#655CBC] transition"
                  >
                    <FiEdit2 className="text-sm" />
                  </button>
                  <button
                    onClick={() => handleDeleteService(index)}
                    className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500 transition"
                  >
                    <FiTrash2 className="text-sm" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {services.length === 0 && (
        <p className="text-[12px] text-gray-300 text-center py-4">No services added yet. Use the chips above for quick add.</p>
      )}
    </section>
  );
};

export default ServicesPricingForm;
