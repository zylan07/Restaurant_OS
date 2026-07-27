import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import reservationService from '../../services/reservationService';
import tableService from '../../services/tableService';
import ReservationCard from '../../components/reservations/ReservationCard';
import ReservationForm from '../../components/reservations/ReservationForm';
import SearchBar from '../../components/restaurant/SearchBar';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { showSuccess, showError } from '../../utils/toast';
import { Calendar, Plus, Filter } from 'lucide-react';
import useReservations from '../../hooks/useReservations';

const Reservations = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRes, setSelectedRes] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  // 1. Fetch Reservations Hook
  const { reservations, isLoading, isError, refetch, updateStatus } = useReservations();

  // 2. Fetch Tables for Assignment dropdown
  const tablesQuery = useQuery({
    queryKey: ['tables'],
    queryFn: async () => {
      const res = await tableService.getTables();
      return res?.data?.tables || res?.data || [];
    },
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: (data) => reservationService.createReservation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Table reservation booked successfully!');
      setIsFormOpen(false);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to create reservation.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => reservationService.updateReservation(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Reservation updated successfully!');
      setIsFormOpen(false);
      setSelectedRes(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to update reservation.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => reservationService.deleteReservation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      showSuccess('Reservation cancelled & deleted!');
      setDeleteItem(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to delete reservation.'),
  });

  const handleSave = (formData) => {
    if (selectedRes?._id) {
      updateMutation.mutate({ id: selectedRes._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const filteredReservations = reservations.filter((r) => {
    const matchesSearch =
      r.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.customerPhone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.tableNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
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
        title="Failed to Load Reservations"
        description="Could not retrieve table booking records."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Primary Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-brand-400" /> Table Reservations
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage guest bookings, seating schedules, and VIP requests</p>
        </div>

        <Button
          icon={Plus}
          onClick={() => {
            setSelectedRes(null);
            setIsFormOpen(true);
          }}
        >
          New Reservation
        </Button>
      </div>

      {/* Toolbar & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search guest name, phone, table..." />

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Filter Status:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 px-3 py-1.5 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Seated">Seated</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {filteredReservations.length === 0 ? (
        <EmptyState
          title="No reservations found"
          description="Click 'New Reservation' to schedule a guest booking."
          icon={Calendar}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredReservations.map((res) => (
            <ReservationCard
              key={res._id || res.id}
              reservation={res}
              onUpdateStatus={updateStatus}
            />
          ))}
        </div>
      )}

      {/* Reservation Form Modal */}
      <ReservationForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedRes(null);
        }}
        onSubmit={handleSave}
        tables={tablesQuery.data || []}
        initialData={selectedRes}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />

      {/* Delete Confirmation Modal */}
      <DeleteDialog
        isOpen={Boolean(deleteItem)}
        onClose={() => setDeleteItem(null)}
        onConfirm={() => deleteMutation.mutate(deleteItem._id)}
        title={`Cancel Booking for ${deleteItem?.customerName}?`}
        description="This action will cancel and remove the guest reservation."
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default Reservations;
