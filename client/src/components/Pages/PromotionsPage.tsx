import React from 'react';
import { Gift, Clock, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PromotionsPageProps {
  onClose: () => void;
}

export function PromotionsPage({ onClose }: PromotionsPageProps) {
  const promotions = [
    {
      id: 1,
      title: 'Скидка 20% на первый заказ',
      description: 'Получите скидку 20% на ваш первый заказ при регистрации',
      discount: '20%',
      code: 'FIRST20',
      validUntil: '31.12.2024',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 2,
      title: 'Бесплатная доставка',
      description: 'Бесплатная доставка при заказе от 1000 рублей',
      discount: 'FREE',
      code: 'DELIVERY',
      validUntil: '15.01.2025',
      image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      title: 'Комбо-набор со скидкой',
      description: 'Салат + суп + напиток = скидка 15%',
      discount: '15%',
      code: 'COMBO15',
      validUntil: '28.01.2025',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 4,
      title: 'Счастливые часы',
      description: 'Скидка 30% с 14:00 до 16:00 каждый день',
      discount: '30%',
      code: 'HAPPY30',
      validUntil: 'Постоянно',
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-mint/30 via-white to-pastel-sage/30 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center">
            <Gift className="w-10 h-10 mr-3 text-primary-500" />
            Акции и предложения
          </h1>
          <p className="text-gray-600 text-lg">
            Выгодные предложения и скидки для наших клиентов
          </p>
        </motion.div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {promotions.map((promo, index) => (
            <motion.div
              key={promo.id}
              className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="relative">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute top-4 right-4 bg-gradient-to-r ${promo.color} text-white px-4 py-2 rounded-full font-bold text-lg`}>
                  {promo.discount}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {promo.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {promo.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="bg-pastel-mint/20 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-primary-700">
                      Код: {promo.code}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    До {promo.validUntil}
                  </div>
                </div>

                <motion.button
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 px-4 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-semibold flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Использовать промокод</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Offers Section */}
        <motion.div
          className="bg-gradient-to-r from-pastel-coral/20 to-pastel-pink/20 rounded-2xl p-8 border border-pastel-coral/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="text-center">
            <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Программа лояльности
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Накапливайте баллы с каждым заказом и получайте скидки! 
              За каждые потраченные 100 рублей вы получаете 5 баллов. 
              100 баллов = 50 рублей скидки.
            </p>
            <motion.button
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-8 rounded-full hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Узнать больше
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}