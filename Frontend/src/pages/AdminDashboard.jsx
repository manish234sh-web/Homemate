import React, { useState, useEffect, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { FaUserShield, FaCheckCircle, FaSpinner, FaBoxOpen } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null); // Tracks which button is spinning

  // Security Check: Only allow 'admin' role
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    const fetchPendingProducts = async () => {
      try {
        // Fetch products. We append a query string that your backend can use to filter, 
        // or we manually filter the unapproved ones on the frontend if the backend returns all.
        const response = await axios.get('http://localhost:5000/api/products');
        
        // Ensure we only display items where isApproved is false
        const unapproved = response.data.data.filter(product => product.isApproved === false);
        setPendingProducts(unapproved);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch pending products. Ensure the server is running.');
        setLoading(false);
      }
    };

    fetchPendingProducts();
  }, []);

  const handleApprove = async (productId) => {
    setActionLoading(productId);
    try {
      // Execute the PUT request to change isApproved to true in MongoDB
      await axios.put(`http://localhost:5000/api/products/${productId}/approve`);
      
      // Remove the approved product from the local state to instantly update the UI
      setPendingProducts(prevProducts => prevProducts.filter(p => p._id !== productId));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve product. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Dashboard Header */}
        <div className="mb-8 flex items-center gap-4 border-b border-gray-200 dark:border-gray-700 pb-6">
          <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full">
            <FaUserShield className="text-4xl text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Admin Control Panel</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Review and approve pending vendor listings.</p>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <span className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></span>
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg font-medium text-center">
            {error}
          </div>
        ) : pendingProducts.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
            <FaBoxOpen className="text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">All Caught Up!</h3>
            <p className="text-gray-500 dark:text-gray-400">There are currently no pending products awaiting approval.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wider">
                    <th className="p-4 font-semibold">Product Title</th>
                    <th className="p-4 font-semibold">Category</th>
                    <th className="p-4 font-semibold">Price</th>
                    <th className="p-4 font-semibold">Stock</th>
                    <th className="p-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {pendingProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="p-4 font-medium text-gray-900 dark:text-white flex items-center gap-3">
                        <img 
                          src={product.images?.[0]?.url || 'https://via.placeholder.com/50'} 
                          alt="thumbnail" 
                          className="w-12 h-12 rounded object-cover border border-gray-200 dark:border-gray-600"
                        />
                        {product.title}
                      </td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{product.category}</td>
                      <td className="p-4 text-gray-900 dark:text-white font-semibold">₹{product.price}</td>
                      <td className="p-4 text-gray-600 dark:text-gray-400">{product.stock} units</td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleApprove(product._id)}
                          disabled={actionLoading === product._id}
                          className="inline-flex items-center gap-2 bg-green-100 hover:bg-green-600 text-green-700 hover:text-white dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-600 dark:hover:text-white px-4 py-2 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {actionLoading === product._id ? (
                            <FaSpinner className="animate-spin" />
                          ) : (
                            <FaCheckCircle />
                          )}
                          Approve
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;