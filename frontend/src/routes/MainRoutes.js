import { Route, Routes } from 'react-router-dom';

import Register from '../features/Auth/Register';
import ClaimUsername from '../features/Auth/ClaimUsername';
import TrialUpsell from '../features/Auth/TrialUpsell';
import Billing from '../features/Auth/Billing';
import CreateToastr from '../utils/toastr';
import Create from '../features/Create/Index';
import SettingsPage from '../features/Admin/Admin';
import Analytics from '../features/Admin/Analytics';
import ManagePlan from '../features/Admin/ManagePlan';
import HomeLanding from '../pages/HomeLanding';
import BookingDetails from '../features/Bookings/AddBookingNew/BookingDetails';
import BookingInvoice from '../features/Bookings/AddBookingNew/BookingInvoice';
import { PublicRoute } from '../features/Route/PublicRoute';
import { isAuthenticated } from '../utils/auth';
import { PrivateRoute } from '../features/Route/PrivateRoute';
import NotFound404 from '../components/NotFound';
import UserProfile from '../pages/UserProfile';
import BookingMain from '../pages/BookingMain';
import ManageBookings from '../pages/ManageBookings';
import Availability from '../pages/Availability';
import NotFoundDashboard from '../ui/cards/NotFoundDashboard';
import ProfileSuccess from '../features/Create/ProfileSuccess';
import Terms from '../pages/Terms';
import Privacy from '../pages/Privacy';
import CancelBooking from '../pages/CancelBooking';

export function MainRoutes() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomeLanding />} />
        <Route path='/register' element={<PublicRoute><Register /></PublicRoute>} />
        <Route path='/register/username' element={<PrivateRoute><ClaimUsername /></PrivateRoute>} />
        <Route path='/register/trial' element={<PrivateRoute><TrialUpsell /></PrivateRoute>} />
        <Route path='/register/billing' element={<PrivateRoute><Billing /></PrivateRoute>} />
        <Route path='/profile' element={<PrivateRoute><UserProfile /></PrivateRoute>} />
        <Route path='/profile/:storeName' element={<UserProfile />} />

        <Route path='/profile/create' element={<PrivateRoute><Create /></PrivateRoute>} />
        <Route path='/profile/edit' element={<PrivateRoute><Create /></PrivateRoute>} />
        <Route path='/profile-success' element={<PrivateRoute><ProfileSuccess /></PrivateRoute>} />

        <Route path='/dashboard' element={<PrivateRoute><SettingsPage /></PrivateRoute>} />
        <Route path='/admin' element={<PrivateRoute><SettingsPage /></PrivateRoute>} />

        <Route path='/dashboard/analytics' element={<PrivateRoute><Analytics /></PrivateRoute>} />
        <Route path='/dashboard/bookings' element={<PrivateRoute><ManageBookings /></PrivateRoute>} />
        <Route path='/dashboard/availability' element={<PrivateRoute><Availability /></PrivateRoute>} />
        <Route path='/dashboard/plan' element={<PrivateRoute><ManagePlan /></PrivateRoute>} />
        <Route path='/admin/analytics' element={<PrivateRoute><Analytics /></PrivateRoute>} />
        <Route path='/admin/bookings' element={<PrivateRoute><ManageBookings /></PrivateRoute>} />
        <Route path='/admin/availability' element={<PrivateRoute><Availability /></PrivateRoute>} />

        <Route path='/booking/slot' element={<BookingMain /> } />
        <Route path='/booking/details' element={<BookingDetails />} />
        <Route path='/booking/invoice' element={<BookingInvoice />} />
        <Route path='/booking/cancel/:token' element={<CancelBooking />} />

        <Route path='/terms' element={<Terms />} />
        <Route path='/privacy' element={<Privacy />} />

        <Route path="*" element={<NotFound404 />} />
      </Routes>

      <CreateToastr />
    </>
  );
}
