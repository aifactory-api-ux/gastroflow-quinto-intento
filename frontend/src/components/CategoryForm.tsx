import React, { useState, useEffect } from 'react';
import { MenuCategory, MenuCategoryCreate, MenuCategoryUpdate } from '../types/menu';

interface CategoryFormProps {
  category?: MenuCategory;
  onSubmit: (data: MenuCategoryCreate | MenuCategoryUpdate) => void;
  loading: boolean;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({ category, onSubmit, loading }) => {
  const [name, setName] = useState(category?.name || '');
  const [description, setDescription] = useState(category?.description || '');
  const [order, setOrder] = useState(category?.order || 0);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || '');
      setOrder(category.order);
    }
  }, [category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (category) {
      onSubmit({
        name: name || undefined,
        description: description || undefined,
        order: order || undefined,
      } as MenuCategoryUpdate);
    } else {
      onSubmit({ name, description: description || null, order });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nombre</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
          rows={3}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Orden</label>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(parseInt(e.target.value) || 0)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Guardando...' : category ? 'Actualizar' : 'Crear'}
      </button>
    </form>
  );
};