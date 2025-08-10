import React from 'react';
import { Truck, Clock, MapPin, CreditCard, Shield, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

interface DeliveryPageProps {
  onClose: () => void;
}

export function DeliveryPage({ onClose }: DeliveryPageProps) {
  const deliveryZones = [
    { zone: 'Центральный округ', time: '30-45 мин', price: 'Бесплатно от 800₽' },
    { zone: 'Северный округ', time: '45-60 мин', price: 'Бесплатно от 1000₽' },
    { zone: 'Южный округ', time: '40-55 мин', price: 'Бесплатно от 900₽' },
    { zone: 'Восточный округ', time: '50-65 мин', price: 'Бесплатно от 1100₽' },
    { zone: 'Западный округ', time: '35-50 мин', price: 'Бесплатно от 850₽' },
  ];

  const paymentMethods = [
    { name: 'Наличные', icon: '💵', description: 'Оплата курьеру при получении' },
    { name: 'Банковская карта', icon: '💳', description: 'Visa, MasterCard, МИР' },
    { name: 'Онлайн-оплата', icon: '📱', description: 'Через приложение или сайт' },
    { name: 'Бонусы', icon: '⭐', description: 'Оплата накопленными баллами' },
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
            <Truck className="w-10 h-10 mr-3 text-primary-500" />
            Доставка и оплата
          </h1>
          <p className="text-gray-600 text-lg">
            Быстрая доставка свежих блюд прямо к вашему порогу
          </p>
        </motion.div>

        {/* Delivery Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div
            className="bg-white rounded-2xl shadow-soft p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Быстрая доставка</h3>
            <p className="text-gray-600">
              Среднее время доставки 30-60 минут в зависимости от района
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-soft p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Гарантия качества</h3>
            <p className="text-gray-600">
              Если блюдо не понравилось - вернем деньги или заменим заказ
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-soft p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Поддержка 24/7</h3>
            <p className="text-gray-600">
              Наша служба поддержки готова помочь в любое время
            </p>
          </motion.div>
        </div>

        {/* Delivery Zones */}
        <motion.div
          className="bg-white rounded-2xl shadow-soft p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <MapPin className="w-6 h-6 mr-2 text-primary-500" />
            Зоны доставки
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliveryZones.map((zone, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 hover:bg-primary-50/50 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="font-semibold text-gray-800 mb-2">{zone.zone}</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-primary-500" />
                    <span>{zone.time}</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-4 h-4 mr-2 text-primary-500" />
                    <span>{zone.price}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-pastel-mint/20 rounded-lg border border-pastel-mint/30">
            <p className="text-sm text-gray-700">
              <strong>Важно:</strong> Стоимость доставки 200💋 при заказе менее указанной суммы. 
              Доставка за МКАД рассчитывается индивидуально.
            </p>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          className="bg-white rounded-2xl shadow-soft p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <CreditCard className="w-6 h-6 mr-2 text-primary-500" />
            Способы оплаты
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paymentMethods.map((method, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50/50 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-3xl">{method.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-800">{method.name}</h4>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Process */}
        <motion.div
          className="bg-gradient-to-r from-pastel-cream/20 to-pastel-coral/20 rounded-2xl p-8 border border-pastel-cream/40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Как происходит доставка
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Оформление', desc: 'Выберите блюда и оформите заказ' },
              { step: '2', title: 'Приготовление', desc: 'Повара готовят ваш заказ' },
              { step: '3', title: 'Доставка', desc: 'Курьер везет заказ к вам' },
              { step: '4', title: 'Получение', desc: 'Наслаждайтесь вкусной едой!' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              >
                <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Остались вопросы?
          </h3>
          <p className="text-gray-600 mb-6">
            Свяжитесь с нашей службой поддержки
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.button
              className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 px-6 rounded-full hover:from-primary-600 hover:to-primary-700 transition-all duration-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📞 +7 (495) 123-45-67
            </motion.button>
            <motion.button
              className="border border-primary-500 text-primary-600 py-3 px-6 rounded-full hover:bg-primary-50 transition-all duration-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              💬 Онлайн-чат
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}