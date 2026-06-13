import React from "react";

const CancelBookingModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-sm w-full max-w-md p-6 relative">
        <h2 className="text-[14px] font-semibold text-gray-800 mb-2">
          Cancel Booking
        </h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to cancel this booking? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-1 text-base bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            No, Go Back
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-1 text-base bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Yes, Cancel
          </button>
        </div>

        {/* Optional Close Button (top right corner) */}
        <button
          onClick={onClose}
          className="absolute top-0 right-4 text-gray-400 hover:text-gray-600 text-[15px]"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default CancelBookingModal;
