import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateToastr = () => {
  return (
    <div>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover
        closeButton={false}
        icon={false}
        limit={3}
        toastStyle={{
          background: '#fff',
          color: '#1a1a1a',
          borderRadius: '12px',
          padding: '14px 18px',
          fontSize: '13px',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
          fontWeight: 500,
          boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
          border: '1px solid #e5e7eb',
          minHeight: 'auto',
          maxWidth: '340px',
          width: 'auto',
          margin: '0 0 8px 0',
        }}
        bodyStyle={{
          padding: 0,
          margin: 0,
          lineHeight: 1.4,
        }}
      />
      <style>{`
        .Toastify__toast-container { width: auto !important; padding: 12px !important; }
        .Toastify__toast--success { border-left: 3px solid #43623D; }
        .Toastify__toast--error { border-left: 3px solid #ef4444; }
        .Toastify__toast--warning { border-left: 3px solid #f59e0b; }
        .Toastify__toast--info { border-left: 3px solid #655CBC; }
        .Toastify__toast-body { padding: 0 !important; }
        .Toastify__toast { margin-bottom: 6px !important; }
      `}</style>
    </div>
  );
}

export default CreateToastr

export const toastr = {
  success: (message, delay = 0) => {
    setTimeout(() => { toast.success(message); }, delay);
  },
  warning: (message, delay = 0) => {
    setTimeout(() => { toast.warning(message); }, delay);
  },
  error: (message, delay = 0) => {
    setTimeout(() => { toast.error(message); }, delay);
  },
  info: (message, delay = 0) => {
    setTimeout(() => { toast.info(message); }, delay);
  },
};
