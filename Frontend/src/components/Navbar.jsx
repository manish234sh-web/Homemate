import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaStore, FaSignOutAlt } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { cart } = useCart();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Calculate total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md p-4 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          HomeMate
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link to="/marketplace" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">
            Marketplace
          </Link>
          <Link to="/services" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">
            Services
          </Link>
          
          {/* Cart Icon with Counter (Always visible) */}
          <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">
            <FaShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Conditional Auth Rendering */}
          {user ? (
            <>
              {/* Role-based Links */}
              {user.role === 'vendor' && (
                <Link to="/vendor-dashboard" className="text-yellow-600 dark:text-yellow-400 font-semibold hover:text-yellow-500 transition">
                  Seller Dashboard
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin-dashboard" className="text-red-600 dark:text-red-400 font-semibold hover:text-red-500 transition">
                  Admin Panel
                </Link>
              )}
              
              {/* User Profile & Logout */}
              <div className="flex items-center gap-4 ml-2 pl-6 border-l border-gray-200 dark:border-gray-600">
                <span className="text-gray-600 dark:text-gray-300 font-medium">
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button 
                  onClick={handleLogout} 
                  className="flex items-center gap-2 bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white dark:bg-gray-700 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Logged Out Links */}
              <div className="flex items-center gap-4 ml-2 pl-6 border-l border-gray-200 dark:border-gray-600">
                <Link to="/vendor/apply" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 flex items-center gap-1 transition">
                  <FaStore size={14}/> Become a Vendor
                </Link>
                <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm">
                  Login
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;