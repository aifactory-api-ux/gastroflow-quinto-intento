import React, { useEffect, useState } from 'react';
import { ProductForm } from '../../components/ProductForm';
import { ProductImageUpload } from '../../components/ProductImageUpload';
import { MenuProduct, MenuProductCreate, MenuProductUpdate, MenuCategory } from '../../types/menu';
import { useMenu } from '../../hooks/useMenu';

export const AdminProducts: React.FC = () => {
  const { menu, loading, error, refreshMenu } = useMenu();
  const [products, setProducts] = useState<MenuProduct[]>([]);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [editingProduct, setEditingProduct] = useState<MenuProduct | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:23001';

  useEffect(() => {
    if (menu) {
      setProducts(menu.products);
      setCategories(menu.categories);
    }
  }, [menu]);

  const handleCreate = async (data: MenuProductCreate | MenuProductUpdate) => {
    setFormLoading(true);
    setFormError(null);
    try {
      const response = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create product');
      await refreshMenu();
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Error creating product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (data: MenuProductCreate | MenuProductUpdate) => {
    if (!editingProduct) return;
    setFormLoading(true);
    setFormError(null);
    try {
      const response = await fetch(`${API_URL}/api/products/${editingProduct.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update product');
      await refreshMenu();
      setEditingProduct(null);
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Error updating product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
      });
      if (!response.ok) throw new Error('Failed to delete product');
      await refreshMenu();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error deleting product');
    }
  };

  const handleImageUpload = async (productId: number, file: File) => {
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await fetch(`${API_URL}/api/products/${productId}/image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to upload image');
      await refreshMenu();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error uploading image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleImageDelete = async (productId: number) => {
    try {
      const response = await fetch(`${API_URL}/api/products/${productId}/image`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
      });
      if (!response.ok) throw new Error('Failed to delete image');
      await refreshMenu();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error deleting image');
    }
  };

  const getCategoryName = (categoryId: number) => {
    return categories.find((c) => c.id === categoryId)?.name || '-';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Gestionar Productos</h1>
          <button onClick={() => window.location.href = '/admin'} className="text-blue-600 hover:underline">
            Volver al panel
          </button>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => { setShowForm(!showForm); setEditingProduct(null); }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {showForm ? 'Cancelar' : 'Nuevo Producto'}
          </button>
        </div>
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
            </h2>
            <ProductForm
              product={editingProduct || undefined}
              categories={categories}
              onSubmit={editingProduct ? handleUpdate : handleCreate}
              loading={formLoading}
            />
            {formError && <p className="text-red-600 mt-2">{formError}</p>}
          </div>
        )}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Imagen</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="px-6 py-4">
                    <ProductImageUpload
                      productId={product.id}
                      imageUrl={product.image_url}
                      onUpload={(file) => handleImageUpload(product.id, file)}
                      onDelete={() => handleImageDelete(product.id)}
                      uploading={uploadingImage}
                    />
                  </td>
                  <td className="px-6 py-4 font-medium">{product.name}</td>
                  <td className="px-6 py-4 text-gray-600">{getCategoryName(product.category_id)}</td>
                  <td className="px-6 py-4 text-green-600 font-semibold">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {product.available ? 'Disponible' : 'No disponible'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => { setEditingProduct(product); setShowForm(true); }}
                      className="text-blue-600 hover:underline mr-4"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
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