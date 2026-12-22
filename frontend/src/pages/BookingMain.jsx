import BookSlot from "../features/Bookings/AddBookingNew/BookSlot";
import Header from "../features/Bookings/Header";

function BookingMain() {
  return (
    <main className="flex flex-col w-full bg-white">
      <Header />
      <section>
        <BookSlot />
      </section>
    </main>
  );
}

export default BookingMain;
