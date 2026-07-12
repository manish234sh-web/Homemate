// Current Member: Frontend Member
// Current Folder: frontend/src/pages
// Current File: VendorApply.jsx
// Purpose: Vendor registration application form.
// Dependencies: react, react-router-dom, react-hook-form, react-icons

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaStore, FaUser, FaEnvelope, FaPhone, FaClipboardList } from 'react-icons/fa';

const VendorApply = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    console.log("Vendor Application Submitted:", data);
    // Future integration: Axios.post('/api/vendors/apply', data)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Application Received!</h2>
          <p className="text-gray-600 dark:text-gray-300">Our Admin team will review your application and contact you soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50 dark:bg-gray-900 px-4 transition-colors duration-300">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Vendor Application</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Fill in your business details to join our marketplace.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Business Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Business Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaStore /></div>
                <input {...register("businessName", { required: true })} className="w-full pl-10 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:text-white" />
              </div>
            </div>

            {/* Contact Person */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contact Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaUser /></div>
                <input {...register("contactName", { required: true })} className="w-full pl-10 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:text-white" />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Business Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaEnvelope /></div>
              <input type="email" {...register("email", { required: true })} className="w-full pl-10 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:text-white" />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
            <select {...register("category", { required: true })} className="w-full py-3 px-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:text-white">
              <option value="">Select a category</option>
              <option value="food">Food & Tiffin</option>
              <option value="laundry">Laundry</option>
              <option value="books">Books Marketplace</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Business Description</label>
            <textarea {...register("description", { required: true })} className="w-full p-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:text-white" rows="4"></textarea>
          </div>

          <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold transition flex items-center justify-center gap-2">
            <FaClipboardList /> Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default VendorApply;