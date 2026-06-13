// Test utilities — wraps components with required providers
import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './store/slice/authSlice';
import formReducer from './store/slice/formSlice';
import profileReducer from './store/slice/profileSlice';
import homeReducer from './store/slice/homeSliceNew';
import bookingReducer from './store/slice/bookingSlice';

export function createTestStore(preloadedState = {}) {
  return configureStore({
    reducer: {
      auth: authReducer,
      form: formReducer,
      profile: profileReducer,
      homeNew: homeReducer,
      bookingForm: bookingReducer,
    },
    preloadedState,
  });
}

export function renderWithProviders(ui, { store, ...options } = {}) {
  const testStore = store || createTestStore();

  function Wrapper({ children }) {
    return (
      <Provider store={testStore}>
        <BrowserRouter>
          {children}
        </BrowserRouter>
      </Provider>
    );
  }

  return { ...render(ui, { wrapper: Wrapper, ...options }), store: testStore };
}

// Mock sessionStorage
export function mockSessionStorage(data = {}) {
  const defaults = {
    jwt_token: 'test-token',
    userId: '1',
    isNewUser: 'false',
    userName: 'TestUser',
    ...data,
  };
  Object.entries(defaults).forEach(([key, value]) => {
    sessionStorage.setItem(key, value);
  });
}

export function clearMockStorage() {
  sessionStorage.clear();
}
