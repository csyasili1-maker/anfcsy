import { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface CartItem {
  productId: number;
  name: string;
  image: string;
  quantity: string;
  price: number;
  count: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'count'>) => void;
  removeItem: (productId: number, quantity: string) => void;
  updateCount: (productId: number, quantity: string, count: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_KEY = 'anf_cart';

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addItem = useCallback((newItem: Omit<CartItem, 'count'>) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === newItem.productId && i.quantity === newItem.quantity
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === newItem.productId && i.quantity === newItem.quantity
            ? { ...i, count: i.count + 1 }
            : i
        );
      }
      return [...prev, { ...newItem, count: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: number, quantity: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.quantity === quantity))
    );
  }, []);

  const updateCount = useCallback((productId: number, quantity: string, count: number) => {
    if (count <= 0) {
      setItems((prev) =>
        prev.filter((i) => !(i.productId === productId && i.quantity === quantity))
      );
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.quantity === quantity ? { ...i, count } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.count, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.count, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateCount,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}