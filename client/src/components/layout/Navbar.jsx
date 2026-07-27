import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Utensils, LogOut, User, LayoutDashboard, Sparkles, Key } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center space-x-3 group">
        <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 group-hover:scale-105 transition-transform">
          <Utensils className="w-5 h-5" />
        </div>
        <div>
          <span className="text-lg font-black text-slate-100 tracking-tight">RestaurantOS</span>
          <span className="block text-[10px] text-brand-400 font-semibold tracking-wider uppercase -mt-1">Enterprise Platform</span>
        </div>
      </Link>

      {/* Navigation Actions */}
      <div className="flex items-center space-x-3">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">
              <Button size="sm" variant="ghost" icon={LayoutDashboard}>
                Dashboard
              </Button>
            </Link>

            <Link to="/ai">
              <Button size="sm" variant="secondary" icon={Sparkles} className="hidden sm:inline-flex">
                AI Workspace
              </Button>
            </Link>

            <Link to="/profile">
              <Button size="sm" variant="ghost" icon={User}>
                {user?.name || 'Profile'}
              </Button>
            </Link>

            <Button size="sm" variant="danger" icon={LogOut} onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button size="sm" variant="ghost" icon={Key}>
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm" variant="primary">
                Get Started
              </Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
