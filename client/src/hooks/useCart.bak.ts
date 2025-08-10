import { useState, useEffect } from 'react';
import { CartItem, Product } from '../types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('fooddelight-cart');
    console.log('Loading cart from localStorage:', savedCart);
    
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        console.log('Parsed cart:', parsedCart);
        setItems(parsedCart);
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        localStorage.removeItem('fooddelight-cart');
        setItems([]);
      }
    }
  }, []);

  // Save to localStorage whenever items change
  useEffect(() => {
    console.log('💾 Saving cart to localStorage:', items, 'items.length:', items.length);
    localStorage.setItem('fooddelight-cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product) => {
    console.log('Adding item to cart:', product);
    console.log('🔥 Current items before adding:', items);
    
    setItems(prevItems => {
      console.log('🔥 Previous items in setItems:', prevItems);
      const existingItemIndex = prevItems.findIndex(item => item.product.id === product.id);
      console.log('🔥 Existing item index:', existingItemIndex);
      
      if (existingItemIndex >= 0) {
        // Update existing item
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        console.log('Updated existing item, new cart:', updatedItems);
        return updatedItems;
      } else {
        // Add new item
        const newItem: CartItem = {
          id: `cart-${product.id}-${Date.now()}`,
          product,
          quantity: 1
        };
        const newItems = [...prevItems, newItem];
        console.log('Added new item, new cart:', newItems);
        return newItems;
      }
    });
  };

  const removeItem = (productId: string) => {
    console.log('Removing item from cart:', productId);
    setItems(prevItems => {
      const newItems = prevItems.filter(item => item.product.id !== productId);
      console.log('After removal, new cart:', newItems);
      return newItems;
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    console.log('Updating quantity:', productId, quantity);
    
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems(prevItems => {
      const newItems = prevItems.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      );
      console.log('After quantity update, new cart:', newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    console.log('Clearing cart');
    setItems([]);
    localStorage.removeItem('fooddelight-cart');
  };

  // Calculate totals
  const total = items.reduce((sum, item) => {
    const itemTotal = item.product.price * item.quantity;
    return sum + itemTotal;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  console.log('Cart state:', { items, total, itemCount });

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    total,
    itemCount,
  };
}