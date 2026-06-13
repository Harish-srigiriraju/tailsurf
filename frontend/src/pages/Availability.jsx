import React from 'react';
import AvailabilityManager from '../features/Bookings/Availability/SlotSelection';
import { DashboardLayout } from '../features/Admin/Admin';
import { ProGate } from '../ui/ui/ProGate';

const Availability = () => {
  return (
    <DashboardLayout title="Update Availability" subtitle="Set your available hours and blocked dates">
      <ProGate feature="Update Availability">
        <AvailabilityManager />
      </ProGate>
    </DashboardLayout>
  );
};

export default Availability;
