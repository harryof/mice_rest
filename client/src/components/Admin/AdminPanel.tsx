import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload, X, Save } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { Category, Product } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  const [productForm, setProductForm] = useState({
    name: '',
    name_ru: '',
    description: '',
    description_ru: '',
    price: 0,
    image_url: '',
    category_id: '',
    is_popular: false,
  });

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
      fetchProducts();
    }
  }, [isOpen]);

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name_ru');
    
    if (error) {
      toast.error('Ошибка загрузки категорий');
      return;
    }
    setCategories(data || []);
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name_ru');
    
    if (error) {
      toast.error('Ошибка загрузки продуктов');
      return;
    }
    setProducts(data || []);
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `products/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setProductForm({
      name: '',
      name_ru: '',
      description: '',
      description_ru: '',
      price: 0,
      image_url: '',
      category_id: '',
      is_popular: false,
    });
    setEditingProduct(null);
    setImageFile(null);
    setImagePreview('');
    setShowProductForm(false);
  };

  const handleSaveProduct = async () => {
    setLoading(true);
    try {
      let imageUrl = productForm.image_url;

      // Upload new image if selected
      if (imageFile) {
        imageUrl = await handleImageUpload(imageFile);
      }

      const productData = {
        ...productForm,
        image_url: imageUrl,
        price: Number(productForm.price),
      };

      if (editingProduct) {
        // Update existing product
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);

        if (error) throw error;
        toast.success('Продукт обновлен!');
      } else {
        // Create new product
        const { error } = await supabase
          .from('products')
          .insert(productData);

        if (error) throw error;
        toast.success('Продукт создан!');
      }

      resetForm();
      fetchProducts();
    } catch (error: any) {
      toast.error(error.message || 'Ошибка сохранения');
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      name_ru: product.name_ru,
      description: product.description,
      description_ru: product.description_ru,
      price: product.price,
      image_url: product.image_url,
      category_id: product.category_id || '',
      is_popular: product.is_popular || false,
    });
    setImagePreview(product.image_url);
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Удалить этот продукт?')) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);

    if (error) {
      toast.error('Ошибка удаления');
      return;
    }

    toast.success('Продукт удален');
    fetchProducts();
  };

  if (!isOpen) return null;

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
        >
          <div className="bg-white rounded-2xl shadow-soft-lg w-full max-w-6xl h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-pastel-mint/20 to-pastel-sage/20 border-b border-pastel-mint/20">
              <h2 className="text-2xl font-bold text-gray-800">Панель администратора</h2>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('products')}
                className={`px-6 py-3 font-medium ${
                  activeTab === 'products'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Продукты
              </button>
              <button
                onClick={() => setActiveTab('categories')}
                className={`px-6 py-3 font-medium ${
                  activeTab === 'categories'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Категории
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              {activeTab === 'products' && (
                <div className="h-full flex">
                  {/* Products List */}
                  <div className="w-1/2 border-r border-gray-200 overflow-y-auto">
                    <div className="p-4">
                      <button
                        onClick={() => setShowProductForm(true)}
                        className="w-full bg-primary-500 text-white py-2 px-4 rounded-lg hover:bg-primary-600 flex items-center justify-center space-x-2 mb-4"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Добавить продукт</span>
                      </button>

                      <div className="space-y-3">
                        {products.map((product) => (
                          <div
                            key={product.id}
                            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                          >
                            <img
                              src={product.image_url}
                              alt={product.name_ru}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800">{product.name_ru}</h4>
                              <p className="text-sm text-gray-600">{product.price} ₽</p>
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product Form */}
                  {showProductForm && (
                    <div className="w-1/2 overflow-y-auto">
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-semibold">
                            {editingProduct ? 'Редактировать продукт' : 'Новый продукт'}
                          </h3>
                          <button
                            onClick={resetForm}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="space-y-4">
                          {/* Image Upload */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Изображение
                            </label>
                            <div className="flex items-center space-x-4">
                              {imagePreview && (
                                <img
                                  src={imagePreview}
                                  alt="Preview"
                                  className="w-20 h-20 object-cover rounded-lg"
                                />
                              )}
                              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg flex items-center space-x-2">
                                <Upload className="w-4 h-4" />
                                <span>Загрузить фото</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageChange}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          </div>

                          {/* Name */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Название (EN)
                            </label>
                            <input
                              type="text"
                              value={productForm.name}
                              onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>

                          {/* Name RU */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Название (RU)
                            </label>
                            <input
                              type="text"
                              value={productForm.name_ru}
                              onChange={(e) => setProductForm({ ...productForm, name_ru: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>

                          {/* Description */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Описание (EN)
                            </label>
                            <textarea
                              value={productForm.description}
                              onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>

                          {/* Description RU */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Описание (RU)
                            </label>
                            <textarea
                              value={productForm.description_ru}
                              onChange={(e) => setProductForm({ ...productForm, description_ru: e.target.value })}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>

                          {/* Price */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Цена (₽)
                            </label>
                            <input
                              type="number"
                              value={productForm.price}
                              onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            />
                          </div>

                          {/* Category */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Категория
                            </label>
                            <select
                              value={productForm.category_id}
                              onChange={(e) => setProductForm({ ...productForm, category_id: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
                            >
                              <option value="">Выберите категорию</option>
                              {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                  {category.name_ru}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Popular */}
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              id="is_popular"
                              checked={productForm.is_popular}
                              onChange={(e) => setProductForm({ ...productForm, is_popular: e.target.checked })}
                              className="mr-2"
                            />
                            <label htmlFor="is_popular" className="text-sm font-medium text-gray-700">
                              Популярное блюдо
                            </label>
                          </div>

                          {/* Save Button */}
                          <button
                            onClick={handleSaveProduct}
                            disabled={loading}
                            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg hover:bg-primary-600 disabled:opacity-50 flex items-center justify-center space-x-2"
                          >
                            <Save className="w-4 h-4" />
                            <span>{loading ? 'Сохранение...' : 'Сохранить'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}