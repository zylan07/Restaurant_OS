import toast from 'react-hot-toast';

/**
 * Toast Notification Helpers
 */

export const showSuccess = (message, options = {}) => {
  return toast.success(message, {
    duration: 4000,
    position: 'top-right',
    style: {
      background: '#1e293b',
      color: '#f8fafc',
      border: '1px solid rgba(34, 197, 94, 0.3)',
    },
    ...options,
  });
};

export const showError = (message, options = {}) => {
  return toast.error(message, {
    duration: 5000,
    position: 'top-right',
    style: {
      background: '#1e293b',
      color: '#f8fafc',
      border: '1px solid rgba(239, 68, 68, 0.3)',
    },
    ...options,
  });
};

export const showWarning = (message, options = {}) => {
  return toast(message, {
    icon: '⚠️',
    duration: 4000,
    position: 'top-right',
    style: {
      background: '#1e293b',
      color: '#f8fafc',
      border: '1px solid rgba(245, 158, 11, 0.3)',
    },
    ...options,
  });
};

export const showInfo = (message, options = {}) => {
  return toast(message, {
    icon: 'ℹ️',
    duration: 4000,
    position: 'top-right',
    style: {
      background: '#1e293b',
      color: '#f8fafc',
      border: '1px solid rgba(59, 130, 246, 0.3)',
    },
    ...options,
  });
};

export default {
  success: showSuccess,
  error: showError,
  warning: showWarning,
  info: showInfo,
};
