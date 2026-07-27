import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import inventoryService from '../../services/inventoryService';
import useInventory from '../../hooks/useInventory';
import InventoryCard from '../../components/inventory/InventoryCard';
import InventoryForm from '../../components/inventory/InventoryForm';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/restaurant/SearchBar';
import Modal from '../../components/ui/Modal';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import { showSuccess, showError } from '../../utils/toast';
import { Package, Plus } from 'lucide-react';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const queryClient = useQueryClient();
  const { inventory, isLoading, isError, refetch } = useInventory();

  const createMutation = useMutation({
    mutationFn: (formData) => inventoryService.createItem(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      showSuccess('Inventory item added successfully!');
      setIsFormOpen(false);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to create inventory item.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => inventoryService.updateItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      showSuccess('Inventory item updated successfully!');
      setEditingItem(null);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to update inventory item.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => inventoryService.deleteItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory'] });
      showSuccess('Inventory item deleted.');
      setDeletingItem(null);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to delete inventory item.');
    },
  });

  const filteredItems = inventory.filter(
    (item) =>
      item.ingredientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        title="Failed to Load Inventory"
        description="Could not retrieve stock levels from server."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Package className="w-6 h-6 text-brand-400" /> Inventory Control
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage ingredient stock levels, reorder thresholds, and suppliers</p>
        </div>

        <div className="flex items-center space-x-3">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search ingredients..."
            className="w-full sm:w-64"
          />
          <Button icon={Plus} onClick={() => setIsFormOpen(true)}>
            Add Ingredient
          </Button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <Card>
          <EmptyState
            title="No Inventory Items"
            description="Add kitchen ingredients to track stock and minimum reorder alerts."
            icon={Package}
            action={
              <Button icon={Plus} onClick={() => setIsFormOpen(true)}>
                Add First Item
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <InventoryCard
              key={item._id}
              item={item}
              onEdit={(i) => setEditingItem(i)}
              onDelete={(i) => setDeletingItem(i)}
            />
          ))}
        </div>
      )}

      {/* Modal: Create Item */}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Add New Ingredient Item">
        <InventoryForm onSubmit={(data) => createMutation.mutate(data)} isLoading={createMutation.isLoading} />
      </Modal>

      {/* Modal: Edit Item */}
      <Modal isOpen={Boolean(editingItem)} onClose={() => setEditingItem(null)} title="Edit Ingredient Item">
        <InventoryForm
          initialData={editingItem}
          onSubmit={(data) => updateMutation.mutate({ id: editingItem._id, data })}
          isLoading={updateMutation.isLoading}
        />
      </Modal>

      {/* Modal: Delete Item */}
      <DeleteDialog
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        onConfirm={() => deleteMutation.mutate(deletingItem._id)}
        title="Delete Ingredient"
        description={`Are you sure you want to remove ${deletingItem?.ingredientName || deletingItem?.name}?`}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default Inventory;
