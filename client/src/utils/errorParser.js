/**
 * Axios API Error Parsing Utility
 */

export const parseApiError = (error) => {
  if (!error) return 'An unexpected error occurred.';

  if (error.response) {
    // Server responded with non-2xx status
    const data = error.response.data;

    if (data?.message) return data.message;
    if (data?.error) return data.error;
    if (data?.errors && Array.isArray(data.errors)) {
      return data.errors.map((e) => e.msg || e.message || JSON.stringify(e)).join(', ');
    }

    switch (error.response.status) {
      case 400: return 'Bad request. Please check input parameters.';
      case 401: return 'Authentication required. Please log in.';
      case 403: return 'Access denied. You lack permissions.';
      case 404: return 'Requested resource not found.';
      case 422: return 'Validation failed. Please verify form inputs.';
      case 429: return 'Too many requests. Please try again later.';
      case 500: return 'Internal server error. Please try again later.';
      case 503: return 'Service unavailable. Server is under maintenance.';
      default: return `Server error (${error.response.status}).`;
    }
  }

  if (error.request) {
    // Request sent but no response received (network failure / server down)
    return 'Unable to reach RestaurantOS server. Check connection.';
  }

  return error.message || 'An unexpected client-side error occurred.';
};
