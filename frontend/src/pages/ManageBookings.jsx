import React, { useState } from "react";
import { BasicCalendar } from "../features/Bookings/ManageBooking/Calender";
import MyBooking from "../features/Bookings/ManageBooking/MyBooking";
import { DashboardLayout } from "../features/Admin/Admin";
import { ProGate } from "../ui/ui/ProGate";

const ManageBookings = () => {
  const todayStr = new Date().toLocaleDateString("en-CA");
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  return (
    <DashboardLayout title="Manage Requests" subtitle="View and manage your upcoming and past requests">
      <ProGate feature="Manage Requests">
        <section className="flex flex-col lg:flex-row gap-6">
          <BasicCalendar onDateSelect={handleDateSelect} defaultSelectedDate={todayStr} />
          <div className="flex-1">
            <MyBooking onDateSelect={selectedDate} />
          </div>
        </section>
      </ProGate>
    </DashboardLayout>
  );
};

export default ManageBookings;
