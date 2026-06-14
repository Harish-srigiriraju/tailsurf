import React from "react";
import { FiMail, FiX, FiEdit2 } from "react-icons/fi";
import { formatTimer } from "../../utils/formators";

const BookingsCard = ({ booking, onCancel, onEdit, priceVal }) => {
  const formatISODateToReadable = (isoStr) => {
    const date = new Date(isoStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  if (!booking?.client) return null;

  const isConfirmed = booking.status === 'APPOINTED';

  return (
    <div className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-sm transition-shadow ${isConfirmed ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-red-400'}`}>
      <div className="p-5">
        {/* Top: Client + Status */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[15px] font-semibold text-gray-900 capitalize">{booking?.client?.name}</h3>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isConfirmed ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                {isConfirmed ? 'Confirmed' : 'Cancelled'}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${booking.bookingSource === 'customer' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                {booking.bookingSource === 'customer' ? 'Customer' : 'Manual'}
              </span>
            </div>
            <p className="text-[12px] text-gray-400 mt-0.5">{booking?.client?.petType} — {booking?.client?.petName}</p>
            <p className="flex items-center gap-1 text-[12px] text-gray-400 mt-1">
              <FiMail className="text-xs" />
              {booking?.client?.email}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-medium text-gray-700">{formatISODateToReadable(booking?.startTime)}</p>
            {booking?.pricingType !== 'Day' && (
              <p className="text-[11px] text-gray-400 mt-0.5">
                {booking?.startTime && formatTimer(booking?.startTime)} — {booking?.endTime && formatTimer(booking?.endTime)}
              </p>
            )}
          </div>
        </div>

        {/* Details row */}
        <div className="flex items-center gap-8 mt-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Service</p>
            <p className="text-[13px] text-gray-700 font-medium mt-0.5">{booking?.serviceType}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Location</p>
            <p className="text-[13px] text-gray-700 mt-0.5">{booking?.client?.address || '—'}</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Price</p>
            <p className="text-[13px] text-gray-900 font-semibold mt-0.5">${priceVal?.subTotal || '—'}</p>
          </div>
        </div>

        {/* Notes */}
        {booking?.client?.specialInstruction && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-[10px] text-gray-400 uppercase font-semibold">Notes</p>
            <p className="text-[12px] text-gray-500 mt-0.5">{booking?.client?.specialInstruction}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 mt-4">
          {isConfirmed && (
            <button
              onClick={() => onCancel(booking)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-all"
            >
              <FiX className="text-xs" /> Cancel
            </button>
          )}
          <button
            onClick={() => onEdit(booking)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
          >
            <FiEdit2 className="text-xs" /> Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingsCard;
