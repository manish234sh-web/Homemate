import { Link } from 'react-router-dom';
import { Home, ShoppingBag, BookOpen, User } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  // Bring in the cartCount from our global context
  const { cartCount } = useContext(CartContext);

  return (
    <nav className="bg-surface shadow-sm border-b border-secondary/20 p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-2xl font-bold text-textDark">
          HomeMate
        </Link>
        
        {/* Links container */}
        <div className="flex gap-8 items-center text-textDark">
          <Link to="/" className="flex items-center gap-1 hover:text-primary transition-colors">
            <Home size={20} /> Home
          </Link>
          
          {/* Shop Link with Cart Badge */}
          <Link to="/products" className="relative flex items-center gap-1 hover:text-primary transition-colors">
            <ShoppingBag size={20} /> Shop
            
            {/* Only show the badge if there are items in the cart */}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/services" className="flex items-center gap-1 hover:text-primary transition-colors">
            <BookOpen size={20} /> Services
          </Link>
          <Link to="/profile" className="flex items-center gap-1 hover:text-primary transition-colors">
            <User size={20} /> Profile
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;