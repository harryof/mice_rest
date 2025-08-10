import React from 'react';
import { X, Plus, Minus, Star, Clock, Users } from 'lucide-react';
import { Product, CartItem } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  cartItem?: CartItem;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onOpenAuth: () => void;
}

export function ProductModal({ 
  product, 
  isOpen, 
  onClose, 
  cartItem, 
  onAddToCart, 
  onUpdateQuantity,
  onOpenAuth
}: ProductModalProps) {
  if (!product || !isOpen) return null;

  const quantity = cartItem?.quantity || 0;
  const { user } = useAuth();

  const handleAddToCart = () => {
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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="bg-white rounded-2xl shadow-soft-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="relative">
              <img
                src={product.image_url}
                alt={product.name_ru}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm text-gray-600 hover:text-gray-800 rounded-full hover:bg-white transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Popular Badge */}
              {product.is_popular && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.type === 'food' ? 'Хит продаж' : 'Популярно'}</span>
                </div>
              )}
              
              {/* Type Badge */}
              {product.type === 'entertainment' && (
                <div className="absolute top-4 right-16 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  🎉 Развлечение
                </div>
              )}

              {/* Price Badge */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                <span className="text-2xl font-bold text-primary-600">
                  {formatPrice(product.price)} ₽{product.type === 'entertainment' ? '/сеанс' : ''}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {product.name_ru}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {product.name}
                </p>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Описание</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description_ru}
                </p>
                {product.description && product.description !== product.description_ru && (
                  <p className="text-gray-500 text-sm mt-2 italic">
                    {product.description}
                  </p>
                )}
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-pastel-mint/10 rounded-lg">
                {product.type === 'food' ? (
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-primary-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Время приготовления</p>
                      <p className="text-xs text-gray-600">15-20 минут</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-primary-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">Длительность</p>
                      <p className="text-xs text-gray-600">{product.duration || 'Уточняется'}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {product.type === 'food' ? 'Порций' : 'Участников'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {product.type === 'food' ? '1 порция' : 'До 6 человек'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Add to Cart Section */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="text-2xl font-bold text-primary-600">
                  {formatPrice(product.price)} 💋{product.type === 'entertainment' ? '/сеанс' : ''}
                </div>

                <div className="flex items-center space-x-3">
                  {quantity > 0 ? (
                    <motion.div
                      className="flex items-center space-x-3 bg-pastel-mint/20 rounded-full p-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <motion.button
                        onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-soft hover:shadow-md transition-all duration-200 text-primary-600"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Minus className="w-5 h-5" />
                      </motion.button>
                      
                      <span className="w-8 text-center font-bold text-primary-700 text-lg">
                        {quantity}
                      </span>
                      
                      <motion.button
                        onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                        className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center shadow-soft hover:shadow-md hover:bg-primary-600 transition-all duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Plus className="w-5 h-5" />
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.button
                      onClick={handleAddToCart}
                      className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-semibold shadow-soft hover:shadow-md flex items-center space-x-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Plus className="w-5 h-5" />
                      <span>{product.type === 'food' ? 'Добавить в корзину' : 'Забронировать'}</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}