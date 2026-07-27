import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PageLoader from '../loaders/PageLoader';
import { ROLES } from '../../constants/index';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <PageLoader text="Authenticating session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = user?.role;
  const currentPath = location.pathname;

  // 1. Platform Super Admin Isolation
  if (role === ROLES.SUPER_ADMIN) {
    if (currentPath === '/restaurant/setup' || currentPath.startsWith('/customer/')) {
      return <Navigate to="/platform/dashboard" replace />;
    }
  }

  // 2. Customer Isolation
  if (role === ROLES.CUSTOMER) {
    if (!currentPath.startsWith('/customer/') && currentPath !== '/profile') {
      return <Navigate to="/customer/dashboard" replace />;
    }
  }

  // 3. Restaurant Owner Onboarding Check
  if (role === ROLES.RESTAURANT_ADMIN) {
    const needsOnboarding = !user?.restaurant;
    const isOnboardingPage = currentPath === '/restaurant/setup';

    if (needsOnboarding && !isOnboardingPage) {
      return <Navigate to="/restaurant/setup" replace />;
    }

    if (!needsOnboarding && isOnboardingPage) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  // 4. Staff Landing Route Redirection (If visiting generic root)
  if (currentPath === '/dashboard') {
    if (role === ROLES.WAITER) {
      return <Navigate to="/orders" replace />;
    }
    if (role === ROLES.KITCHEN_STAFF || role === 'Kitchen') {
      return <Navigate to="/kitchen" replace />;
    }
    if (role === ROLES.CASHIER) {
      return <Navigate to="/billing" replace />;
    }
  }

  // 5. Allowed Roles Verification
  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    if (role === ROLES.SUPER_ADMIN) return <Navigate to="/platform/dashboard" replace />;
    if (role === ROLES.CUSTOMER) return <Navigate to="/customer/dashboard" replace />;
    if (role === ROLES.WAITER) return <Navigate to="/orders" replace />;
    if (role === ROLES.KITCHEN_STAFF || role === 'Kitchen') return <Navigate to="/kitchen" replace />;
    if (role === ROLES.CASHIER) return <Navigate to="/billing" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
