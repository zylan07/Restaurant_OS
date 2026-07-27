import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import orderService from '../../services/orderService';
import tableService from '../../services/tableService';
import menuItemService from '../../services/menuItemService';
import OrderCard from '../../components/orders/OrderCard';
import OrderTable from '../../components/orders/OrderTable';
import OrderForm from '../../components/orders/OrderForm';
import SearchBar from '../../components/restaurant/SearchBar';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { showSuccess, showError } from '../../utils/toast';
import { ShoppingBag, Plus, LayoutGrid, List, Filter } from 'lucide-react';
import useOrders from '../../hooks/useOrders';

const OrderList = () => {
  const queryClient = useQueryClient();
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteOrderItem, setDeleteOrderItem] = useState(null);

  // 1. Fetch Orders via useOrders Hook with Socket.IO Listener
  const { orders, isLoading, isError, refetch } = useOrders();

  // 2. Fetch Auxiliary Data (Tables & Menu Items for Order Creation)
  const tablesQuery = useQuery({
    queryKey: ['tables'],
    queryFn: async () => {
      const res = await tableService.getTables();
      return res?.data?.tables || res?.data || [];
    },
  });

  const menuItemsQuery = useQuery({
    queryKey: ['menu-items'],
    queryFn: async () => {
      const res = await menuItemService.getMenuItems();
      return res?.data?.items || res?.data || [];
    },
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: (data) => orderService.createOrder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      showSuccess('Order created successfully!');
      setIsFormOpen(false);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to create order.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => orderService.updateOrder(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      showSuccess('Order updated successfully!');
      setIsFormOpen(false);
      setSelectedOrder(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to update order.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => orderService.deleteOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      showSuccess('Order cancelled & deleted!');
      setDeleteOrderItem(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to delete order.'),
  });

  const handleSave = (formData) => {
    if (selectedOrder?._id) {
      updateMutation.mutate({ id: selectedOrder._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.tableNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o._id?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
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
        title="Failed to Load Orders"
        description="Could not sync order records from server."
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
            <ShoppingBag className="w-6 h-6 text-brand-400" /> Orders Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">Live POS orders, table billing, and workflow statuses</p>
        </div>

        <Button
          icon={Plus}
          onClick={() => {
            setSelectedOrder(null);
            setIsFormOpen(true);
          }}
        >
          Create Order
        </Button>
      </div>

      {/* Toolbar & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search orders, tables, customer..." />

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Status:</span>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 px-3 py-1.5 focus:outline-none focus:border-brand-500"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Preparing">Preparing</option>
            <option value="Ready">Ready</option>
            <option value="Served">Served</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* View Toggle */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1 rounded ${viewMode === 'table' ? 'bg-slate-800 text-brand-400' : 'text-slate-500'}`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1 rounded ${viewMode === 'grid' ? 'bg-slate-800 text-brand-400' : 'text-slate-500'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Display */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          description="Click 'Create Order' to submit a new table ticket."
          icon={ShoppingBag}
        />
      ) : viewMode === 'table' ? (
        <div className="glass-panel rounded-xl p-4 border border-slate-800/80">
          <OrderTable
            orders={filteredOrders}
            onViewDetails={(item) => {
              setSelectedOrder(item);
              setIsFormOpen(true);
            }}
            onEdit={(item) => {
              setSelectedOrder(item);
              setIsFormOpen(true);
            }}
            onDelete={(item) => setDeleteOrderItem(item)}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredOrders.map((ord) => (
            <OrderCard
              key={ord._id || ord.id}
              order={ord}
              onViewDetails={(item) => {
                setSelectedOrder(item);
                setIsFormOpen(true);
              }}
            />
          ))}
        </div>
      )}

      {/* Order Form Modal */}
      <OrderForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedOrder(null);
        }}
        onSubmit={handleSave}
        tables={tablesQuery.data || []}
        menuItems={menuItemsQuery.data || []}
        initialData={selectedOrder}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />

      {/* Delete Confirmation Modal */}
      <DeleteDialog
        isOpen={Boolean(deleteOrderItem)}
        onClose={() => setDeleteOrderItem(null)}
        onConfirm={() => deleteMutation.mutate(deleteOrderItem._id)}
        title={`Cancel Order #${deleteOrderItem?._id?.slice(-6)}?`}
        description="This action will cancel and remove the order from active workflows."
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default OrderList;
