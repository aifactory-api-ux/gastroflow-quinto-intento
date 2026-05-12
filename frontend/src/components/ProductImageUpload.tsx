import React, { useRef } from 'react';

interface ProductImageUploadProps {
  productId: number;
  imageUrl?: string | null;
  onUpload: (file: File) => void;
  onDelete: () => void;
  uploading: boolean;
}

export const ProductImageUpload: React.FC<ProductImageUploadProps> = ({
  productId,
  imageUrl,
  onUpload,
  onDelete,
  uploading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="space-y-4">
      {imageUrl && (
        <div className="relative">
          <img src={imageUrl} alt="Product" className="w-32 h-32 object-cover rounded-lg" />
          <button
            type="button"
            onClick={onDelete}
            disabled={uploading}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 disabled:opacity-50"
      >
        {uploading ? 'Subiendo...' : imageUrl ? 'Cambiar imagen' : 'Subir imagen'}
      </button>
    </div>
  );
};