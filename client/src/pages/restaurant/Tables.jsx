import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import tableService from '../../services/tableService';
import { getSocket } from '../../socket/socketClient';
import { SOCKET_EVENTS } from '../../constants/index';
import TableCard from '../../components/restaurant/TableCard';
import TableForm from '../../components/restaurant/TableForm';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import SearchBar from '../../components/restaurant/SearchBar';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { showSuccess, showError } from '../../utils/toast';
import { Table, Plus, Filter } from 'lucide-react';

const Tables = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [deleteTableItem, setDeleteTableItem] = useState(null);

  // 1. React Query Fetch Tables
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['tables'],
    queryFn: async () => {
      const res = await tableService.getTables();
      return res?.data?.tables || res?.data || [];
    },
  });

  // 2. Socket.IO Real-Time Listener
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handleTableUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['tables'] });
    };

    socket.on(SOCKET_EVENTS.TABLE_OCCUPIED, handleTableUpdate);
    socket.on(SOCKET_EVENTS.TABLE_AVAILABLE, handleTableUpdate);
    socket.on(SOCKET_EVENTS.TABLE_RESERVED, handleTableUpdate);
    return () => {
      socket.off(SOCKET_EVENTS.TABLE_OCCUPIED, handleTableUpdate);
      socket.off(SOCKET_EVENTS.TABLE_AVAILABLE, handleTableUpdate);
      socket.off(SOCKET_EVENTS.TABLE_RESERVED, handleTableUpdate);
    };
  }, [queryClient]);

  // Mutations
  const createMutation = useMutation({
    mutationFn: (tableData) => tableService.createTable(tableData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables'] });
      showSuccess('Table created successfully!');
      setIsFormOpen(false);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to create table.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => tableService.updateTable(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables'] });
      showSuccess('Table updated successfully!');
      setIsFormOpen(false);
      setSelectedTable(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to update table.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => tableService.deleteTable(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables'] });
      showSuccess('Table deleted successfully!');
      setDeleteTableItem(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to delete table.'),
  });

  const handleSave = (formData) => {
    if (selectedTable?._id) {
      updateMutation.mutate({ id: selectedTable._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const tables = Array.isArray(data) ? data : [];

  // Filter & Search Logic
  const filteredTables = tables.filter((t) => {
    const matchesSearch = t.tableNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesLocation = locationFilter === 'All' || t.location === locationFilter;
    return matchesSearch && matchesStatus && matchesLocation;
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
        title="Failed to Load Tables"
        description="Could not retrieve dining tables."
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
            <Table className="w-6 h-6 text-brand-400" /> Table Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage dining table layouts, seating capacities, and status</p>
        </div>

        <Button
          icon={Plus}
          onClick={() => {
            setSelectedTable(null);
            setIsFormOpen(true);
          }}
        >
          Add New Table
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search table number..." />

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="flex items-center space-x-1 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Status:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 px-3 py-1.5 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Reserved">Reserved</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 px-3 py-1.5 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Locations</option>
            <option value="Indoor">Indoor</option>
            <option value="Outdoor">Outdoor</option>
            <option value="Patio">Patio</option>
            <option value="Bar">Bar</option>
            <option value="VIP">VIP</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {filteredTables.length === 0 ? (
        <EmptyState
          title="No dining tables found"
          description="Try adjusting your filters or click 'Add New Table' to create one."
          icon={Table}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredTables.map((tbl) => (
            <TableCard
              key={tbl._id || tbl.id}
              table={tbl}
              onEdit={(item) => {
                setSelectedTable(item);
                setIsFormOpen(true);
              }}
              onDelete={(item) => setDeleteTableItem(item)}
            />
          ))}
        </div>
      )}

      {/* Table Form Modal */}
      <TableForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedTable(null);
        }}
        onSubmit={handleSave}
        initialData={selectedTable}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />

      {/* Delete Dialog Modal */}
      <DeleteDialog
        isOpen={Boolean(deleteTableItem)}
        onClose={() => setDeleteTableItem(null)}
        onConfirm={() => deleteMutation.mutate(deleteTableItem._id)}
        title={`Delete Table ${deleteTableItem?.tableNumber}?`}
        description="This action will permanently delete the dining table configuration."
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default Tables;
