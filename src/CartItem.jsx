import React from 'react';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import './CartItem.css';

function CartItem({ item,  onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item-image-container">
        <img 
          src={item.img} 
          alt={item.title}
          className="cart-item-image"
        />
      </div>

      {/* Product Info */}
      <div className="cart-item-info">
        <div className="cart-item-header">
          <div>
            <h3 className="cart-item-title">{item.title}</h3>
            <p className="cart-item-price">
              Unit Price: <span className="cart-item-price-value">${item.price}</span>
            </p>
          </div>
          <button 
            onClick={onRemove}
            className="cart-item-remove-btn"
            aria-label="Remove item"
          >
            <FiTrash2 size={20} />
          </button>
        </div>

        {/* Quantity Controls and Total */}
        <div className="cart-item-controls">
          {/* Quantity Controls */}
          <div className="quantity-controls">
            <button 
              onClick={onDecrease}
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              <FiMinus size={20} />
            </button>
            <span className="quantity-display">
              {item.amount}
            </span>
            <button 
              onClick={onIncrease}
              className="quantity-btn"
              aria-label="Increase quantity"
            >
              <FiPlus size={20} />
            </button>
          </div>

          {/* Item Total */}
          <div className="cart-item-total">
            <p className="cart-item-total-price">
              ${(parseFloat(item.price) * item.amount).toFixed(2)}
            </p>
            <p className="cart-item-breakdown">
              {item.amount} × ${item.price}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;