import React, { useState, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { FaBoxOpen, FaPlusCircle, FaTag, FaDollarSign, FaListUl } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const VendorDashboard = () => {
  const { user } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    discountPrice: '',
    category: 'Electronics',
    stock: ''
  });
  
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  // Security Check: If not logged in or not a vendor, kick them out
  if (!user || user.role !== 'vendor') {
    return <Navigate to="/login" replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    try {
      // Connect to the secure backend route
      // Note: The JWT token is already handled globally by AuthContext
      const response = await axios.post('http://localhost:5000/api/products', {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : 0,
        category: formData.category,
        stock: Number(formData.stock),
        // Providing a dummy image for now until image upload is built
        images: [{ public_id: 'dummy', url: 'https://via.placeholder.com/300' }]
      });

      setStatus({ 
        loading: false, 
        error: '', 
        success: `Successfully created: ${response.data.data.title}. It is now awaiting Admin approval.` 
      });
      
      // Clear form
      setFormData({
        title: '', description: '', price: '', discountPrice: '', category: 'Electronics', stock: ''
      });

    } catch (error) {
      setStatus({ 
        loading: false, 
        success: '', 
        error: error.response?.data?.message || 'Failed to create product.' 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Dashboard Header */}
        <div className="mb-8 flex items-center gap-3">
          <FaBoxOpen className="text-4xl text-blue-600 dark:text-blue-400" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Seller Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your store and list new products.</p>
          </div>
        </div>

        {/* Product Creation Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <FaPlusCircle className="text-green-500" /> Add New Product
          </h2>

          {status.error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
              {status.error}
            </div>
          )}
          {status.success && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded text-sm">
              {status.success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Title</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaTag /></div>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full pl-10 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="e.g., Engineering Calculator" />
                </div>
              </div>

              {/* Price & Discount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price (₹)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaDollarSign /></div>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" className="w-full pl-10 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="999" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Discounted Price (₹) - Optional</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaDollarSign /></div>
                  <input type="number" name="discountPrice" value={formData.discountPrice} onChange={handleChange} min="0" className="w-full pl-10 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="899" />
                </div>
              </div>

              {/* Category & Stock */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaListUl /></div>
                  <select name="category" value={formData.category} onChange={handleChange} required className="w-full pl-10 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white">
                    <option value="Electronics">Electronics</option>
                    <option value="Books">Books & Notes</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Available Stock</label>
                <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="1" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="10" />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="Detailed product description..."></textarea>
              </div>

            </div>

            <button 
              type="submit" 
              disabled={status.loading} 
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status.loading ? 'Creating Listing...' : 'List Product'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;