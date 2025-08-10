import React, { useState } from 'react';
import { ArrowLeft, MapPin, Phone, MessageSquare, CreditCard } from 'lucide-react';
import { CartItem } from '../../types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface CheckoutFormProps {
  items: CartItem[];
  total: number;
  onSuccess: () => void;
  onBack: () => void;
}

export function CheckoutForm({ items, total, onSuccess, onBack }: CheckoutFormProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    phone: '',
    notes: '',
    email: '',
  });

  // Helper function to format price (handles both kopecks and rubles)
  const formatPrice = (price: number) => {
    // If price is greater than 1000, assume it's in kopecks and convert to rubles
    if (price > 1000) {
      return Math.round(price / 100);
    }
    // Otherwise, assume it's already in rubles
    return price;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      // Get user profile for name
      const { data: profile } = await supabase
        .from('profiles')
        .select('name')
        .eq('id', user.id)
        .single();

      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: total,
          status: 'pending',
          delivery_address: formData.address,
          phone: formData.phone,
          notes: formData.notes,
          email: formData.email,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Send notification to Telegram bot
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
        
        if (supabaseUrl && supabaseKey) {
          await fetch(`${supabaseUrl}/functions/v1/notify-order`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${supabaseKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              orderId: order.id,
              userName: profile?.name || user.user_metadata?.name || 'Пользователь',
              userEmail: user.email,
              items: items.map(item => ({
                name: item.product.name_ru,
                quantity: item.quantity,
                price: formatPrice(item.product.price),
              })),
              total: formatPrice(total),
              address: formData.address,
              phone: formData.phone,
              notes: formData.notes,
            }),
          });
        }
      } catch (error) {
        console.error('Failed to send Telegram notification:', error);
        // Don't fail the order if notification fails
      }

      toast.success('Заказ успешно оформлен!', {
        icon: '✅',
        duration: 4000,
      });
      onSuccess();
    } catch (error) {
      console.error('Order creation error:', error);
      toast.error('Ошибка при оформлении заказа', {
        icon: '❌',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center p-4 border-b border-gray-100 bg-gradient-to-r from-pastel-mint/10 to-pastel-sage/10">
        <motion.button
          onClick={onBack}
          className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-all duration-200 mr-2"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft className="w-5 h-5" />
        </motion.button>
        <h2 className="text-xl font-semibold text-gray-800">Оформление заказа</h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto p-4 pb-[220px]">
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-gradient-to-r from-pastel-mint/20 to-pastel-sage/20 rounded-lg p-4 border border-pastel-mint/30">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2">🛍️</span>
              Ваш заказ ({items.length} {items.length === 1 ? 'товар' : items.length < 5 ? 'товара' : 'товаров'})
            </h3>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm bg-white/50 p-2 rounded">
                  <span className="flex-1">{item.product.name_ru} × {item.quantity}</span>
                  <span className="font-medium text-primary-600">
                    {formatPrice(item.product.price * item.quantity)} 💋
                  </span>
                </div>
              ))}
              <div className="border-t border-pastel-mint/30 pt-2 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Итого:</span>
                  <span className="text-primary-600">{formatPrice(total)} 💋</span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              Адрес доставки *
            </label>
            <textarea
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
              rows={2}
              placeholder="Укажите точный адрес доставки..."
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="w-4 h-4 inline mr-1" />
              Телефон *
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder="+7 (999) 123-45-67"
            />
          </div>

          {/* User email */}
          <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <textarea
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
            rows={1}
            placeholder='Введите никнейм в телеграм'
            />
          </div>
          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Комментарий к заказу
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
              rows={3}
              placeholder="Дополнительные пожелания..."
            />
          </div>

          {/* Payment Method */}
          <div className="bg-pastel-cream/20 rounded-lg p-4 border border-pastel-cream/40">
            <h4 className="font-medium text-gray-800 mb-2 flex items-center">
              <CreditCard className="w-4 h-4 mr-2" />
              Способ оплаты
            </h4>
            <div className="text-sm text-gray-600">
              <p>💰 Оплата при получении</p>
              <p className="text-xs mt-1">Вы можете оплатить заказ наличными или картой курьеру</p>
            </div>
          </div>
          
        
      

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4 z-50 shadow-md">

        <motion.button
  type="submit"
  disabled={loading}
  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 px-6 rounded-xl hover:from-primary-600 hover:to-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-bold text-lg shadow-lg hover:shadow-xl"
  whileHover={{ scale: loading ? 1 : 1.02 }}
  whileTap={{ scale: loading ? 1 : 0.98 }}
>
  {loading ? 'Оформляем заказ...' : `Оформить заказ на ${formatPrice(total)} 💋`}
</motion.button>
      </div>
    </div>
    
    </form>
    </div>
    
    
  );
}