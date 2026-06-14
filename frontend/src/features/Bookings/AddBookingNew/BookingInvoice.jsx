import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { PiDog } from "react-icons/pi";
import { CiCalendar, CiClock2, CiCreditCard1 } from "react-icons/ci";
import { FiCheckCircle } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { formatHeader } from "../../../utils/formators";
import { issueInvoice } from "../../../services/booking/invoice/issueInvoiceService";
import { LoaderUi } from "../../../ui/ui/Loader";
import { toastr } from "../../../utils/toastr";

const BookingInvoice = () => {
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [loader, setLoader] = useState(false);
  const [serviceDetails, setServiceDetails] = useState([]);

  const serviceType = sessionStorage.getItem("serviceType");
  const userName = sessionStorage.getItem("userName");

  const bookingDetails = useSelector((state) => state.bookingForm);
  const previewInvoice = useSelector((state) => state.inVoice.invoicePreviewVal);
  const navigate = useNavigate();

  useEffect(() => {
    if (!serviceType) {
      navigate(-1);
      return;
    }
    if (!bookingDetails?.date) navigate("/booking/slot");
  }, [bookingDetails, navigate, serviceType]);

  useEffect(() => {
    if (serviceType) setServiceDetails(JSON.parse(serviceType));
  }, [serviceType]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoader(true);
    try {
      await issueInvoice(previewInvoice?.id);
      setBookingSuccess(true);
      toastr.success("Congratulations! Booking Successful");
    } catch (err) {
      console.error("Error booking service", err);
    } finally {
      setLoader(false);
    }
  };

  return (
    <section className="mx-20 my-5 p-8 border rounded-lg">
      {loader ? (
        <LoaderUi />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900 font-semibold text-[14px]">{userName}'s Booking Invoice</h2>
            <button className="text-sm font-semibold px-5 py-2 bg-[#DCFCE7] text-[#43623D] rounded-full">
              {bookingSuccess ? "Confirmed" : "Pending"}
            </button>
          </div>

          <p className="text-gray-400 text-lg">Invoice #{previewInvoice?.invoiceNumber}</p>

          {bookingSuccess && (
            <div className="w-full flex gap-3 mt-5 bg-[#43623D]/10 border border-[#43623D]/20 p-5 rounded-xl">
              <HiOutlineMail className="text-[15px] text-[#43623D]" />
              <div>
                <h2 className="text-[#43623D] text-lg">Booking Request Sent</h2>
                <h3 className="text-[#43623D] text-lg">
                  Your booking request has been sent to {userName}
                </h3>
                <p className="text-[#43623D]/70 text-xs mt-1">
                  This booking is directly with {userName}. Petreach is a software tool and is not a party to this arrangement.
                </p>
              </div>
            </div>
          )}

          {/* Service Details */}
          <div className="pt-5 border-b-2">
            <div className="flex items-center gap-3 text-[#444445]">
              <PiDog className="text-[14px]" />
              <h2>Service Details</h2>
            </div>

            <div className="flex items-center gap-80 pt-5">
              <div>
                <h1 className="text-gray-400 text-[13px] pb-2">Service Type</h1>
                <p className="text-gray-700">{serviceDetails?.serviceName}</p>
              </div>
              <div>
                <h1 className="text-gray-400 text-[13px] pb-2">Pet Sitter</h1>
                <p className="text-gray-700">{userName}</p>
              </div>
            </div>

            <div className="flex items-center gap-80 py-5">
              <div className="flex items-center gap-3">
                <CiCalendar className="text-[14px]" />
                <h4 className="text-gray-700 text-base">{formatHeader(bookingDetails?.date)}</h4>
              </div>
              {bookingDetails?.time && (
                <div className="flex items-center gap-3">
                  <CiClock2 className="text-[14px]" />
                  <h4 className="text-[13px] text-gray-700">{bookingDetails?.time}</h4>
                </div>
              )}
            </div>
          </div>

          {/* Pet Info */}
          <section className="pt-5 border-b-2">
            <h3 className="text-gray-700 font-medium">Pet Information</h3>
            <div className="flex items-center gap-5 py-5">
              <div className="flex items-center bg-[#d7d7da] w-14 h-14 rounded-full">
                <PiDog className="m-auto text-[13px] text-gray-700" />
              </div>
              <div>
                <h2 className="text-[#444446]">{bookingDetails?.petName}</h2>
                <span className="text-gray-400">{bookingDetails?.petType}</span>
              </div>
            </div>
          </section>

          {/* Pricing Info */}
          <section className="py-5">
            <div className="flex items-center gap-3">
              <CiCreditCard1 className="text-[15px]" />
              <h3 className="text-[#464648]">Pricing Breakdown</h3>
            </div>

            <div className="flex items-center justify-between py-4 border-b">
              <h2 className="text-gray-400">{previewInvoice?.lines?.[0]?.description}</h2>
              <h5 className="text-gray-600">${previewInvoice?.subTotal}</h5>
            </div>

            <div className="flex items-center justify-between py-3">
              <h3 className="text-[#454546]">Total</h3>
              <h5 className="text-gray-600">${previewInvoice?.total}</h5>
            </div>

            <p className="float-right text-gray-400 pb-5">Does not include Tax</p>
          </section>

          {/* Confirm Button */}
          {!bookingSuccess && (
            <button
              className="w-full flex items-center justify-center gap-4 font-inter font-semibold bg-[#43623D] text-white py-3 rounded-full shadow-sm transition-all duration-200 transform hover:opacity-90 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#43623D]"
              onClick={handleBooking}
            >
              <FiCheckCircle className="text-[14px]" />
              Confirm Booking
            </button>
          )}

          {bookingSuccess && (
            <h2 className="text-[#98989F] text-center mt-4">
              Thank you for your booking with {userName}! You will receive a confirmation email shortly.
            </h2>
          )}

          {/* Invoice footer */}
          <p className="text-gray-300 text-[10px] text-center mt-6 pt-4 border-t border-gray-100">
            Invoice generated using Petreach (petreach.io) — a business tool for pet sitters
          </p>
        </>
      )}
    </section>
  );
};

export default BookingInvoice;
