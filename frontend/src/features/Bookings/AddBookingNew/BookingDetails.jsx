import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


import Header from "../Header";
import BookSlot from "./BookSlot";
import { BookingFormData } from "../../../forms/BookingFormData";

 
const BookingDetails = () => {
  const navigate = useNavigate();
  const bookingDetails = useSelector((state) => state.bookingForm);

  useEffect(() => {
    if (!bookingDetails?.date) {
      navigate("/booking/slot");
    }
  }, [bookingDetails, navigate]);

  return (
    <main className="flex flex-col bg-white">
      <Header />
      <section className="flex gap-10">
        <div className="w-1/2">
          <BookSlot hideRightBlock={true} />
        </div>
        <div className="w-1/2 mr-5">
          <BookingFormData />
        </div>
      </section>
    </main>
  );
};

export default BookingDetails;