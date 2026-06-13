import React from 'react';
import { Provider } from 'react-redux';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { BrowserRouter } from 'react-router-dom'; // ✅ ADD THIS
import store from './store';
import { MainRoutes } from './routes/MainRoutes';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

const GOOGLE_CLIENT_ID = '783547970512-rsae5o49sf1qrg36da36g127oa9rvkvp.apps.googleusercontent.com';

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Provider store={store}>
        <BrowserRouter>
          <ScrollToTop />
          <Navbar />
          <MainRoutes />
        </BrowserRouter>
      </Provider>
    </GoogleOAuthProvider>
  );
}

export default App;
