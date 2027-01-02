import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import CreateToastr from '../utils/toastr';
import { PublicRoute } from '../features/Route/PublicRoute';
import { PrivateRoute } from '../features/Route/PrivateRoute';

const Register = lazy(() => import('../features/Auth/Register'));
const ClaimUsername = lazy(() => import('../features/Auth/ClaimUsername'));
const TrialUpsell = lazy(() => import('../features/Auth/TrialUpsell'));
const Billing = lazy(() => import('../features/Auth/Billing'));
const Create = lazy(() => import('../features/Create/Index'));
const SettingsPage = lazy(() => import('../features/Admin/Admin'));
const Analytics = lazy(() => import('../features/Admin/Analytics'));
const ManagePlan = lazy(() => import('../features/Admin/ManagePlan'));
const DashboardSettings = lazy(() => import('../features/Admin/Settings'));
const Payouts = lazy(() => import('../features/Admin/Payouts'));
const Clients = lazy(() => import('../features/Admin/Clients'));
const Reports = lazy(() => import('../features/Admin/Reports'));
const HomeLanding = lazy(() => import('../pages/HomeLanding'));
const BookingDetails = lazy(() => import('../features/Bookings/AddBookingNew/BookingDetails'));
const BookingInvoice = lazy(() => import('../features/Bookings/AddBookingNew/BookingInvoice'));
const UserProfile = lazy(() => import('../pages/UserProfile'));
const BookingMain = lazy(() => import('../pages/BookingMain'));
const ManageBookings = lazy(() => import('../pages/ManageBookings'));
const Availability = lazy(() => import('../pages/Availability'));
const ProfileSuccess = lazy(() => import('../features/Create/ProfileSuccess'));
const Terms = lazy(() => import('../pages/Terms'));
const Privacy = lazy(() => import('../pages/Privacy'));
const CancelBooking = lazy(() => import('../pages/CancelBooking'));
const PlatformAdmin = lazy(() => import('../pages/PlatformAdmin'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));
const ContactSitter = lazy(() => import('../pages/ContactSitter'));
const ReviewPage = lazy(() => import('../pages/ReviewPage'));
const BlogList = lazy(() => import('../features/Blog/BlogList'));
const BlogPost = lazy(() => import('../features/Blog/BlogPost'));
const NotFound404 = lazy(() => import('../components/NotFound'));

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-[3px] border-[#655CBC] border-t-transparent rounded-full animate-spin" />
  </div>
);

export function MainRoutes() {
  return (
    <>
      <Suspense fallback={<Loader />}>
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
          <Route path='/dashboard/settings' element={<PrivateRoute><DashboardSettings /></PrivateRoute>} />
          <Route path='/dashboard/payouts' element={<PrivateRoute><Payouts /></PrivateRoute>} />
          <Route path='/dashboard/clients' element={<PrivateRoute><Clients /></PrivateRoute>} />
          <Route path='/dashboard/reports' element={<PrivateRoute><Reports /></PrivateRoute>} />
          <Route path='/admin/analytics' element={<PrivateRoute><Analytics /></PrivateRoute>} />
          <Route path='/admin/bookings' element={<PrivateRoute><ManageBookings /></PrivateRoute>} />
          <Route path='/admin/availability' element={<PrivateRoute><Availability /></PrivateRoute>} />

          <Route path='/booking/slot' element={<BookingMain />} />
          <Route path='/booking/details' element={<BookingDetails />} />
          <Route path='/booking/invoice' element={<BookingInvoice />} />
          <Route path='/booking/cancel/:token' element={<CancelBooking />} />

          <Route path='/platform-admin' element={<PlatformAdmin />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/privacy' element={<Privacy />} />

          <Route path='/blog' element={<BlogList />} />
          <Route path='/blog/:slug' element={<BlogPost />} />
          <Route path='/contact/:username' element={<ContactSitter />} />
          <Route path='/review/:username' element={<ReviewPage />} />
          <Route path='/:storeName' element={<UserProfile />} />
          <Route path="*" element={<NotFound404 />} />
        </Routes>
      </Suspense>
      <CreateToastr />
    </>
  );
}
