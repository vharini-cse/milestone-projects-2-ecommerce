import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

function getProductId(product) {
  return product?.id ?? product?.productId;
}

function sameId(firstId, secondId) {
  return firstId !== undefined && secondId !== undefined &&
    String(firstId) === String(secondId);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    const productId = getProductId(product);

    if (productId === undefined) {
      console.error("Cannot add a product without an id or productId.");
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) =>
        sameId(getProductId(item.product), productId),
      );

      if (existingItem) {
        return currentItems.map((item) =>
          sameId(getProductId(item.product), productId)
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => !sameId(getProductId(item.product), productId),
      ),
    );
  }

  function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        sameId(getProductId(item.product), productId)
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartTotal = cartItems.reduce((total, item) => {
    const price = Number(item.product.price);
    return total + (Number.isFinite(price) ? price : 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}