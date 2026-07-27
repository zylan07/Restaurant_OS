import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import menuCategoryService from '../../services/menuCategoryService';
import CategoryCard from '../../components/restaurant/CategoryCard';
import CategoryForm from '../../components/restaurant/CategoryForm';
import DeleteDialog from '../../components/restaurant/DeleteDialog';
import SearchBar from '../../components/restaurant/SearchBar';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import { showSuccess, showError } from '../../utils/toast';
import { UtensilsCrossed, Plus } from 'lucide-react';

const MenuCategories = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  // 1. Fetch Categories
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['menu-categories'],
    queryFn: async () => {
      const res = await menuCategoryService.getCategories();
      return res?.data?.categories || res?.data || [];
    },
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: (data) => menuCategoryService.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      showSuccess('Menu category created successfully!');
      setIsFormOpen(false);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to create category.'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => menuCategoryService.updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      showSuccess('Menu category updated successfully!');
      setIsFormOpen(false);
      setSelectedCategory(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to update category.'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => menuCategoryService.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      showSuccess('Menu category deleted successfully!');
      setDeleteItem(null);
    },
    onError: (err) => showError(err.parsedMessage || 'Failed to delete category.'),
  });

  const handleSave = (formData) => {
    if (selectedCategory?._id) {
      updateMutation.mutate({ id: selectedCategory._id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const categories = Array.isArray(data) ? data : [];
  const filteredCategories = categories.filter((c) =>
    c.name?.toLowerCase().includes(searchTerm.toLowerCase())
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
        title="Failed to Load Categories"
        description="Could not retrieve menu categories."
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
            <UtensilsCrossed className="w-6 h-6 text-brand-400" /> Menu Categories
          </h1>
          <p className="text-xs text-slate-400 mt-1">Organize menu items into structured dining categories</p>
        </div>

        <Button
          icon={Plus}
          onClick={() => {
            setSelectedCategory(null);
            setIsFormOpen(true);
          }}
        >
          Add Category
        </Button>
      </div>

      {/* Search Toolbar */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl backdrop-blur-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search categories..." />
      </div>

      {/* Grid Display */}
      {filteredCategories.length === 0 ? (
        <EmptyState
          title="No menu categories found"
          description="Click 'Add Category' to create your first category."
          icon={UtensilsCrossed}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map((cat) => (
            <CategoryCard
              key={cat._id || cat.id}
              category={cat}
              onEdit={(item) => {
                setSelectedCategory(item);
                setIsFormOpen(true);
              }}
              onDelete={(item) => setDeleteItem(item)}
            />
          ))}
        </div>
      )}

      {/* Category Form Modal */}
      <CategoryForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedCategory(null);
        }}
        onSubmit={handleSave}
        initialData={selectedCategory}
        isLoading={createMutation.isLoading || updateMutation.isLoading}
      />

      {/* Delete Dialog Modal */}
      <DeleteDialog
        isOpen={Boolean(deleteItem)}
        onClose={() => setDeleteItem(null)}
        onConfirm={() => deleteMutation.mutate(deleteItem._id)}
        title={`Delete Category "${deleteItem?.name}"?`}
        description="Deleting a category will unassign associated menu items."
        isLoading={deleteMutation.isLoading}
      />
    </div>
  );
};

export default MenuCategories;
