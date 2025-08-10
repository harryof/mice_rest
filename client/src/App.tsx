import React, { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { ProductCard } from './components/Product/ProductCard';
import { ProductModal } from './components/Product/ProductModal';
import { CartModal } from './components/Cart/CartModal';
import { AuthModal } from './components/Auth/AuthModal';
import { AdminPanel } from './components/Admin/AdminPanel';
import { PromotionsPage } from './components/Pages/PromotionsPage';
import { RestaurantsPage } from './components/Pages/RestaurantsPage';
import { DeliveryPage } from './components/Pages/DeliveryPage';
import { useCart } from './hooks/CartContext';
import { useAuth } from './hooks/useAuth';
import { supabase } from './lib/supabase';
import { Category, Product } from './types';
import { motion } from 'framer-motion';

// Helper function to format price (handles both kopecks and rubles)
const formatPrice = (price: number) => {
  // If price is greater than 1000, assume it's in kopecks and convert to rubles
  if (price > 1000) {
    return Math.round(price / 100);
  }
  // Otherwise, assume it's already in rubles
  return price;
};

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<'food' | 'entertainment'>('food');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { items, addItem, updateQuantity } = useCart();
  const { user } = useAuth();

  const handleAddToCart = useCallback((product: Product) => {
    if (!user) {
      toast.error('Войдите в аккаунт для добавления товаров в корзину');
      setIsAuthOpen(true);
      return;
    }
    
    console.log('Adding product to cart:', product);
    console.log('Current cart items before adding:', items);
    addItem(product);
    console.log('addItem function called');
    toast.success(`${product.name_ru} добавлен в корзину! 🛒`);
  }, [user, addItem, items]);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery, selectedType]);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name_ru');
      
      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Fallback to mock data if database is not set up
      setCategories([
        // Food categories
        { id: 'salads', name: 'salads', name_ru: 'Салаты', icon: '🥗', type: 'food', created_at: new Date().toISOString() },
        // Entertainment categories
        { id: 'games', name: 'games', name_ru: 'Игры', icon: '🎮', type: 'entertainment', created_at: new Date().toISOString() },
      ]);
    }
  };
  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name_ru');
      
      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback to mock data if database is not set up
      setProducts([
        {
          id: '1',
          name: 'Caesar Salad',
          name_ru: 'Цезарь с курицей',
          description: 'Fresh salad with chicken, parmesan, and caesar dressing',
          description_ru: 'Свежая хрустящая грудка цыпленка, салат романо, соус «Цезарь», сыр пармезан, хрустящие гренки из белого хлеба',
          price: 467,
          image_url: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400',
          category_id: 'salads',
          is_popular: true,
          type: 'food',
          created_at: new Date().toISOString(),
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  const filterProducts = useCallback(() => {
    let filtered = products;
    // Filter by type first
    filtered = filtered.filter(product => product.type === selectedType);
    // Filter by ategory
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category_id === selectedCategory);
    }
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(product => 
        product.name_ru.toLowerCase().includes(query) ||
        product.name.toLowerCase().includes(query) ||
        product.description_ru.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }
    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchQuery, selectedType]);
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage('home'); // Return to home page when searching
  };
  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    // Clear search when navigating to other pages
    if (page !== 'home') {
      setSearchQuery('');
    }
  };
  const handleTypeChange = (type: 'food' | 'entertainment') => {
    setSelectedType(type);
    setSelectedCategory(null); // Reset category when changing type
    setSearchQuery(''); // Clear search
  };
  const getCartItem = (productId: string) => 
    items.find(item => item.product.id === productId);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pastel-mint/30 to-pastel-sage/30 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 bg-primary-500 rounded-full mx-auto mb-4 animate-pulse-soft" />
          <p className="text-gray-600 font-medium">Загрузка...</p>
        </motion.div>
      </div>
    );
  }
  // Render different pages based on currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case 'promotions':
        return <PromotionsPage onClose={() => setCurrentPage('home')} />;
      case 'restaurants':
        return <RestaurantsPage onClose={() => setCurrentPage('home')} />;
      case 'delivery':
        return <DeliveryPage onClose={() => setCurrentPage('home')} />;
      default:
        return (
          <div className="flex">
            <Sidebar
              categories={categories}
              selectedType={selectedType}
              onAddToCart={handleAddToCart}
              onSelectCategory={setSelectedCategory}
              onSelectType={handleTypeChange} selectedCategory={null}            /> 
            <main className="flex-1 p-6">
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {searchQuery ? `Результаты поиска: "${searchQuery}"` :
                   selectedCategory 
                    ? categories.find(c => c.id === selectedCategory && c.type === selectedType)?.name_ru
                    : selectedType === 'food' ? 'Все блюда' : 'Все развлечения'
                  }
                </h1>
                <p className="text-gray-600">
                  Найдено {filteredProducts.length} {selectedType === 'food' ? 'блюд' : 'развлечений'}
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                layout
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProductCard
                      product={product}
                      cartItem={getCartItem(product.id)}
                      onAddToCart={handleAddToCart}
                      onUpdateQuantity={updateQuantity}
                      onProductClick={handleProductClick}
                      onOpenAuth={() => setIsAuthOpen(true)}
                    />
                  </motion.div>
                ))}
              </motion.div>
              {filteredProducts.length === 0 && (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-6xl mb-4">🔍</div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    {searchQuery ? 'Ничего не найдено' : 'Блюда не найдены'}
                  </h2>
                  <p className="text-gray-600">
                    {searchQuery 
                      ? `По запросу "${searchQuery}" ничего не найдено. Попробуйте изменить поисковый запрос.`
                      : 'Попробуйте выбрать другую категорию'
                    }
                  </p>
                  {searchQuery && (
                    <motion.button
                      onClick={() => setSearchQuery('')}
                      className="mt-4 bg-primary-500 text-white px-6 py-2 rounded-full hover:bg-primary-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Очистить поиск
                    </motion.button>
                  )}
                </motion.div>
              )}
            </main>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-mint/30 via-white to-pastel-sage/30">
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSearch={handleSearch}
        onNavigate={handleNavigation}
      />
      
      {renderPage()}

      {/* Modals */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        cartItem={selectedProduct ? getCartItem(selectedProduct.id) : undefined}
        onAddToCart={addItem}
        onUpdateQuantity={updateQuantity}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#374151',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
}

export default App;