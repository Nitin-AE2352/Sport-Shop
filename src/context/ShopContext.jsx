import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ShopContext = createContext(null);

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStored('sportzone-cart', []));
  const [wishlist, setWishlist] = useState(() => readStored('sportzone-wishlist', []));
  const [searchQuery, setSearchQuery] = useState('');
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => localStorage.setItem('sportzone-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('sportzone-wishlist', JSON.stringify(wishlist)), [wishlist]);

  const addToCart = (product) =>
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });

  const removeFromCart = (productId) =>
    setCart((items) => items.filter((item) => item.id !== productId));

  const updateCartQuantity = (productId, quantity) =>
    setCart((items) =>
      quantity <= 0
        ? items.filter((item) => item.id !== productId)
        : items.map((item) => (item.id === productId ? { ...item, quantity } : item)),
    );

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) =>
    setWishlist((items) =>
      items.includes(productId) ? items.filter((id) => id !== productId) : [...items, productId],
    );

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartCount,
        wishlist,
        searchQuery,
        setSearchQuery,
        assistantOpen,
        setAssistantOpen,
        cartOpen,
        setCartOpen,
        selectedProduct,
        setSelectedProduct,
        clearCart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used inside ShopProvider');
  return context;
}
