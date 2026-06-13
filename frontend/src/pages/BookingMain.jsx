"use client";

import { Link } from "react-router-dom";
import BookSlot from "../features/Bookings/AddBookingNew/BookSlot";
import Header from "../features/Bookings/Header";

function BookingMain() {
  return (
    <main className="flex flex-col w-full bg-white">
      <div className="">
    

      <Header />
      </div>
      <section>
        <BookSlot />
      </section>
    </main>
  );
}

export default BookingMain;
