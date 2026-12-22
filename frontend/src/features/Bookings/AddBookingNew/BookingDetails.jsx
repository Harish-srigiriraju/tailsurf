import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


import Header from "../Header";
import BookSlot from "./BookSlot";
import { BookingFormData } from "../../../forms/BookingFormData";

 
const BookingDetails = () => {
  const navigate = useNavigate();
  const bookingDetails = useSelector((state) => state.bookingForm);
  const serviceType = sessionStorage.getItem("serviceType");

  useEffect(() => {
    if (!serviceType) {
      navigate(-1);
      return;
    }
    if (!bookingDetails?.date) {
      navigate("/booking/slot");
    }
  }, [bookingDetails, navigate, serviceType]);

  return (
    <main className="flex flex-col bg-white">
      <Header />
      <section className="flex flex-col md:flex-row gap-4 sm:gap-10 px-4 sm:px-6 md:px-0">
        <div className="w-full md:w-1/2">
          <BookSlot hideRightBlock={true} />
        </div>
        <div className="w-full md:w-1/2 mr-0 sm:mr-5">
          <BookingFormData />
        </div>
      </section>
    </main>
  );
};

export default BookingDetails;