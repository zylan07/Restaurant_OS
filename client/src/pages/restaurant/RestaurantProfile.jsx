import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import restaurantService from '../../services/restaurantService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { MapPin, Phone, Mail, Clock, Edit, ShieldCheck, Utensils } from 'lucide-react';

const RestaurantProfile = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['restaurant-profile'],
    queryFn: async () => {
      const res = await restaurantService.getRestaurants();
      const list = res?.data?.restaurants || res?.data || [];
      return list[0] || null; // Active restaurant
    },
  });

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to Load Restaurant Profile"
        description="Could not retrieve restaurant details from the server."
        onRetry={refetch}
      />
    );
  }

  const restaurant = data || {
    name: 'RestaurantOS Master Kitchen',
    cuisine: ['Italian', 'Fine Dining', 'Seafood'],
    email: 'admin@restaurantos.com',
    phone: '+1 (555) 019-2834',
    address: { street: '100 Culinary Blvd', city: 'San Francisco', state: 'CA', country: 'USA' },
    openingHours: 'Mon-Sun: 11:00 AM - 11:00 PM',
    description: 'Enterprise flagship venue featuring farm-to-table cuisine and artisanal woodfired sourdough.',
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Cover Banner */}
      <div className="relative rounded-2xl overflow-hidden h-56 sm:h-72 bg-slate-900 border border-slate-800 shadow-xl">
        {restaurant.coverImage ? (
          <img src={restaurant.coverImage} alt={restaurant.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-brand-950 via-slate-900 to-slate-950 flex items-center justify-center">
            <Utensils className="w-16 h-16 text-slate-800" />
          </div>
        )}

        {/* Floating Actions */}
        <div className="absolute top-4 right-4">
          <Link to="/restaurant/settings">
            <Button size="sm" icon={Edit} className="shadow-lg backdrop-blur-md">
              Edit Settings
            </Button>
          </Link>
        </div>

        {/* Logo Badge */}
        <div className="absolute -bottom-6 left-6 sm:left-8 flex items-end space-x-4">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-900 border-4 border-slate-950 overflow-hidden shadow-2xl flex items-center justify-center">
            {restaurant.logo ? (
              <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-black text-brand-400">{restaurant.name?.[0]}</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Profile Info */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 space-y-6">
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-extrabold text-slate-100">{restaurant.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Active Venue
              </span>
            </div>

            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {restaurant.description || 'No description provided.'}
            </p>
          </div>

          {/* Cuisine Tags */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cuisines Served</h4>
            <div className="flex flex-wrap gap-2">
              {(Array.isArray(restaurant.cuisine) ? restaurant.cuisine : [restaurant.cuisine]).map((c, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Contact & Hours Sidebar */}
        <Card title="Venue Operational Info" className="md:col-span-1 space-y-4">
          <div className="space-y-3 text-xs">
            <div className="flex items-start space-x-3 text-slate-300">
              <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-200">Address</p>
                <p className="text-slate-400 mt-0.5">
                  {restaurant.address?.street}, {restaurant.address?.city}, {restaurant.address?.country}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-slate-300">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <p className="font-semibold text-slate-200">Phone</p>
                <p className="text-slate-400">{restaurant.phone || 'N/A'}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-slate-300">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <p className="font-semibold text-slate-200">Email</p>
                <p className="text-slate-400 truncate">{restaurant.email || 'N/A'}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 text-slate-300 pt-2 border-t border-slate-800">
              <Clock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-200">Business Hours</p>
                <p className="text-slate-400 mt-0.5">{restaurant.openingHours || '11:00 AM - 10:00 PM'}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RestaurantProfile;
