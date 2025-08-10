import React, { useState } from 'react';
import { ShoppingCart, User, Search, Menu, X, Settings } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onSearch: (query: string) => void;
  onNavigate: (page: string) => void;
}

export function Header({ onOpenCart, onOpenAuth, onOpenAdmin, onSearch, onNavigate }: HeaderProps) {
  const { user, signOut } = useAuth();
  const { itemCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSignOut = async () => {
    await signOut();
    setIsUserMenuOpen(false);
    setIsMenuOpen(false);
    
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  // Check if user is admin (you can modify this logic based on your needs)
  const isAdmin = user?.email === 'admin@example.com' || user?.user_metadata?.role === 'admin';

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-pastel-mint/20 sticky top-0 z-50 shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <motion.button
              onClick={() => onNavigate('home')}
              className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              🍱🎉 МЫФ REST
            </motion.button>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('promotions')}
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Акции
            </button>
            <button 
              onClick={() => handleNavigation('restaurants')}
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Рестораны
            </button>
            <button 
              onClick={() => handleNavigation('delivery')}
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              О доставке
            </button>
          </nav>

          {/* Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Поиск блюд..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white/80 backdrop-blur-sm"
              />
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Admin Panel */}
            {isAdmin && (
              <motion.button
                onClick={onOpenAdmin}
                className="p-2 text-gray-700 hover:text-primary-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                title="Панель администратора"
              >
                <Settings className="w-6 h-6" />
              </motion.button>
            )}

            {/* Cart */}
            <motion.button
              onClick={onOpenCart}
              className="relative p-2 text-gray-700 hover:text-primary-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {itemCount}
                </motion.span>
              )}
            </motion.button>

            {/* User */}
            <div className="relative">
              <motion.button
                onClick={() => user ? setIsUserMenuOpen(!isUserMenuOpen) : onOpenAuth()}
                className="flex items-center space-x-2 p-2 text-gray-700 hover:text-primary-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-6 h-6" />
                {user && (
                  <span className="hidden md:block text-sm font-medium max-w-32 truncate">
                    {user.user_metadata?.name || user.email}
                  </span>
                )}
              </motion.button>

              <AnimatePresence>
                {isUserMenuOpen && user && (
                  <motion.div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-soft-lg border border-gray-100 z-50"
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="py-2">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {user.user_metadata?.name || 'Пользователь'}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <a
                        href="#profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pastel-mint/20 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Личный кабинет
                      </a>
                      <a
                        href="#orders"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pastel-mint/20 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Мои заказы
                      </a>
                      {isAdmin && (
                        <button
                          onClick={() => {
                            onOpenAdmin();
                            setIsUserMenuOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 transition-colors"
                        >
                          Админ панель
                        </button>
                      )}
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button
                          onClick={handleSignOut}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Выйти
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu button */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden border-t border-gray-200 py-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Поиск блюд..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </form>

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                <button 
                  onClick={() => handleNavigation('promotions')}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pastel-mint/20 transition-colors rounded-lg"
                >
                  Акции
                </button>
                <button 
                  onClick={() => handleNavigation('restaurants')}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pastel-mint/20 transition-colors rounded-lg"
                >
                  Рестораны
                </button>
                <button 
                  onClick={() => handleNavigation('delivery')}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pastel-mint/20 transition-colors rounded-lg"
                >
                  О доставке
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}