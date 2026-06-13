import React from 'react';

const NotFoundDashboard = () => {
  return (
    <div className="block md:hidden fixed inset-0 mx-5 bg-white flex items-center justify-center overflow-hidden">
      <div className="shadow-sm border rounded-xl p-6 max-w-md text-center">
        <h2 className="text-[14px] font-semibold text-gray-800 mb-2">
          Admin Dashboard Unavailable
        </h2>
        <p className="text-gray-600">
          For the best experience, the admin dashboard is only available on desktop devices.
        </p>
      </div>
    </div>
  );
};

export default NotFoundDashboard;
