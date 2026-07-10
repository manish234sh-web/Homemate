import { ShoppingBag } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ title, price, category, imageUrl }) => {
  // Bring in the addToCart function from our global context
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-surface rounded-xl overflow-hidden shadow-sm border border-secondary/10 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      {/* Image Placeholder */}
      <div className="h-48 bg-secondary/20 w-full flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="object-cover h-full w-full" />
        ) : (
          <span className="text-textLight">Image Preview</span>
        )}
      </div>
      
      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-textLight uppercase tracking-wider mb-1">
          {category}
        </span>
        <h3 className="text-lg font-bold text-textDark mb-2">{title}</h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xl font-extrabold text-textDark">₹{price}</span>
          
          {/* Update the button to trigger addToCart when clicked */}
          <button 
            onClick={() => addToCart({ title, price, category, imageUrl })}
            className="p-2 bg-background rounded-full hover:bg-primary hover:text-textDark text-textLight transition-colors"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;