import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../api/axiosInstance';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { showSuccess, showError } from '../../utils/toast';
import {
  Building2,
  Users,
  DollarSign,
  Activity,
  ShieldCheck,
  Server,
  Sparkles,
  CheckCircle2,
  XCircle,
  Search,
} from 'lucide-react';

const PlatformDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('venues'); // 'venues' | 'owners' | 'system'
  const queryClient = useQueryClient();

  const { data: statsData, isLoading: isStatsLoading, isError: isStatsError, refetch } = useQuery({
    queryKey: ['platform-stats'],
    queryFn: async () => {
      const res = await axiosInstance.get('/platform/stats');
      return res.data?.data || res.data;
    },
  });

  const { data: restaurantsData, isLoading: isVenuesLoading } = useQuery({
    queryKey: ['platform-restaurants'],
    queryFn: async () => {
      const res = await axiosInstance.get('/platform/restaurants');
      return res.data?.data?.restaurants || res.data?.restaurants || [];
    },
  });

  const { data: ownersData, isLoading: isOwnersLoading } = useQuery({
    queryKey: ['platform-owners'],
    queryFn: async () => {
      const res = await axiosInstance.get('/platform/owners');
      return res.data?.data?.owners || res.data?.owners || [];
    },
  });

  const toggleStatusMutation = useMutation({
    mutationFn: (id) => axiosInstance.put(`/platform/restaurants/${id}/status`),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['platform-restaurants'] });
      queryClient.invalidateQueries({ queryKey: ['platform-stats'] });
      const msg = res.data?.message || 'Restaurant status updated.';
      showSuccess(msg);
    },
    onError: (err) => {
      showError(err.response?.data?.message || 'Failed to update restaurant status.');
    },
  });

  if (isStatsLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isStatsError) {
    return (
      <ErrorState
        title="Failed to Load Platform Analytics"
        description="Could not retrieve platform metrics from server."
        onRetry={refetch}
      />
    );
  }

  const stats = statsData?.stats || {};
  const health = statsData?.systemHealth || {};
  const restaurants = Array.isArray(restaurantsData) ? restaurantsData : [];
  const owners = Array.isArray(ownersData) ? ownersData : [];

  const filteredRestaurants = restaurants.filter(
    (r) =>
      r.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.slug?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/20">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Platform Super Admin Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 flex items-center gap-2">
            <Server className="w-7 h-7 text-rose-500" /> RestaurantOS Enterprise Cloud
          </h1>
          <p className="text-xs text-slate-400">
            Multi-tenant SaaS monitoring, venue subscriptions, owner directory, and system health
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" icon={Activity} onClick={refetch}>
            Refresh Analytics
          </Button>
        </div>
      </div>

      {/* Overview Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Total Venues</span>
            <Building2 className="w-5 h-5 text-brand-400" />
          </div>
          <div className="text-2xl font-black text-slate-100 mt-2">{stats.totalRestaurants || 0}</div>
          <span className="text-[11px] text-emerald-400 font-medium">{stats.activeRestaurants || 0} Active Subscriptions</span>
        </Card>

        <Card className="p-4 border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Registered Owners</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-slate-100 mt-2">{stats.totalOwners || 0}</div>
          <span className="text-[11px] text-slate-400 font-medium">Restaurant Admins</span>
        </Card>

        <Card className="p-4 border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Monthly SaaS Revenue</span>
            <DollarSign className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 mt-2">${(stats.monthlyRevenue || 0).toLocaleString()}</div>
          <span className="text-[11px] text-slate-400 font-medium">$199 / mo per venue</span>
        </Card>

        <Card className="p-4 border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">System Uptime</span>
            <Activity className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-slate-100 mt-2">{health.uptimeScore || 99.98}%</div>
          <span className="text-[11px] text-emerald-400 font-medium">MongoDB Atlas Active</span>
        </Card>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveTab('venues')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'venues'
                ? 'bg-rose-600 text-white shadow-lg'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Venues ({restaurants.length})
          </button>
          <button
            onClick={() => setActiveTab('owners')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'owners'
                ? 'bg-rose-600 text-white shadow-lg'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Restaurant Owners ({owners.length})
          </button>
          <button
            onClick={() => setActiveTab('system')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'system'
                ? 'bg-rose-600 text-white shadow-lg'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            System Health & AI Engine
          </button>
        </div>

        {activeTab === 'venues' && (
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search venue name..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-rose-500"
            />
          </div>
        )}
      </div>

      {/* Tab 1: Venues Directory */}
      {activeTab === 'venues' && (
        <Card className="border-slate-800 overflow-hidden">
          {isVenuesLoading ? (
            <div className="py-12 flex justify-center">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Restaurant Venue</th>
                    <th className="py-3 px-4">Slug Identifier</th>
                    <th className="py-3 px-4">Contact Email</th>
                    <th className="py-3 px-4">Currency / Tax</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredRestaurants.map((venue) => (
                    <tr key={venue._id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-100 flex items-center space-x-2.5">
                        {venue.logo ? (
                          <img src={venue.logo} alt={venue.name} className="w-7 h-7 rounded-lg object-cover" />
                        ) : (
                          <div className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center text-xs font-bold">
                            🏪
                          </div>
                        )}
                        <span>{venue.name}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400">{venue.slug}</td>
                      <td className="py-3 px-4 text-slate-300">{venue.email || 'N/A'}</td>
                      <td className="py-3 px-4 text-slate-400">
                        {venue.currency || 'USD'} ({venue.taxPercentage || 8.5}%)
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            venue.isActive !== false
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {venue.isActive !== false ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" /> <span>Active</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3 h-3" /> <span>Suspended</span>
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button
                          size="xs"
                          variant={venue.isActive !== false ? 'secondary' : 'primary'}
                          onClick={() => toggleStatusMutation.mutate(venue._id)}
                          isLoading={toggleStatusMutation.isLoading}
                        >
                          {venue.isActive !== false ? 'Suspend Venue' : 'Activate Venue'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* Tab 2: Owners Directory */}
      {activeTab === 'owners' && (
        <Card className="border-slate-800 overflow-hidden">
          {isOwnersLoading ? (
            <div className="py-12 flex justify-center">
              <LoadingSpinner size="md" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 uppercase font-bold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Owner Name</th>
                    <th className="py-3 px-4">Email Address</th>
                    <th className="py-3 px-4">Phone Number</th>
                    <th className="py-3 px-4">Assigned Venue</th>
                    <th className="py-3 px-4">Registered Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {owners.map((owner) => (
                    <tr key={owner._id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-100">{owner.name}</td>
                      <td className="py-3 px-4 text-slate-300">{owner.email}</td>
                      <td className="py-3 px-4 text-slate-400">{owner.phone || 'N/A'}</td>
                      <td className="py-3 px-4 text-brand-400 font-medium">
                        {owner.restaurant?.name || 'Onboarding Pending'}
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {new Date(owner.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* Tab 3: System Health */}
      {activeTab === 'system' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Server className="w-5 h-5 text-emerald-400" /> Database & Gateway Infrastructure
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">Database Server</span>
                <span className="text-emerald-400 font-bold">{health.database}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">Real-Time Gateway</span>
                <span className="text-emerald-400 font-bold">{health.socketGateway}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">System Uptime</span>
                <span className="text-slate-100 font-bold">{health.uptimeScore}%</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" /> Google Gemini 2.5 AI Analytics Engine
            </h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">AI Operational Status</span>
                <span className="text-purple-400 font-bold">{health.aiEngine}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800">
                <span className="text-slate-400">Supported Modules</span>
                <span className="text-slate-100 font-bold">Assistant, Menu, Waste, Sales, Health</span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default PlatformDashboard;
