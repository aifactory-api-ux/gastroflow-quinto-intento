import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CategoryForm } from '../../components/CategoryForm';
import { MenuCategory, MenuCategoryCreate, MenuCategoryUpdate } from '../../types/menu';
import { useMenu } from '../../hooks/useMenu';

export const AdminCategories: React.FC = () => {
  const { menu, loading, error, refreshMenu } = useMenu();
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (menu) {
      setCategories(menu.categories);
    }
  }, [menu]);

  const handleCreate = async (data: MenuCategoryCreate | MenuCategoryUpdate) => {
    setFormLoading(true);
    setFormError(null);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:23001'}/api/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create category');
      await refreshMenu();
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Error creating category');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data: MenuCategoryCreate | MenuCategoryUpdate) => {
    if (!editingCategory) return;
    setFormLoading(true);
    setFormError(null);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:23001'}/api/categories/${editingCategory.id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
          body: JSON.stringify(data),
        }
      );
      if (!response.ok) throw new Error('Failed to update category');
      await refreshMenu();
      setEditingCategory(null);
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Error updating category');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) return;
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:23001'}/api/categories/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );
      if (!response.ok) throw new Error('Failed to delete category');
      await refreshMenu();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error deleting category');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Gestionar Categorías</h1>
          <button onClick={() => window.location.href = '/admin'} className="text-blue-600 hover:underline">
            Volver al panel
          </button>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => { setShowForm(!showForm); setEditingCategory(null); }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {showForm ? 'Cancelar' : 'Nueva Categoría'}
          </button>
        </div>
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}
            </h2>
            <CategoryForm
              category={editingCategory || undefined}
              onSubmit={editingCategory ? handleUpdate : handleCreate}
              loading={formLoading}
            />
            {formError && <p className="text-red-600 mt-2">{formError}</p>}
          </div>
        )}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orden</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="px-6 py-4">{cat.order}</td>
                  <td className="px-6 py-4 font-medium">{cat.name}</td>
                  <td className="px-6 py-4 text-gray-600">{cat.description || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => { setEditingCategory(cat); setShowForm(true); }}
                      className="text-blue-600 hover:underline mr-4"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};