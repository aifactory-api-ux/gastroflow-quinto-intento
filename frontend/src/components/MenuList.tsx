import React from 'react';
import { MenuCategory, MenuProduct } from '../types/menu';

interface MenuListProps {
  categories: MenuCategory[];
  products: MenuProduct[];
  onProductClick?: (product: MenuProduct) => void;
}

export const MenuList: React.FC<MenuListProps> = ({ categories, products, onProductClick }) => {
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-8">
      {sortedCategories.map((category) => {
        const categoryProducts = products
          .filter((p) => p.category_id === category.id)
          .sort((a, b) => a.order - b.order);

        return (
          <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{category.name}</h2>
            {category.description && (
              <p className="text-gray-600 mb-4">{category.description}</p>
            )}
            <div className="space-y-4">
              {categoryProducts.map((product) => (
                <div
                  key={product.id}
                  className={`flex items-center justify-between p-4 border rounded-lg ${
                    !product.available ? 'opacity-50 bg-gray-50' : 'bg-white hover:bg-gray-50'
                  }`}
                  onClick={() => onProductClick?.(product)}
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    {product.description && (
                      <p className="text-gray-600 text-sm">{product.description}</p>
                    )}
                    {!product.available && (
                      <span className="text-xs text-red-500">No disponible</span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    )}
                    <span className="text-xl font-bold text-green-600">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};