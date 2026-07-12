import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/products');
        
        // BULLETPROOF DATA EXTRACTION:
        // Safely extract the array, whether the backend sends { data: [...] } or just [...]
        const productData = response.data?.data || response.data;
        
        // Ensure it is strictly an array before setting state
        setProducts(Array.isArray(productData) ? productData : []);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products. Please ensure the server is running.');
        setProducts([]); // Fallback to empty array on error
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 text-center">
          Student Marketplace
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
          Browse items listed by vendors and fellow students.
        </p>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center max-w-2xl mx-auto">
            {error}
          </div>
        ) : !products || products.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-16 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-2">No Products Available</h3>
            <p>Check back later or apply to become a vendor to list your own items!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;