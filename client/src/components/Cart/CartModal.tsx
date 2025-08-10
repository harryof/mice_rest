import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/CartContext';
import { useAuth } from '../../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckoutForm } from './CheckoutForm';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export function CartModal({ isOpen, onClose, onOpenAuth }: CartModalProps) {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  
  console.log('🛒 CartModal render - items:', items, 'items.length:', items.length, 'isOpen:', isOpen);

  const handleCheckout = () => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setShowCheckout(true);
  };

  const handleOrderComplete = () => {
    clearCart();
    setShowCheckout(false);
    onClose();
  };

  // Helper function to format price
  const formatPrice = (price: number) => {
    if (price > 1000) {
      return Math.round(price / 100);
    }
    return price;
  };

  if (!isOpen) {return null};
  
  return (
    <AnimatePresence>
      {isOpen &&(
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        
        <motion.div
          className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-soft-lg"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2 text-primary-500" />
                Корзина ({items.length})
              </h2>
              <motion.button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {showCheckout ? (
              <CheckoutForm
                items={items}
                total={total}
                onSuccess={handleOrderComplete}
                onBack={() => setShowCheckout(false)}
              />
            ) : (
              <>
                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-4">
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                      <ShoppingBag className="w-16 h-16 mb-4 text-gray-300" />
                      <p className="text-lg font-medium">Корзина пуста</p>
                      <p className="text-sm">Добавьте товары для оформления заказа</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-600 mb-4">
                        Товаров в корзине: {items.length}
                      </p>
                      
                      <AnimatePresence>
                        {items.map((item) => {
                          console.log('Rendering cart item:', item);
                          return (
                            <motion.div
                              key={item.product.id}
                              className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
                              layout
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.2 }}
                            >
                              <img
                                src={item.product.image_url}
                                alt={item.product.name_ru}
                                className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                                onError={(e) => {
                                  console.log('Image load error for:', item.product.name_ru);
                                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64x64?text=No+Image';
                                }}
                              />
                              
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-800 text-sm truncate">
                                  {item.product.name_ru}
                                </h4>
                                <p className="text-primary-600 font-semibold text-sm">
                                  {formatPrice(item.product.price)} 💋
                                  {item.product.type === 'entertainment' ? '/сеанс' : ''}
                                </p>
                                {item.product.type === 'entertainment' && item.product.duration && (
                                  <p className="text-xs text-gray-500">
                                    ⏱️ {item.product.duration}
                                  </p>
                                )}
                              </div>

                              <div className="flex items-center space-x-2 flex-shrink-0">
                                <motion.button
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  className="w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center transition-all duration-200 text-red-600"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <Minus className="w-4 h-4" />
                                </motion.button>
                                
                                <span className="w-8 text-center font-semibold text-primary-700">
                                  {item.quantity}
                                </span>
                                
                                <motion.button
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-all duration-200"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <Plus className="w-4 h-4" />
                                </motion.button>
                              </div>
                            
                              <motion.button
                                onClick={() => removeItem(item.product.id)}
                                className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-all duration-200 ml-2 flex-shrink-0"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Удалить товар"
                              >
                                <X className="w-4 h-4" />
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                  <div className="border-t border-gray-200 p-4 bg-white">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-bold text-gray-800">Итого:</span>
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPrice(total)} 💋
                      </span>
                    </div>
                    
                    <motion.button
                      onClick={handleCheckout}
                      className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-bold text-lg shadow-lg hover:shadow-xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {user ? 'Оформить заказ' : 'Войти для оформления'}
                    </motion.button>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>)}
    </AnimatePresence>

  );

}