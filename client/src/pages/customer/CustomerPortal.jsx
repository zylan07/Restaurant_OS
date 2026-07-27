import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Calendar, Heart, QrCode, User, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const CustomerPortal = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-4 sm:p-6">
      {/* Customer Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-950/40 via-slate-900 to-slate-950 border border-brand-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <User className="w-6 h-6 text-brand-400" /> Guest Dining Portal
          </h1>
          <p className="text-xs text-slate-400">
            Welcome, <strong className="text-slate-200">{user?.name || 'Guest Diner'}</strong>! View your active reservations, past orders, and QR menus.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button icon={QrCode} size="sm">
            Scan Table QR Menu
          </Button>
        </div>
      </div>

      {/* Grid Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-5 border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-400" /> Table Reservations
            </h3>
            <span className="text-[10px] bg-brand-500/10 text-brand-400 px-2 py-0.5 rounded-full font-bold">Active</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Reserve dining tables ahead of time at your favorite RestaurantOS venues.
          </p>
          <div className="pt-2">
            <Button size="xs" variant="secondary" className="w-full">
              Book Table
            </Button>
          </div>
        </Card>

        <Card className="p-5 border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-emerald-400" /> Order History
            </h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">Receipts</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Track live order progress from kitchen to table and inspect digital bills.
          </p>
          <div className="pt-2">
            <Button size="xs" variant="secondary" className="w-full">
              View Past Orders
            </Button>
          </div>
        </Card>

        <Card className="p-5 border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" /> Favorite Dishes
            </h3>
            <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded-full font-bold">Saved</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Save favorite culinary dishes and re-order with one click.
          </p>
          <div className="pt-2">
            <Button size="xs" variant="secondary" className="w-full">
              Browse Menu
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CustomerPortal;
