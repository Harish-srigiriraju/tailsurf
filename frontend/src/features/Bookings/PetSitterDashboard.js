"use client";
import React, { useState } from "react";
import Header from "./Header";
import MyCalendar from "./Calendar";
import BookingsList from "./BookingsList";
import BookSlot from "./AddBookingNew/BookSlot";

function PetSitterDashboard() {
  const [selectedDate, setSelectedDate] = useState(null); // State to hold the selected date
  return (
    <main className="flex flex-col w-full px-5 py-7 bg-white ">
  
      <Header />
      <section>
        <BookSlot/>
      </section>
     
    </main>
  );
}

export default PetSitterDashboard;

// Need APi walk through for this component