import React, { useEffect, useState } from "react";
import { formatHeader } from "../../../utils/formators";
import { CiCirclePlus } from "react-icons/ci";
import BookingsCard from "../../../ui/cards/BookingsCard";
import {
  fetchSlotsDetails,
  getScheduledSlots
} from "../../../services/booking/manageBookings/fetchScheduledSlotsService";
import { CreateBookingModal } from "../../../ui/modal/CreateBookingModal";
import CancelBookingModal from "../../../ui/modal/CancelBookingModal";
import { updateSlotBooking } from "../../../services/booking/manageBookings/updateSlotService";
import { toastr } from "../../../utils/toastr";
import { getuserProfileDetails } from "../../../services/userProfileService";
import { getAvailableSlots } from "../../../services/booking/checkSlotsService";
import { createClientBooking } from "../../../services/booking/createClientBooking";
import { creatPreviewInvoice } from "../../../services/booking/invoice/previewInvoiceService";
import { scheduleSlots } from "../../../services/booking/manageBookings/scheduleSlotsService";

const MyBooking = ({ onDateSelect }) => {
  const [scheduledBookings, setScheduledBookings] = useState([]);
  const [nextBooking, setNextBooking] = useState(null);
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editBooking, setEditBooking] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteSlot, setDeleteSlot] = useState(null);
  const [storeData, setStoreData] = useState([]);
  const [slotsData, setSlotsData] = useState([]);
  const [priceValMap, setPriceValMap] = useState({});
  const [bookingCount, setBookingCount] = useState(0);
   const [formData, setFormData] = useState({});


  const userID = sessionStorage.getItem("userId");

  const fetchBookings = async () => {
    try {
      const response = await fetchSlotsDetails(userID, onDateSelect);
      setScheduledBookings(response);

      const appointedBookings = response.filter(
        (booking) => (booking.status === "APPOINTED" || booking.status === "CANCELLED" )&& booking.client !== null
      );

      const priceValObj = {};
      for (const slot of appointedBookings) {
        try {
          const priceData = await creatPreviewInvoice(slot.id, userID);
          priceValObj[slot.id] = priceData;
        } catch (err) {
        }
      }

      setPriceValMap(priceValObj);
    } catch (err) {
    }
  };

  useEffect(() => {
    if (onDateSelect) {
      fetchBookings();
    }
  }, [userID, onDateSelect]);

  useEffect(() => {
    const fetchNext = async () => {
      try {
        const allSlots = await getScheduledSlots(userID);
        const now = new Date();
        const upcoming = allSlots
          .filter(s => s.clientId && s.status === "APPOINTED" && new Date(s.startTime) > now)
          .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
        setNextBooking(upcoming.length > 0 ? upcoming[0] : null);
      } catch (e) {}
    };
    if (userID) fetchNext();
  }, [userID, scheduledBookings]);

  const fetchStoreData = async () => {
    try {
      const response = await getuserProfileDetails(userID);
      setStoreData(response);
    } catch (err) {
    }
  };

  const fetchSlotsData = async () => {
    try {
      const response = await getAvailableSlots(userID);
      // setSlotsData(response);
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchStoreData();
    fetchSlotsData();
  }, []);

  useEffect(() => {
    const appointedCount = scheduledBookings.filter(
      (booking) => booking.status === "APPOINTED" && booking.client !== null
    ).length;

    const cancelledCount = scheduledBookings.filter(
      (booking) => booking.status === "CANCELLED" && booking.client !== null
    ).length;

    const unavailableCount = scheduledBookings.filter(
      (booking) => booking.status === "UNAVAILABLE" && booking.client !== null
    ).length;

    setBookingCount(appointedCount + cancelledCount + unavailableCount);
  }, [scheduledBookings]);

  const handleCreate = async (slotID, data) => {
    const bookingData = {
      pricingType: data.pricingType,
      serviceType: data.serviceType,
        "startTime": (data.pricingType==='Day' || data.pricingType==="Night")  ?formData?.startTime: `${onDateSelect}T${formData?.startTime}`,
  "endTime":    (data.pricingType==='Day'||data.pricingType==="Night") ?formData.endTime:`${onDateSelect}T${formData?.endTime}`,
  
      status: "APPOINTED",
      client: {
        name: data.name,
        email: data.email,
        petName: data.petName,
        petType: data.petType,
        address: data.address,
        specialInstruction: data.specialInstruction
      }
    };

    const bookingNewData = {
  "startTime": (data.pricingType==='Day' || data.pricingType==="Night")  ?formData?.startTime: `${onDateSelect}T${formData?.startTime}`,
  "endTime":    (data.pricingType==='Day'||data.pricingType==="Night") ?formData.endTime:`${onDateSelect}T${formData?.endTime}`,
  "status": "APPOINTED", // PENDING, AVAILABLE, UNAVAILABLE, APPOINTED, DONE, CANCELLED
  "additionalStatus": null, // ONLY_HOURLY, ONLY_DAY_AND_NIGHT
  "timeZone": Intl.DateTimeFormat().resolvedOptions().timeZone,
  "note": null,
  "serviceType":data.serviceType, // from serviceCatalog
  "pricingType":  data.pricingType, // THIRTY_MIN, HOURLY, DAY, NIGHT
  "price": null,
  "userProfileId":userID,
  "client": {
    "id": null,
    "name":data.name,
    "email": data.email,
    "contactNumber": null,
    "message": "Please confirm via email.",
    "petName":  data.petName,
    "petType":data.petType,
    "address":data.address,
    "serviceLocation": "Home",
    "specialInstruction":  data.specialInstruction
  }
}

    try {
      if (isEditMode && editBooking?.id) {
        await updateSlotBooking(editBooking.id, bookingData);
        toastr.success("Successfully updated booking");
      } else {
        const response =  await scheduleSlots(userID, bookingNewData);
        const priceData = await creatPreviewInvoice(response.id, userID);
        setPriceValMap((prev) => ({ ...prev, [slotID?.id]: priceData }));
        toastr.success("Successfully created booking");
      }
      fetchBookings();
    } catch (err) {
      toastr.error("Booking failed");
    }

    setOpenCreateModal(false);
    setEditBooking(null);
    setIsEditMode(false);
  };

  const handleCancel = async () => {
  try {
    const response = await updateSlotBooking(deleteSlot?.id, {
      status: "CANCELLED"
    });
   
    if (response) {
      toastr.success("Booking Cancelled Successfully");
    }
    const responseSlot = await fetchSlotsDetails(userID, onDateSelect);
    setScheduledBookings(responseSlot);

    // Add this line to refresh available slots for the modal dropdown
    await fetchSlotsData();

  } catch (err) {
    toastr.error("Booking Cancel Failed");
  }

  setShowDeleteModal(false);
};


  return (
    <section className="w-full px-5 py-7 mx-5 border rounded-lg">
      {onDateSelect ? (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-[15px] font-semibold text-gray-900">
                Bookings for {formatHeader(onDateSelect)}
              </h2>
              <span className="text-[11px] font-medium text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                {bookingCount}
              </span>
            </div>
            {new Date(onDateSelect) >= new Date(new Date().toLocaleDateString("en-CA")) && (
              <button
                onClick={async () => {
                  await fetchSlotsData();
                  setOpenCreateModal(true);
                  setIsEditMode(false);
                  setEditBooking(null);
                }}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#43623D] text-white text-[12px] font-semibold rounded-full hover:opacity-90 transition-all"
              >
                <CiCirclePlus className="text-sm" />
                Add Booking
              </button>
            )}
          </div>
          {bookingCount === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="text-3xl mb-3">📅</span>
              <p className="text-sm font-semibold text-gray-800">No bookings on this date</p>
              <p className="text-xs text-gray-400 mt-1">{new Date(onDateSelect) >= new Date(new Date().toLocaleDateString("en-CA")) ? 'Click "Add Booking" to schedule one' : "Past date — view only"}</p>

              {nextBooking && (
                <div className="mt-6 w-full max-w-sm bg-[#f8f6ff] border border-[#655CBC]/20 rounded-xl p-4 text-left">
                  <p className="text-[10px] font-bold text-[#655CBC] uppercase tracking-wider mb-2">Next Upcoming</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{nextBooking.serviceType || "Booking"}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {new Date(nextBooking.startTime).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                        {nextBooking.pricingType !== "Day" && nextBooking.pricingType !== "Night" && (
                          <> · {new Date(nextBooking.startTime).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</>
                        )}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">Confirmed</span>
                  </div>
                </div>
              )}
            </div>
          )}
          {scheduledBookings?.map((booking, key) => (
            <BookingsCard
              key={key}
              booking={booking}
              priceVal={priceValMap[booking.id]}
              onCancel={(id) => {
                setDeleteSlot(id);
                setShowDeleteModal(true);
              }}
              onEdit={async (booking) => {
                 await fetchSlotsData();
                setEditBooking(booking);
                setIsEditMode(true);
                setOpenCreateModal(true);
              }}
            />
          ))}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-[13px]">Select a date to see bookings</p>
        </div>
      )}

      {openCreateModal && (
        <CreateBookingModal
          isOpen={openCreateModal}
          onClose={() => {
            setOpenCreateModal(false);
            setEditBooking(null);
            setIsEditMode(false);
          }}
          getformData ={ [formData, setFormData]}
          bookingData={scheduledBookings}
          onCreate={handleCreate}
          storeData={storeData}
          slotsData={scheduledBookings}
          editData={editBooking}
          isEdit={isEditMode}
          selectedDate={onDateSelect}
        />
      )}

      {showDeleteModal && (
        <CancelBookingModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleCancel}
        />
      )}
    </section>
  );
};

export default MyBooking;
