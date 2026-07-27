import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import ProtectedLayout from '../layouts/ProtectedLayout';

// Route Guards & Loaders
import ProtectedRoute from '../components/common/ProtectedRoute';
import PublicRoute from '../components/common/PublicRoute';
import PageLoader from '../components/loaders/PageLoader';
import { ROLES } from '../constants/index';

// Lazy Loaded Page Components
const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Profile = lazy(() => import('../pages/Profile'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const NotFound = lazy(() => import('../pages/NotFound'));

// Multi-Tenant Portals
const PlatformLogin = lazy(() => import('../pages/platform/PlatformLogin'));
const PlatformDashboard = lazy(() => import('../pages/platform/PlatformDashboard'));
const CustomerPortal = lazy(() => import('../pages/customer/CustomerPortal'));

// Restaurant Management Pages
const RestaurantOnboarding = lazy(() => import('../pages/restaurant/RestaurantOnboarding'));
const RestaurantProfile = lazy(() => import('../pages/restaurant/RestaurantProfile'));
const RestaurantSettings = lazy(() => import('../pages/restaurant/RestaurantSettings'));
const Tables = lazy(() => import('../pages/restaurant/Tables'));
const MenuCategories = lazy(() => import('../pages/restaurant/MenuCategories'));
const MenuItems = lazy(() => import('../pages/restaurant/MenuItems'));

// Operations Pages
const OrderList = lazy(() => import('../pages/orders/OrderList'));
const KitchenDashboard = lazy(() => import('../pages/kitchen/KitchenDashboard'));
const Reservations = lazy(() => import('../pages/reservations/Reservations'));
const Inventory = lazy(() => import('../pages/inventory/Inventory'));
const Bills = lazy(() => import('../pages/billing/Bills'));
const Notifications = lazy(() => import('../pages/notifications/Notifications'));

// AI Workspace Master Page
const AIWorkspace = lazy(() => import('../pages/ai/AIWorkspace'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader text="Loading Workspace View..." />}>
      <Routes>
        {/* Public Routes wrapped in PublicLayout */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route path="/platform/login" element={<PlatformLogin />} />
        </Route>

        {/* Onboarding Wizard Route */}
        <Route
          path="/restaurant/setup"
          element={
            <ProtectedRoute allowedRoles={[ROLES.RESTAURANT_ADMIN]}>
              <RestaurantOnboarding />
            </ProtectedRoute>
          }
        />

        {/* Platform Super Admin Dashboard Route */}
        <Route
          path="/platform/dashboard"
          element={
            <ProtectedRoute allowedRoles={[ROLES.SUPER_ADMIN]}>
              <PlatformDashboard />
            </ProtectedRoute>
          }
        />

        {/* Guest Customer Portal Route */}
        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute allowedRoles={[ROLES.CUSTOMER]}>
              <CustomerPortal />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes wrapped in ProtectedLayout */}
        <Route
          element={
            <ProtectedRoute>
              <ProtectedLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />

          {/* Restaurant Management Module Routes */}
          <Route path="/restaurant/profile" element={<RestaurantProfile />} />
          <Route path="/restaurant/settings" element={<RestaurantSettings />} />
          <Route path="/tables" element={<Tables />} />
          <Route path="/menu-categories" element={<MenuCategories />} />
          <Route path="/menu" element={<MenuItems />} />

          {/* Operations Module Routes */}
          <Route path="/orders" element={<OrderList />} />
          <Route path="/kitchen" element={<KitchenDashboard />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/billing" element={<Bills />} />
          <Route path="/notifications" element={<Notifications />} />

          {/* AI Workspace Module Route */}
          <Route path="/ai" element={<AIWorkspace />} />
        </Route>

        {/* 404 Not Found Catch-All */}
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
