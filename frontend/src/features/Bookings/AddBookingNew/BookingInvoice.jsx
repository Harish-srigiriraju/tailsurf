import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { PiDog } from "react-icons/pi";
import { CiCalendar, CiClock2, CiCreditCard1 } from "react-icons/ci";
import { FiCheckCircle } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { formatHeader } from "../../../utils/formators";
import { issueInvoice } from "../../../services/booking/invoice/issueInvoiceService";
import { cancelClientBooking } from "../../../services/booking/createClientBooking";
import { LoaderUi } from "../../../ui/ui/Loader";
import { toastr } from "../../../utils/toastr";

const BookingInvoice = () => {
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [loader, setLoader] = useState(false);
  const [serviceDetails, setServiceDetails] = useState([]);
  const [cancelled, setCancelled] = useState(false);
  const [cancelLoader, setCancelLoader] = useState(false);

  const serviceType = sessionStorage.getItem("serviceType");
  const userName = sessionStorage.getItem("userName");
  const slotId = sessionStorage.getItem("timeId");
  const isSampleProfile = sessionStorage.getItem("bookingUserId") === "3";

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
    if (serviceType) { try { setServiceDetails(JSON.parse(serviceType)); } catch (e) {} }
  }, [serviceType]);

  const [errorMsg, setErrorMsg] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoader(true);
    setErrorMsg("");
    try {
      await issueInvoice(previewInvoice?.id);
      setBookingSuccess(true);
    } catch (err) {
      console.error("Error booking service", err);
      setErrorMsg("Failed to confirm request. Please try again or contact the pet sitter directly.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoader(false);
    }
  };

  const handleCancel = async () => {
    const confirmed = window.confirm("Are you sure you want to cancel this request?");
    if (!confirmed) return;

    if (isSampleProfile) {
      setCancelled(true);
      toastr.success("Demo request cancelled");
      return;
    }

    setCancelLoader(true);
    try {
      const email = bookingDetails?.email || sessionStorage.getItem("bookingEmail") || "";
      await cancelClientBooking(slotId, email);
      setCancelled(true);
      toastr.success("Request cancelled");
    } catch (err) {
      console.error("Error cancelling booking", err);
      toastr.error("Couldn't cancel the request. Please try again or contact the pet sitter directly.");
    } finally {
      setCancelLoader(false);
    }
  };

  return (
    <section className="mx-4 sm:mx-auto my-5 p-5 sm:p-8 border rounded-2xl max-w-2xl">
      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-2.5">
          <span className="text-red-500 text-sm mt-0.5 flex-shrink-0">⚠</span>
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}
      {loader ? (
        <LoaderUi />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900 font-semibold text-[14px]">{userName}'s Request Summary</h2>
            <button className={`text-sm font-semibold px-5 py-2 rounded-full ${
              cancelled ? "bg-red-100 text-red-600" : "bg-[#e8f0e6] text-[#43623D]"
            }`}>
              {cancelled ? "Cancelled" : bookingSuccess ? "Confirmed" : "Pending"}
            </button>
          </div>

          <p className="text-gray-400 text-lg">Invoice #{previewInvoice?.invoiceNumber}</p>

          {bookingSuccess && !cancelled && (
            <div className="w-full flex gap-3 mt-5 bg-[#43623D]/10 border border-[#43623D]/20 p-5 rounded-xl">
              <HiOutlineMail className="text-[15px] text-[#43623D]" />
              <div>
                {isSampleProfile ? (
                  <>
                    <h2 className="text-[#43623D] text-lg font-bold">Thanks for trying the sample profile!</h2>
                    <p className="text-[#43623D]/80 text-sm mt-1">
                      This was a demo booking to show you how Tailsurf works. No real appointment was created.
                    </p>
                    <p className="text-[#43623D]/70 text-xs mt-2">
                      Ready to create your own profile? <a href="/register" className="underline font-semibold">Sign up free</a>
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="text-[#43623D] text-lg">Request Sent</h2>
                    <h3 className="text-[#43623D] text-lg">
                      Your request has been sent to {userName}
                    </h3>
                    <p className="text-[#43623D]/70 text-xs mt-1">
                      This request is directly with {userName}. Tailsurf is a software tool and is not a party to this arrangement.
                    </p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Service Details */}
          <div className="pt-5 border-b-2">
            <div className="flex items-center gap-3 text-[#444445]">
              <PiDog className="text-[14px]" />
              <h2>Service Details</h2>
            </div>

            <div className="flex items-center gap-8 sm:gap-16 flex-wrap pt-5">
              <div>
                <h1 className="text-gray-400 text-[13px] pb-2">Service Type</h1>
                <p className="text-gray-700">{serviceDetails?.serviceName}</p>
              </div>
              <div>
                <h1 className="text-gray-400 text-[13px] pb-2">Pet Sitter</h1>
                <p className="text-gray-700">{userName}</p>
              </div>
            </div>

            <div className="flex items-center gap-8 sm:gap-16 flex-wrap py-5">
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
              className={`w-full flex items-center justify-center gap-4 font-semibold py-3 rounded-full shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#43623D] ${
                loader ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-[#43623D] text-white hover:opacity-90 hover:scale-[1.03]'
              }`}
              onClick={handleBooking}
              disabled={loader}
            >
              <FiCheckCircle className="text-[14px]" />
              {loader ? "Processing..." : "Confirm Request"}
            </button>
          )}

          {bookingSuccess && !cancelled && !isSampleProfile && (
            <h2 className="text-[#98989F] text-center mt-4">
              Thank you for your request with {userName}! You will receive a confirmation email shortly.
            </h2>
          )}

          {/* Cancel Booking Button */}
          {bookingSuccess && !cancelled && (
            <button
              className="w-full flex items-center justify-center gap-2 mt-4 font-semibold bg-white text-red-500 border border-red-300 py-3 rounded-full shadow-sm transition-all duration-200 hover:bg-red-50 hover:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-300"
              onClick={handleCancel}
              disabled={cancelLoader}
            >
              {cancelLoader ? "Cancelling..." : "Cancel Request"}
            </button>
          )}

          {/* Cancelled state */}
          {cancelled && (
            <div className="w-full flex gap-3 mt-5 bg-red-50 border border-red-200 p-5 rounded-xl">
              <div>
                <h2 className="text-red-600 text-lg">Request Cancelled</h2>
                <h3 className="text-red-600 text-lg">
                  Your request with {userName} has been cancelled.
                </h3>
                <p className="text-red-400 text-xs mt-1">
                  You will receive a confirmation email shortly. Please contact {userName} directly for any questions.
                </p>
              </div>
            </div>
          )}

          {/* Invoice footer */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-[10px]">
              This invoice was generated by the pet sitter using Tailsurf software. Tailsurf is not a party to this transaction and does not process, collect, or handle any payments.
            </p>
            <p className="text-gray-300 text-[9px] mt-1">
              All arrangements, payments, and disputes are solely between the pet owner and the pet sitter.{" "}
              <a href="/terms" target="_blank" className="text-[#655CBC] hover:underline">Terms</a> · <a href="/privacy" target="_blank" className="text-[#655CBC] hover:underline">Privacy</a>
            </p>
          </div>
        </>
      )}
    </section>
  );
};

export default BookingInvoice;
