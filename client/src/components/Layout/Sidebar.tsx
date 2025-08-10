import React from 'react';
import { Category, Product } from '../../types';
import { motion } from 'framer-motion';

interface SidebarProps {
  categories: Category[];
  selectedType: 'food' | 'entertainment';
  selectedCategory: string | null;
  onAddToCart: (product: Product) => void;
  onSelectCategory: (categoryId: string | null) => void;
  onSelectType: (type: 'food' | 'entertainment') => void;
}

const categoryIcons: Record<string, string> = {
  'salads': '🥗',
  'soups': '🍲',
  'hot-dishes': '🍛',
  'desserts': '🍰',
  'games': '🎮',
  'movies': '🎬',
  'trips': '🚗',
  'walks': '🚶',
};

export function Sidebar({ categories, selectedType, selectedCategory, onSelectCategory, onSelectType }: SidebarProps) {
  const filteredCategories = categories.filter(category => category.type === selectedType);

  return (
    <div className="w-64 bg-gradient-to-b from-pastel-mint/10 to-pastel-sage/10 min-h-screen p-4 border-r border-pastel-mint/20">
      <div className="sticky top-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">{selectedType === 'food' ? '🍽️' : '🎉'}</span>
          {selectedType === 'food' ? 'Меню доставки' : 'Развлечения'}
        </h2>
        
        {/* Type Selector */}
        <div className="mb-6 bg-white rounded-lg p-2 shadow-soft">
          <div className="grid grid-cols-2 gap-1">
            <motion.button
              onClick={() => onSelectType('food')}
              className={`p-2 rounded-md text-sm font-medium transition-all duration-200 ${
                selectedType === 'food'
                  ? 'bg-primary-500 text-white shadow-soft'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              🍽️ Еда
            </motion.button>
            <motion.button
              onClick={() => onSelectType('entertainment')}
              className={`p-2 rounded-md text-sm font-medium transition-all duration-200 ${
                selectedType === 'entertainment'
                  ? 'bg-primary-500 text-white shadow-soft'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              🎉 Развлечения
            </motion.button>
          </div>
        </div>
        
        <div className="space-y-2">
          <motion.button
            onClick={() => onSelectCategory(null)}
            className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
              selectedCategory === null
                ? 'bg-primary-500 text-white shadow-pastel'
                : 'text-gray-700 hover:bg-pastel-mint/20'
            }`}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{selectedType === 'food' ? '⭐' : '🌟'}</span>
            <span className="font-medium">{selectedType === 'food' ? 'Все блюда' : 'Все развлечения'}</span>
          </motion.button>

          {filteredCategories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                selectedCategory === category.id
                  ? 'bg-primary-500 text-white shadow-pastel'
                  : 'text-gray-700 hover:bg-pastel-mint/20'
              }`}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-xl">
                {categoryIcons[category.name] || category.icon}
              </span>
              <span className="font-medium">{category.name_ru}</span>
            </motion.button>
          ))}
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-pastel-coral/20 to-pastel-pink/20 rounded-lg border border-pastel-coral/30">
          <h3 className="font-semibold text-gray-800 mb-2">
            {selectedType === 'food' ? '🎉 Специальные предложения' : '🎊 Акции на развлечения'}
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            {selectedType === 'food' ? 'Скидка 20% на первый заказ!' : 'Скидка 15% на первое бронирование!'}
          </p>
          <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2 px-4 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium shadow-soft">
            Получить скидку
          </button>
        </div>
      </div>
    </div>
  );
}