import { ShoppingCart } from 'lucide-react';
import { useGlobalContext } from './context';
import './Navbar.css'
const Navbar = () => {
  const { totalAmount} = useGlobalContext();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <div className="navbar-brand">
          <h1 className="logo">ShopNow</h1>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <a href="/" className="nav-link">Home</a>
          <a href="/products" className="nav-link">Products</a>
          <a href="/categories" className="nav-link">Categories</a>
          <a href="/about" className="nav-link">About</a>
        </div>

        {/* Cart Icon with Badge */}
        <div className="cart-icon-container">
          <div className="cart-icon-wrapper">
            <ShoppingCart className="cart-icon" />
            {totalAmount > 0 && (
              <span className="cart-badge">{totalAmount}</span>
            )}
          </div>
          
       
        </div>
      </div>
    </nav>
  );
};

export default Navbar;