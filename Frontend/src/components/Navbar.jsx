import { Link } from 'react-router-dom';
import { Home, ShoppingBag, BookOpen, User } from 'lucide-react';

const Navbar = () => {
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
      <Link to="/products" className="flex items-center gap-1 hover:text-primary transition-colors">
        <ShoppingBag size={20} /> Shop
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