import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function Cart() {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingCost = cartTotal >= 75 || cartItems.length === 0 ? 0 : 7.99;
  const orderTotal = cartTotal + shippingCost;

  function handleCheckout(event) {
    event.preventDefault();
    setOrderPlaced(true);
    clearCart();
  }

  if (orderPlaced) {
    return (
      <div className="page-container page-section">
        <section className="empty-state">
          <h2>Thanks for your order!</h2>
          <p>
            This is a frontend demo. The order has not been saved to a database.
          </p>
          <Link className="button button-primary" to="/shop">
            Continue shopping
          </Link>
        </section>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page-container page-section">
        <section className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Browse the shop and add something useful to your setup.</p>
          <Link className="button button-primary" to="/shop">
            Explore products
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container page-section">
      <div className="section-heading">
        <div>
          <h2>Your shopping cart</h2>
          <p>Review your items before checkout.</p>
        </div>
      </div>

      <div className="cart-layout">
        <section className="cart-list" aria-label="Items in your cart">
          {cartItems.map(({ product, quantity }) => {
            const productId = product.id ?? product.productId;

            return (
              <article className="cart-item" key={productId}>
                <div className="cart-item-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div>
                  <h3>{product.name}</h3>
                  <p>{formatPrice(Number(product.price))} each</p>

                  <div className="quantity-control">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      onClick={() => updateQuantity(productId, quantity - 1)}
                    >
                      −
                    </button>

                    <span aria-label={`Quantity: ${quantity}`}>{quantity}</span>

                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      onClick={() => updateQuantity(productId, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="button button-danger"
                  type="button"
                  onClick={() => removeFromCart(productId)}
                >
                  Remove
                </button>
              </article>
            );
          })}
        </section>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>{shippingCost === 0 ? "Free" : formatPrice(shippingCost)}</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>{formatPrice(orderTotal)}</span>
          </div>

          {!showCheckout ? (
            <button
              className="button button-primary"
              type="button"
              onClick={() => setShowCheckout(true)}
            >
              Continue to checkout
            </button>
          ) : (
            <form className="checkout-form" onSubmit={handleCheckout}>
              <h2>Customer details</h2>

              <label className="checkout-field">
                Full name
                <input className="form-control" name="name" required />
              </label>

              <label className="checkout-field">
                Email
                <input
                  className="form-control"
                  name="email"
                  type="email"
                  required
                />
              </label>

              <label className="checkout-field">
                City
                <input className="form-control" name="city" required />
              </label>

              <button className="button button-primary" type="submit">
                Place demo order
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}

export default Cart;