import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
} from '../data/products';

const CART_STORAGE_KEY = 'voltcart_cart_v1';

const DEFAULT_CART = [
  {
    id: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    specs: PRODUCTS[0].specs,
    price: PRODUCTS[0].price,
    image: PRODUCTS[0].image,
    qty: 1,
  },
  {
    id: PRODUCTS[1].id,
    name: PRODUCTS[1].name,
    specs: PRODUCTS[1].specs,
    price: PRODUCTS[1].price,
    image: PRODUCTS[1].image,
    qty: 1,
  },
];

function normalizeCartItem(item) {
  const matched = PRODUCTS.find((p) => p.id === item?.id || p.name === item?.name);
  return {
    id: matched?.id ?? item.id ?? item.name,
    name: item.name || matched?.name || 'VoltCart Product',
    specs: item.specs || matched?.specs || '',
    price: matched?.price ?? Number(item.price ?? 0),
    image: matched?.image ?? item.image ?? PRODUCTS[0].image,
    qty: Math.max(1, Number(item.qty) || 1),
  };
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeCartItem) : DEFAULT_CART;
  } catch {
    return DEFAULT_CART;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCartFromStorage);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function showToast(message) {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }

  function addToCart(product) {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.name === product.name);
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + 1, image: product.image } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          specs: product.specs,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
    showToast(`Added ${product.name} to cart.`);
  }

  function buyNow(product) {
    setCart([
      {
        id: product.id,
        name: product.name,
        specs: product.specs,
        price: product.price,
        image: product.image,
        qty: 1,
      },
    ]);
  }

  function incrementQty(index) {
    setCart((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, qty: item.qty + 1 } : item))
    );
  }

  function decrementQty(index) {
    setCart((prev) =>
      prev.flatMap((item, idx) => {
        if (idx !== index) return [item];
        if (item.qty > 1) return [{ ...item, qty: item.qty - 1 }];
        return [];
      })
    );
  }

  function removeItem(index) {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }

  function clearCart() {
    setCart([]);
  }

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        cart,
        totalCount,
        subtotal,
        shipping,
        total,
        addToCart,
        buyNow,
        incrementQty,
        decrementQty,
        removeItem,
        clearCart,
        toastMessage,
      }}
    >
      {children}
      {toastMessage ? (
        <div className="cart-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
