import React from 'react';
import { Plus, Minus, Star } from 'lucide-react';
import { Product, CartItem } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  cartItem?: CartItem;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onProductClick: (product: Product) => void;
  onOpenAuth: () => void;
}

export function ProductCard({ product, cartItem, onAddToCart, onUpdateQuantity, onProductClick, onOpenAuth }: ProductCardProps) {
  const quantity = cartItem?.quantity || 0;
  const { user } = useAuth();

  const handleCardClick = (e: React.MouseEvent) => {
    // Don't trigger product modal if clicking on buttons
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    onProductClick(product);
  };

  const handleAddToCart = () => {
    console.log('🎯 ProductCard handleAddToCart called for:', product.name_ru);
    onAddToCart(product);
  };

  // Helper function to format price (handles both kopecks and rubles)
  const formatPrice = (price: number) => {
    // If price is greater than 1000, assume it's in kopecks and convert to rubles
    if (price > 1000) {
      return Math.round(price / 100);
    }
    // Otherwise, assume it's already in rubles
    return price;
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden group cursor-pointer"
      whileHover={{ y: -4 }}
      layout
      onClick={handleCardClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name_ru}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.is_popular && (
          <motion.div
            className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <Star className="w-3 h-3 fill-current" />
            <span>Хит</span>
          </motion.div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Type Badge */}
        {product.type === 'entertainment' && (
          <motion.div
            className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-2 py-1 rounded-full text-xs font-medium"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            🎉 Развлечение
          </motion.div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">
          {product.name_ru}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {product.description_ru}
        </p>
        
        {/* Duration for entertainment */}
        {product.type === 'entertainment' && product.duration && (
          <div className="flex items-center text-xs text-purple-600 mb-2">
            <span className="mr-1">⏱️</span>
            <span>Длительность: {product.duration}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-primary-600">
            {formatPrice(product.price)} 💋{product.type === 'entertainment' ? '/сеанс' : ''}
          </div>

          <div className="flex items-center space-x-2">
            {quantity > 0 ? (
              <motion.div
                className="flex items-center space-x-2 bg-pastel-mint/20 rounded-full p-1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <motion.button
                  onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-soft hover:shadow-md transition-all duration-200 text-primary-600"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Minus className="w-4 h-4" />
                </motion.button>
                
                <span className="w-8 text-center font-semibold text-primary-700">
                  {quantity}
                </span>
                
                <motion.button
                  onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                  className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-soft hover:shadow-md hover:bg-primary-600 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ) : (
              <motion.button
                onClick={handleAddToCart}
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium shadow-soft hover:shadow-md flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="w-4 h-4" />
                <span>В корзину</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}