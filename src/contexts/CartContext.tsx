'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Cart, CartItem, Product } from '@/types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: Cart | null;
  loading: boolean;
  addToCart: (product: Product, quantity: number, size: string, color: string) => Promise<void>;
  removeFromCart: (productId: string, size: string, color: string) => Promise<void>;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
}

const CartContext = createContext<CartContextType>({
  cart: null,
  loading: true,
  addToCart: async () => {},
  removeFromCart: async () => {},
  updateQuantity: async () => {},
  clearCart: async () => {},
  itemCount: 0,
});

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  // Calculate totals
  const calculateTotals = (items: CartItem[]) => {
    const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const tax = subtotal * 0.18; // 18% GST
    const shipping = subtotal > 1000 ? 0 : 50; // Free shipping above ₹1000
    const total = subtotal + tax + shipping;
    return { subtotal, tax, shipping, total };
  };

  // Subscribe to cart changes
  useEffect(() => {
    if (!user || !db) {
      setCart(null);
      setLoading(false);
      return;
    }

    const cartRef = doc(db, 'carts', user.uid);
    const unsubscribe = onSnapshot(cartRef, (snapshot) => {
      if (snapshot.exists()) {
        const cartData = snapshot.data() as Cart;
        setCart(cartData);
      } else {
        // Initialize empty cart
        const emptyCart: Cart = {
          userId: user.uid,
          items: [],
          subtotal: 0,
          tax: 0,
          shipping: 0,
          total: 0,
          updatedAt: new Date(),
        };
        setCart(emptyCart);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addToCart = async (product: Product, quantity: number, size: string, color: string) => {
    if (!user || !db) throw new Error('User not authenticated');

    const cartRef = doc(db, 'carts', user.uid);
    const cartSnap = await getDoc(cartRef);
    
    let items: CartItem[] = [];
    if (cartSnap.exists()) {
      items = (cartSnap.data() as Cart).items;
    }

    // Check if item already exists
    const existingItemIndex = items.findIndex(
      item => item.productId === product.id && item.size === size && item.color === color
    );

    if (existingItemIndex >= 0) {
      items[existingItemIndex].quantity += quantity;
    } else {
      items.push({
        productId: product.id,
        product,
        quantity,
        size,
        color,
        addedAt: new Date(),
      });
    }

    const totals = calculateTotals(items);
    const updatedCart: Cart = {
      userId: user.uid,
      items,
      ...totals,
      updatedAt: new Date(),
    };

    await setDoc(cartRef, updatedCart);
  };

  const removeFromCart = async (productId: string, size: string, color: string) => {
    if (!user || !db || !cart) throw new Error('User not authenticated');

    const items = cart.items.filter(
      item => !(item.productId === productId && item.size === size && item.color === color)
    );

    const totals = calculateTotals(items);
    const updatedCart: Cart = {
      userId: user.uid,
      items,
      ...totals,
      updatedAt: new Date(),
    };

    const cartRef = doc(db, 'carts', user.uid);
    await setDoc(cartRef, updatedCart);
  };

  const updateQuantity = async (productId: string, size: string, color: string, quantity: number) => {
    if (!user || !db || !cart) throw new Error('User not authenticated');

    if (quantity <= 0) {
      await removeFromCart(productId, size, color);
      return;
    }

    const items = cart.items.map(item => {
      if (item.productId === productId && item.size === size && item.color === color) {
        return { ...item, quantity };
      }
      return item;
    });

    const totals = calculateTotals(items);
    const updatedCart: Cart = {
      userId: user.uid,
      items,
      ...totals,
      updatedAt: new Date(),
    };

    const cartRef = doc(db, 'carts', user.uid);
    await setDoc(cartRef, updatedCart);
  };

  const clearCart = async () => {
    if (!user || !db) throw new Error('User not authenticated');

    const emptyCart: Cart = {
      userId: user.uid,
      items: [],
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
      updatedAt: new Date(),
    };

    const cartRef = doc(db, 'carts', user.uid);
    await setDoc(cartRef, emptyCart);
  };

  const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
