import React, { useState } from 'react';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image?: string;
}

interface MenuItemCardProps {
  item: MenuItem;
  onAddToOrder: (item: MenuItem) => void;
}

/**
 * MenuItemCard - Component untuk menampilkan satu item menu
 * Mendukung gambar dari berbagai sumber (file URL, data URL, atau fallback placeholder)
 */
const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAddToOrder }) => {
  const [imageFailed, setImageFailed] = useState(false);

  const handleImageError = () => {
    setImageFailed(true);
  };

  return (
    <div className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-400 p-4 rounded-lg hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-start gap-4 flex-1">
          {/* Image dengan fallback ke placeholder */}
          {item.image && !imageFailed ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
              onError={handleImageError}
            />
          ) : (
            <div className="w-24 h-24 rounded-lg bg-gray-300 flex items-center justify-center text-2xl flex-shrink-0">
              🍽️
            </div>
          )}

          {/* Item info */}
          <div>
            <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
            <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            <p className="text-orange-600 font-semibold">Rp {item.price.toLocaleString()}</p>
          </div>
        </div>

        {/* Add button */}
        <button
          onClick={() => onAddToOrder(item)}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all font-semibold whitespace-nowrap"
        >
          + Pesan
        </button>
      </div>
    </div>
  );
};

export default MenuItemCard;
