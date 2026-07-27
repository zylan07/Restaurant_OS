import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import menuItemService from '../../services/menuItemService';
import menuCategoryService from '../../services/menuCategoryService';
import MenuItemCard from '../../components/restaurant/MenuItemCard';
import MenuItemForm from '../../components/restaurant/MenuItemForm';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/restaurant/SearchBar';
import Modal from '../../components/ui/Modal';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import { showSuccess, showError } from '../../utils/toast';
import { Utensils, Plus } from 'lucide-react';

const MenuItems = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const queryClient = useQueryClient();

  const { data: menuData, isLoading, isError, refetch } = useQuery({
    queryKey: ['menu-items'],
    queryFn: async () => {
      const res = await menuItemService.getMenuItems();
      return res?.data?.items || res?.data || [];
    },
  });

  const { data: catData } = useQuery({
    queryKey: ['menu-categories'],
    queryFn: async () => {
      const res = await menuCategoryService.getCategories();
      return res?.data?.categories || res?.data || [];
    },
  });

  const createMutation = useMutation({
    mutationFn: (formData) => menuItemService.createMenuItem(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
      showSuccess('Menu dish added successfully!');
      setIsFormOpen(false);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to create menu item.');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, formData }) => menuItemService.updateMenuItem(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
      showSuccess('Menu dish updated successfully!');
      setEditingItem(null);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to update menu item.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => menuItemService.deleteMenuItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-items'] });
      showSuccess('Menu dish deleted.');
      setDeletingItem(null);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to delete menu item.');
    },
  });

  const items = Array.isArray(menuData) ? menuData : [];
  const categories = Array.isArray(catData) ? catData : [];

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === 'ALL' ||
      item.category === selectedCategory ||
      item.category?._id === selectedCategory;
    return matchesSearch && matchesCat;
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
        title="Failed to Load Menu Items"
        description="Could not retrieve digital menu dishes from server."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Utensils className="w-6 h-6 text-brand-400" /> Digital Menu Dishes
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage culinary dishes, prices, descriptions, and category tags</p>
        </div>

        <div className="flex items-center space-x-3">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search dishes..."
            className="w-full sm:w-56"
          />
          <Button icon={Plus} onClick={() => setIsFormOpen(true)}>
            Add Dish
          </Button>
        </div>
      </div>

      {/* Category Pills Bar */}
      {categories.length > 0 && (
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
              selectedCategory === 'ALL'
                ? 'bg-brand-500 text-slate-950'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Dishes ({items.length})
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              onClick={() => setSelectedCategory(c._id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                selectedCategory === c._id
                  ? 'bg-brand-500 text-slate-950'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <Card>
          <EmptyState
            title="No Menu Dishes Found"
            description="Create dishes to display on digital guest menus and POS ordering terminals."
            icon={Utensils}
            action={
              <Button icon={Plus} onClick={() => setIsFormOpen(true)}>
                Create First Dish
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item._id}
              item={item}
              onEdit={(i) => setEditingItem(i)}
              onDelete={(i) => setDeletingItem(i)}
            />
          ))}
        </div>
      )}

      {/* Modal: Create Item */}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Create New Menu Dish">
        <MenuItemForm
          categories={categories}
          onSubmit={(formData) => createMutation.mutate(formData)}
          isLoading={createMutation.isLoading}
        />
      </Modal>

      {/* Modal: Edit Item */}
      <Modal isOpen={Boolean(editingItem)} onClose={() => setEditingItem(null)} title="Edit Menu Dish">
        <MenuItemForm
          initialData={editingItem}
          categories={categories}
          onSubmit={(formData) => updateMutation.mutate({ id: editingItem._id, formData })}
          isLoading={updateMutation.isLoading}
        />
      </Modal>

      {/* Modal: Delete Item */}
      <DeleteDialog
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        onConfirm={() => deleteMutation.mutate(deletingItem._id)}
        title="Delete Menu Item"
        description={`Are you sure you want to delete ${deletingItem?.name}?`}
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default MenuItems;
