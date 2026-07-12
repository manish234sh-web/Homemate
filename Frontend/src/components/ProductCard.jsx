import React from 'react';
import { useCart } from '../context/CartContext';
import { FaCartPlus } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    // Map the database fields to the format your cart expects
    addToCart({
      productId: product._id,
      name: product.title,
      price: product.discountPrice > 0 ? product.discountPrice : product.price,
      quantity: 1,
      image: product.images && product.images.length > 0 ? product.images[0].url : 'https://via.placeholder.com/300'
    });
  };

  const displayPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 transition-transform hover:-translate-y-1 flex flex-col">
      {/* Product Image */}
      <img 
        src={product.images && product.images.length > 0 ? product.images[0].url : 'https://via.placeholder.com/300'} 
        alt={product.title} 
        className="w-full h-48 object-cover"
      />
      
      {/* Product Details */}
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-md mb-3 w-max">
          {product.category}
        </span>
        
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
          {product.title}
        </h3>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Pricing and Action */}
        <div className="flex justify-between items-end mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">₹{displayPrice}</span>
            {product.discountPrice > 0 && (
              <span className="text-sm text-gray-400 line-through ml-2">₹{product.price}</span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg transition-colors shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed group relative"
            title={product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          >
            <FaCartPlus className="group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;