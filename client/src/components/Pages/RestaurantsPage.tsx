import React from 'react';
import { MapPin, Clock, Star, Phone, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface RestaurantsPageProps {
  onClose: () => void;
}

export function RestaurantsPage({ onClose }: RestaurantsPageProps) {
  const restaurants = [
    {
      id: 1,
      name: 'FoodDelight Центр',
      address: 'ул. Тверская, 15, Москва',
      phone: '+7 (495) 123-45-67',
      rating: 4.8,
      workingHours: '10:00 - 23:00',
      image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=600',
      specialties: ['Суши', 'Роллы', 'Салаты'],
      features: ['Доставка', 'Самовывоз', 'Терраса']
    },
    {
      id: 2,
      name: 'FoodDelight Арбат',
      address: 'Старый Арбат, 28, Москва',
      phone: '+7 (495) 234-56-78',
      rating: 4.9,
      workingHours: '11:00 - 24:00',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=600',
      specialties: ['Горячие блюда', 'Десерты', 'Напитки'],
      features: ['Доставка', 'Банкеты', 'Wi-Fi']
    },
    {
      id: 3,
      name: 'FoodDelight Сити',
      address: 'Пресненская наб., 12, Москва',
      phone: '+7 (495) 345-67-89',
      rating: 4.7,
      workingHours: '09:00 - 22:00',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600',
      specialties: ['Бизнес-ланчи', 'Супы', 'Салаты'],
      features: ['Доставка', 'Корпоративное питание', 'Парковка']
    },
    {
      id: 4,
      name: 'FoodDelight Парк',
      address: 'ул. Крымский Вал, 9, Москва',
      phone: '+7 (495) 456-78-90',
      rating: 4.6,
      workingHours: '10:00 - 23:00',
      image: 'https://images.pexels.com/photos/1449773/pexels-photo-1449773.jpeg?auto=compress&cs=tinysrgb&w=600',
      specialties: ['Семейные обеды', 'Детское меню', 'Здоровое питание'],
      features: ['Доставка', 'Детская зона', 'Летняя веранда']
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
            <MapPin className="w-10 h-10 mr-3 text-primary-500" />
            Наши рестораны
          </h1>
          <p className="text-gray-600 text-lg">
            Найдите ближайший ресторан FoodDelight в вашем районе
          </p>
        </motion.div>

        {/* Restaurants Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              className="bg-white rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="relative">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-semibold text-gray-800">{restaurant.rating}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {restaurant.name}
                </h3>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-primary-500" />
                    <span className="text-sm">{restaurant.address}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Phone className="w-4 h-4 mr-2 text-primary-500" />
                    <span className="text-sm">{restaurant.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-primary-500" />
                    <span className="text-sm">{restaurant.workingHours}</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Специализация:</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="bg-pastel-mint/20 text-primary-700 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Услуги:</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-pastel-sage/20 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center"
                      >
                        <Award className="w-3 h-3 mr-1" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2 px-4 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-medium text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Заказать доставку
                  </motion.button>
                  <motion.button
                    className="flex-1 border border-primary-500 text-primary-600 py-2 px-4 rounded-lg hover:bg-primary-50 transition-all duration-200 font-medium text-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Показать на карте
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          className="mt-12 bg-gradient-to-r from-pastel-lavender/20 to-pastel-blue/20 rounded-2xl p-8 border border-pastel-lavender/30 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Не нашли подходящий ресторан?
          </h2>
          <p className="text-gray-600 mb-6">
            Свяжитесь с нами, и мы поможем найти ближайший ресторан или организуем доставку в ваш район
          </p>
          <motion.button
            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 px-8 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Связаться с нами
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}