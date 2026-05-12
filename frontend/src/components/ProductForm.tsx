import React, { useState, useEffect } from 'react';
import { MenuProduct, MenuProductCreate, MenuProductUpdate, MenuCategory } from '../types/menu';

interface ProductFormProps {
  product?: MenuProduct;
  categories: MenuCategory[];
  onSubmit: (data: MenuProductCreate | MenuProductUpdate) => void;
  loading: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({ product, categories, onSubmit, loading }) => {
  const [categoryId, setCategoryId] = useState(product?.category_id || 0);
  const [name, setName] = useState(product?.name || '');
  const [description, setDescription] = useState(product?.description || '');
  const [price, setPrice] = useState(product?.price || 0);
  const [available, setAvailable] = useState(product?.available ?? true);
  const [order, setOrder] = useState(product?.order || 0);

  useEffect(() => {
    if (product) {
      setCategoryId(product.category_id);
      setName(product.name);
      setDescription(product.description || '');
      setPrice(product.price);
      setAvailable(product.available);
      setOrder(product.order);
    } else if (categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }, [product, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      onSubmit({
        name: name || undefined,
        description: description || undefined,
        price: price || undefined,
        available: available,
        order: order || undefined,
      } as MenuProductUpdate);
    } else {
      onSubmit({
        category_id: categoryId,
        name,
        description: description || null,
        price,
        available,
        order,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!product && (
        <div>
          <label className="block text-sm font-medium text-gray-700">Categoría</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(parseInt(e.target.value))}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}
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
        <label className="block text-sm font-medium text-gray-700">Precio</label>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
          required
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
      <div className="flex items-center">
        <input
          type="checkbox"
          id="available"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
          className="rounded border-gray-300"
        />
        <label htmlFor="available" className="ml-2 text-sm text-gray-700">
          Disponible
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Guardando...' : product ? 'Actualizar' : 'Crear'}
      </button>
    </form>
  );
};