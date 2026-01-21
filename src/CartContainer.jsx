import React from 'react';
import { useGlobalContext } from './context';
import CartItem from './CartItem';
import './CartContainer.css'

const CartContainer = () => {
  const {
    cart,
    clearCart,
    totalCost,
    removeItem,
    increaseAmount,
    decreaseAmount,
  } = useGlobalContext();

  // Convert Map to Array for rendering
  const cartArray = Array.from(cart.entries());

  return (
    <div className="cart-container">
      <div className="cart-card">
        {/* Cart Items List */}
        {cartArray.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
          </div>
        ) : (
          <>
            <ul className="cart-items-list">
              {cartArray.map(([id, item]) => (
                <li key={id} className="cart-item-divider">
                  <CartItem
                    id={id}
                    item={item}
                    onRemove={() => removeItem(id)}
                    onIncrease={() => increaseAmount(id)}
                    onDecrease={() => decreaseAmount(id)}
                  />
                </li>
              ))}
            </ul>

            {/* Cart Footer with Total */}
            <div className="cart-footer">
              <div className="cart-total">
                <h3 className="total-label">Total:</h3>
                <span className="total-price">${totalCost.toFixed(2)}</span>
              </div>
              <div>
                {cartArray.length > 0 && (
                  <button onClick={clearCart} className="clear-btn">
                    Clear Cart
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartContainer;
